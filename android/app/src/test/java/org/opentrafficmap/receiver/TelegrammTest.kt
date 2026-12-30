package org.opentrafficmap.receiver

import org.junit.Assert.assertEquals
import org.junit.Assert.assertTrue
import org.junit.Test
import java.io.File

/** Das Beispiel aus dem Technikteil der Projektseite muss die App genau so lesen, wie es dort steht. */
class TelegrammTest {
    @Test fun beispielDerProjektseite() {
        val hex = File("../../tests/cam.hex").readText().trim()
        val d = ItsG5Decoder.decodeFull(ByteArray(hex.length / 2) { hex.substring(it * 2, it * 2 + 2).toInt(16).toByte() })
        assertEquals(ItsG5Decoder.MsgType.CAM, d.msgType)
        assertEquals(5, d.stationType)
        assertEquals(48.137, d.latLon!!.first, 1e-6)
        assertEquals(11.575, d.latLon!!.second, 1e-6)
        assertEquals(80.0, d.headingDeg!!, 1e-6)
        assertEquals(13.33, d.speedMps!!, 1e-6)
        assertEquals(false, d.secured)
    }

    /** Normgerechte Warnungen und Ampelnachrichten, auch unterschriebene. Erzeugt von tools/make_nachrichten.py */
    @Test fun warnungenUndAmpeln() {
        val zeilen = File("../../tests/nachrichten.txt").readLines()
        assertEquals(110, zeilen.size)
        zeilen.forEachIndexed { nr, zeile ->
            val (typ, soll, hex) = zeile.split(" ")
            val d = ItsG5Decoder.decodeFull(ByteArray(hex.length / 2) { hex.substring(it * 2, it * 2 + 2).toInt(16).toByte() })
            val ist = if (typ == "DENM") d.denmCause?.let { "${it.causeCode}/${it.subCauseCode}" } ?: "null" else d.spatPhase.toString()
            assertEquals("Zeile ${nr + 1} ($typ)", soll, ist)
        }
    }

    private fun lesen(hex: String) =
        ItsG5Decoder.decodeFull(ByteArray(hex.length / 2) { hex.substring(it * 2, it * 2 + 2).toInt(16).toByte() })

    private fun kurz(k: Kreuzung) = "${k.id};" + k.spuren.joinToString(";") { s ->
        val ende = s.punkte.lastOrNull()?.let { "%.5f/%.5f".format(java.util.Locale.ROOT, it.first, it.second) } ?: "-"
        "${s.id}:${s.art}:${if (s.hinein) 1 else 0}${if (s.hinaus) 1 else 0}:${s.punkte.size}:$ende:" +
            s.verbindungen.joinToString(",") { "${it.nach}>${it.gruppe ?: "-"}${if (it.andereKreuzung) "!" else ""}" }
    }

    /** Zufällige Kreuzungspläne mit allen freiwilligen Feldern. Erzeugt von tools/make_kreuzung.py */
    @Test fun kreuzungsplaene() {
        val zeilen = File("../../tests/karten.txt").readLines()
        assertEquals(60, zeilen.size)
        zeilen.forEachIndexed { nr, zeile ->
            val (soll, hex) = zeile.split(" ")
            assertEquals("Zeile ${nr + 1}", soll, lesen(hex).kreuzungen?.joinToString("|") { kurz(it) })
        }
    }

    /** Abgeschnittene oder verfälschte Nachrichten dürfen die App nicht zum Absturz bringen */
    @Test fun kaputteNachrichten() {
        val zufall = java.util.Random(1)
        for (datei in listOf("karten.txt", "nachrichten.txt")) File("../../tests/$datei").readLines().forEach { z ->
            val hex = z.substringAfterLast(" ")
            lesen(hex.take(hex.length / 4 * 2))
            val b = hex.toCharArray()
            repeat(20) { b[zufall.nextInt(b.size - 156) + 156] = "0123456789abcdef"[zufall.nextInt(16)] }
            lesen(String(b))
        }
    }

    /** Antworten der Konsole stehen zwischen den Nachrichten, auch wenn alles in Stücken ankommt */
    @Test fun textZwischenNachrichten() {
        val hex = File("../../tests/cam.hex").readText().trim()
        val p = ByteArray(hex.length / 2) { hex.substring(it * 2, it * 2 + 2).toInt(16).toByte() }
        val frame = "ITS5".toByteArray() + ByteArray(8) + byteArrayOf(p.size.toByte(), 0) + p
        val strom = " ".toByteArray() + frame + " Kanal: 5900 MHz\nLäuft seit: 0:01:02\n".toByteArray() + frame + frame +
            "[bt] ITS-G5-RX\r\nIT\n  \n".toByteArray() + frame + "Ende ITS\n".toByteArray()
        for (stueck in listOf(1, 2, 3, 7, 64, strom.size)) {
            val r = FrameReader(); val zeilen = mutableListOf<String>(); var n = 0
            strom.toList().chunked(stueck).forEach { n += r.feed(it.toByteArray()).size; zeilen += r.zeilen() }
            assertEquals("Stücke zu $stueck", 4, n)
            assertEquals(listOf("Kanal: 5900 MHz", "Läuft seit: 0:01:02", "[bt] ITS-G5-RX", "IT", "Ende ITS"), zeilen)
        }
    }

    /** Vorschläge der Konsole: Wortanfang in beiden Sprachen, nichts mehr bei den Argumenten */
    @Test fun befehlsVorschlaege() {
        // Entwicklermodus an: alle Befehle, aus: nur die des Empfängers
        assertEquals(Befehle.alle.size, Befehle.vorschlaege("", true, true).size)
        assertEquals(Befehle.alle.count { !it.sender }, Befehle.vorschlaege("", true, false).size)
        assertEquals(listOf("kanal"), Befehle.vorschlaege("ka", true, false).map { it.wortDe })
        assertEquals(listOf("kanal"), Befehle.vorschlaege("ch", true, false).map { it.wortDe })  // englisches Wort matcht auch
        assertTrue(Befehle.vorschlaege("kanal ", true, true).isEmpty())
        assertTrue(Befehle.vorschlaege("na", true, false).isEmpty())            // nachricht nur mit Entwicklermodus
        assertEquals(listOf("nachricht"), Befehle.vorschlaege("na", true, true).map { it.wortDe })
        assertTrue(Befehle.alle.any { it.sender && it.wortEn == "message" })
        assertEquals("nachricht alle", Befehle.alle.first { it.wortEn == "message" }.vorlage(true))
        assertEquals("message all", Befehle.alle.first { it.wortEn == "message" }.vorlage(false))
    }
}
