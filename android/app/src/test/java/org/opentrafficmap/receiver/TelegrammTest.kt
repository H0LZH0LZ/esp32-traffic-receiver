package org.opentrafficmap.receiver

import org.junit.Assert.assertEquals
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
}
