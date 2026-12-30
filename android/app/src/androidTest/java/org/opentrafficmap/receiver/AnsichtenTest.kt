package org.opentrafficmap.receiver

import android.Manifest
import android.app.Activity
import android.graphics.Bitmap
import android.view.View
import androidx.appcompat.app.AppCompatDelegate
import androidx.core.os.LocaleListCompat
import androidx.test.core.app.ActivityScenario
import androidx.test.ext.junit.runners.AndroidJUnit4
import androidx.test.platform.app.InstrumentationRegistry
import androidx.test.rule.GrantPermissionRule
import org.junit.Assert.assertEquals
import org.junit.Assert.assertTrue
import org.junit.Before
import org.junit.Rule
import org.junit.Test
import org.junit.runner.RunWith
import java.io.File

/**
 * Öffnet alle Ansichten auf Deutsch und Englisch, in hell und dunkel, und legt Bilder davon ab.
 * Die Nachrichten sind erfunden und kommen nur in diesem Test vor.
 */
@RunWith(AndroidJUnit4::class)
class AnsichtenTest {
    @get:Rule val rechte: GrantPermissionRule = GrantPermissionRule.grant(Manifest.permission.ACCESS_FINE_LOCATION)

    private val inst = InstrumentationRegistry.getInstrumentation()
    private val ctx get() = inst.targetContext

    @Before fun zustimmen() = Prefs.setLegalAccepted(ctx, true)

    private fun beispiel(n: Long, typ: ItsG5Decoder.MsgType, lat: Double, lon: Double, kmh: Double?) = Frame(
        seq = n, sec = 1_000 + n, usec = 0, payload = ByteArray(180) { (it * 7 + n).toByte() },
        etherType = 0x8947, msgType = typ, stationId = 0x1400_0000L + n, latLon = lat to lon,
        headingDeg = kmh?.let { 80.0 }, speedMps = kmh?.div(3.6), secured = true,
        spatPhase = if (typ == ItsG5Decoder.MsgType.SPATEM) SpatTemParser.Phase.GREEN else null)

    private fun bild(name: String, warten: Long = 2500) {
        Thread.sleep(warten)
        // Der Emulator liefert unter Last manchmal kein Bild
        val foto = (1..10).firstNotNullOf { inst.uiAutomation.takeScreenshot() ?: run { Thread.sleep(1000); null } }
        val voll = foto.copy(Bitmap.Config.ARGB_8888, false)
        val b = Bitmap.createScaledBitmap(voll, 540, 540 * voll.height / voll.width, true)
        val datei = File(ctx.getExternalFilesDir(null), "$name.jpg")
        datei.outputStream().use { b.compress(Bitmap.CompressFormat.JPEG, 82, it) }
        assertTrue(datei.length() > 5_000)
    }

    private fun <A : Activity> in_(k: Class<A>, tun: (ActivityScenario<A>) -> Unit) = ActivityScenario.launch(k).use(tun)

