package org.opentrafficmap.receiver

import java.nio.ByteBuffer
import java.nio.ByteOrder

/**
 * Resync parser for the ESP-side wire format:
 *
 *     magic[4]  = "ITS5"
 *     sec       u32 LE
 *     usec      u32 LE
 *     len       u16 LE
 *     payload   <len> bytes
 *
 * Everything between the frames is text: console replies and log lines, see [zeilen].
 */
class FrameReader {
    private val buf = ArrayDeque<Byte>()
    private var seq = 0L
    private val zeile = java.io.ByteArrayOutputStream()
    private val fertig = mutableListOf<String>()

    /** Feed raw bytes from the serial port. Returns any complete frames found. */
    fun feed(chunk: ByteArray, len: Int = chunk.size): List<Frame> {
        for (i in 0 until len) buf.addLast(chunk[i])
        val out = mutableListOf<Frame>()
        while (true) {
            val mIdx = findMagic()
            if (mIdx < 0) {
                // Keep only what could be the beginning of a magic, the rest is text
                while (buf.isNotEmpty() && !anfangVonMagic()) text(buf.removeFirst())
                return out
            }
            // Zwischen den Nachrichten steht Text: Antworten der Konsole und Meldungen des Boards
            repeat(mIdx) { text(buf.removeFirst()) }
            if (buf.size < HEADER_LEN) return out
            val hdr = ByteArray(HEADER_LEN)
            run {
                val it = buf.iterator()
                for (j in 0 until HEADER_LEN) hdr[j] = it.next()
            }
            val bb = ByteBuffer.wrap(hdr).order(ByteOrder.LITTLE_ENDIAN)
            bb.position(4)
            val sec = bb.int.toLong() and 0xFFFFFFFFL
            val usec = bb.int.toLong() and 0xFFFFFFFFL
            val plen = bb.short.toInt() and 0xFFFF

            if (plen > MAX_PAYLOAD) {
                // implausible: drop this magic and resync
                repeat(4) { buf.removeFirst() }
                continue
            }
            if (buf.size < HEADER_LEN + plen) return out
            // Consume header + payload
            repeat(HEADER_LEN) { buf.removeFirst() }
            val payload = ByteArray(plen)
            for (j in 0 until plen) payload[j] = buf.removeFirst()

            val d = ItsG5Decoder.decodeFull(payload)
            out += Frame(
                seq         = ++seq,
                sec         = sec,
                usec        = usec,
                payload     = payload,
                etherType   = d.etherType,
                msgType     = d.msgType,
                stationId   = d.stationId,
                stationType = d.stationType,
                latLon      = d.latLon,
                headingDeg  = d.headingDeg,
                speedMps    = d.speedMps,
                spatPhase   = d.spatPhase,
                ampeln      = d.ampeln,
                kreuzungen  = d.kreuzungen,
                denmCause   = d.denmCause,
                secured     = d.secured,
            )
        }
    }

    /** Seit dem letzten Aufruf angekommene Textzeilen */
    fun zeilen(): List<String> = fertig.toList().also { fertig.clear() }

    private fun text(b: Byte) {
        if (b != '\n'.code.toByte()) {
            if (zeile.size() < MAX_ZEILE) zeile.write(b.toInt())
            return
        }
        val z = zeile.toString("UTF-8").trim()
        zeile.reset()
        // Reste zerrissener Nachrichten sind kein Text
        if (z.isNotEmpty() && z.none { it < ' ' || it == '\uFFFD' }) fertig += z
    }

    private fun anfangVonMagic(): Boolean =
        buf.size < 4 && buf.withIndex().all { (i, b) -> b == "ITS5"[i].code.toByte() }

    private fun findMagic(): Int {
        // Linear scan; small buffers make this fine.
        val n = buf.size
        if (n < 4) return -1
        val arr = buf.iterator()
        var b0 = 0; var b1 = 0; var b2 = 0
        var i = 0
        while (arr.hasNext()) {
            val b3 = arr.next().toInt() and 0xFF
            if (i >= 3 && b0 == 0x49 && b1 == 0x54 && b2 == 0x53 && b3 == 0x35) {
                return i - 3
            }
            b0 = b1; b1 = b2; b2 = b3
            i++
        }
        return -1
    }

    companion object {
        const val HEADER_LEN = 14
        const val MAX_PAYLOAD = 4096
        private const val MAX_ZEILE = 400
    }
}