    private fun alle(sprache: String, darstellung: String) {
        val theme = "$sprache-$darstellung"
        Prefs.setTheme(ctx, darstellung)
        inst.runOnMainSync { App.applyTheme(ctx) }
        // Sprache wie in den Einstellungen umschalten, das braucht eine offene Ansicht
        in_(AboutActivity::class.java) { s ->
            s.onActivity { AppCompatDelegate.setApplicationLocales(LocaleListCompat.forLanguageTags(sprache)) }
            Thread.sleep(2000)
            s.onActivity {
                assertEquals(if (sprache == "de") "Über die App" else "About this app", it.getString(R.string.about_title))
            }
        }
        in_(MainActivity::class.java) { s ->
            bild("$theme-leer")
            s.onActivity {
                val t = ItsG5Decoder.MsgType.values().associateBy { it.name }
                it.handleFrames(listOf(
                    beispiel(1, t.getValue("CAM"), 48.137, 11.575, 48.0),
                    beispiel(2, t.getValue("SPATEM"), 48.139, 11.565, null),
                    beispiel(3, t.getValue("DENM"), 48.130, 11.590, null),
                    beispiel(4, t.getValue("MAPEM"), 48.139, 11.565, null)))
                it.findViewById<org.osmdroid.views.MapView>(R.id.map).controller.run {
                    setZoom(14.0); setCenter(org.osmdroid.util.GeoPoint(48.136, 11.576)) }
            }
            bild("$theme-karte", 12_000)
            s.onActivity {
                val log = it.findViewById<androidx.recyclerview.widget.RecyclerView>(R.id.log)
                assertEquals(4, log.adapter!!.itemCount)
                log.getChildAt(0).performClick()
            }
            bild("$theme-aufgeklappt")
            s.onActivity {
                it.findViewById<androidx.recyclerview.widget.RecyclerView>(R.id.log).getChildAt(1).performClick()
            }
            bild("$theme-nachricht")
        }
        // Echte Kreuzung mit erfundenen Ampelphasen aus tools/make_kreuzung.py, auf demselben Weg wie vom Board
        in_(MainActivity::class.java) { s ->
            s.onActivity {
                it.findViewById<org.osmdroid.views.MapView>(R.id.map).controller.run {
                    setZoom(19.7); setCenter(org.osmdroid.util.GeoPoint(48.1474689, 11.6283176)) }
            }
            Thread.sleep(10_000)
            var kreuzung = emptyList<Frame>()
            s.onActivity {
                val roh = inst.context.assets.open("kreuzung.txt").bufferedReader().readLines().map { z ->
                    val p = ByteArray(z.length / 2) { i -> z.substring(i * 2, i * 2 + 2).toInt(16).toByte() }
                    "ITS5".toByteArray() + ByteArray(8) + byteArrayOf(p.size.toByte(), (p.size shr 8).toByte()) + p
                }
                val frames = FrameReader().feed(roh[0] + roh[1])
                assertEquals(18, frames[0].kreuzungen!!.single().spuren.size)
                assertEquals(6, frames[1].ampeln!!.single().gruppen.size)
                it.handleFrames(frames)
                kreuzung = frames
            }
            // Warten, bis die Nachrichten in der Liste stehen, dann die Ampel auffrischen
            for (i in 1..20) {
                var da = 0
                s.onActivity { a -> da = a.findViewById<androidx.recyclerview.widget.RecyclerView>(R.id.log).adapter!!.itemCount }
                if (da == 2) break
                Thread.sleep(500)
            }
            s.onActivity { it.handleFrames(kreuzung) }
            bild("$theme-kreuzung", 1500)
            // Näher heran, als es Kartenbilder gibt
            s.onActivity { it.findViewById<org.osmdroid.views.MapView>(R.id.map).controller.setZoom(20.7) }
            Thread.sleep(6_000)
            s.onActivity { it.handleFrames(kreuzung) }
            bild("$theme-nah", 1500)
            s.onActivity {
                it.findViewById<androidx.recyclerview.widget.RecyclerView>(R.id.log).run {
                    getChildAt(1).performClick() }
            }
            Thread.sleep(800)
            s.onActivity {
                it.findViewById<androidx.recyclerview.widget.RecyclerView>(R.id.log).getChildAt(2).performClick()
            }
            bild("$theme-ampel")
        }
        in_(SettingsActivity::class.java) { s ->
            bild("$theme-einstellungen")
            s.onActivity {
                val liste = it.findViewById<android.view.ViewGroup>(R.id.abschnitte)
                val kopf = liste.getChildAt(1); val karte = liste.getChildAt(2)
                kopf.performClick(); assertEquals(View.GONE, karte.visibility)
                kopf.performClick(); assertEquals(View.VISIBLE, karte.visibility)
                (liste.parent as androidx.core.widget.NestedScrollView).scrollTo(0, liste.height)
            }
            bild("$theme-einstellungen-unten")
            s.onActivity {
                val liste = it.findViewById<android.view.ViewGroup>(R.id.abschnitte)
                val mqtt = it.findViewById<View>(R.id.swMqtt).parent as View
                (liste.parent as androidx.core.widget.NestedScrollView).scrollTo(0, mqtt.top - 150)
            }
            bild("$theme-mqtt")
        }
        // Konsole mit einem nachgestellten Board
        in_(KonsoleActivity::class.java) { s ->
            s.onActivity {
                Konsole.leeren()
                Konsole.senden = { b ->
                    Konsole.dazu(if (b == "de status") listOf("Firmware: 0.3.0", "Chip: ESP32-C5 Revision 1.0", "Kanal: 5900 MHz")
                                 else listOf("Firmware: 0.3.0", "Chip: ESP32-C5 revision 1.0", "Channel: 5900 MHz"))
                    true
                }
                it.findViewById<View>(R.id.btnStatus).performClick()
                assertTrue(Konsole.text().startsWith("> status\nFirmware"))
            }
            bild("$theme-konsole")
            s.onActivity { Konsole.senden = null; Konsole.leeren() }
        }
        in_(AboutActivity::class.java) { s ->
            bild("$theme-ueber")
            s.onActivity {
                val typen = it.findViewById<android.view.ViewGroup>(R.id.typen)
                assertEquals(2 * Erklaerung.alle.size, typen.childCount)
                ((typen.parent as View).parent as androidx.core.widget.NestedScrollView).scrollTo(0, typen.top - 150)
            }
            bild("$theme-begriffe")
        }
    }

    @Test fun deutschHell() = alle("de", "light")
    @Test fun deutschDunkel() = alle("de", "dark")
    @Test fun englischHell() = alle("en", "light")
    @Test fun englischDunkel() = alle("en", "dark")
}
