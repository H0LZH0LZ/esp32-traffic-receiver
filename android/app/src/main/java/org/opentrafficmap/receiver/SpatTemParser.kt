package org.opentrafficmap.receiver

/**
 * Liest aus einer SPATEM (ETSI TS 103 301, Aufbau nach ISO/TS 19091) den Zustand der Ampel.
 *
 * Eine Kreuzung hat mehrere Signalgruppen. Welche für die eigene Spur gilt, steht nur in
 * der MAPEM. Darum gibt es eine Farbe nur, wenn sie für alle Gruppen dieselbe ist, sonst
 * [Phase.MIXED]. Lässt sich nicht alles lesen, ist das Ergebnis [Phase.UNKNOWN].
 */
object SpatTemParser {

    enum class Phase { RED, RED_YELLOW, YELLOW, GREEN, MIXED, UNKNOWN }

    private class NichtLesbar : Exception()

    private class Bits(val b: ByteArray, startByte: Int) {
        var pos = startByte * 8

        fun bits(n: Int): Int {
            var v = 0
            repeat(n) {
                if (pos / 8 >= b.size) throw NichtLesbar()
                v = (v shl 1) or ((b[pos / 8].toInt() ushr (7 - pos % 8)) and 1)
                pos++
            }
            return v
        }

        fun ja() = bits(1) == 1

        /** Erweiterungen und regionale Zusätze haben keine feste Länge, danach geht es nicht weiter */
        fun keineErweiterung(da: Boolean = ja()) { if (da) throw NichtLesbar() }

        /** DescriptiveName: 1 bis 63 Zeichen zu je 7 Bit */
        fun name() { val n = bits(6) + 1; repeat(n) { bits(7) } }
    }

    /**
     * @param p      vollständiges Funkpaket
     * @param btpOff Beginn des BTP-Kopfs in [p]
     */
    fun extractPhase(p: ByteArray, btpOff: Int): Phase {
        val its = btpOff + 4
        if (its + 6 > p.size) return Phase.UNKNOWN
        if (p[its].toInt() != 2 || p[its + 1].toInt() != 4) return Phase.UNKNOWN // Version 2, SPATEM
        return try {
            gemeinsam(gruppen(Bits(p, its + 6)))
        } catch (_: NichtLesbar) {
            Phase.UNKNOWN
        }
    }

    private fun gemeinsam(alle: List<Phase>): Phase = when {
        alle.isEmpty() || Phase.UNKNOWN in alle -> Phase.UNKNOWN
        alle.distinct().size == 1               -> alle[0]
        else                                    -> Phase.MIXED
    }

    private fun gruppen(b: Bits): List<Phase> {
        // SPAT: timeStamp, name und regional sind freiwillig
        b.keineErweiterung()
        val zeit = b.ja(); val name = b.ja(); b.ja()
        if (zeit) b.bits(20)
        if (name) b.name()
        if (b.bits(5) != 0) throw NichtLesbar()     // mehr als eine Kreuzung

        // IntersectionState
        b.keineErweiterung()
        val kName = b.ja(); val moy = b.ja(); val ms = b.ja(); val spuren = b.ja(); b.bits(2)
        if (kName) b.name()
        if (b.ja()) b.bits(16)                      // region
        b.bits(16); b.bits(7); b.bits(16)           // id, revision, status
        if (moy) b.bits(20)
        if (ms) b.bits(16)
        if (spuren) { val n = b.bits(4) + 1; repeat(n) { b.bits(8) } }

        val anzahl = b.bits(8) + 1
        return List(anzahl) { gruppe(b) }
    }

    /** MovementState: eine Signalgruppe. Der erste Eintrag ist der aktuelle Zustand. */
    private fun gruppe(b: Bits): Phase {
        b.keineErweiterung()
        val name = b.ja(); val hinweise = b.ja(); val regional = b.ja()
        if (name) b.name()
        b.bits(8)                                   // signalGroup
        val ereignisse = b.bits(4) + 1
        val phase = List(ereignisse) { ereignis(b) }[0]
        if (hinweise) { val n = b.bits(4) + 1; repeat(n) { hinweis(b) } }
        b.keineErweiterung(regional)
        return phase
    }

    private fun ereignis(b: Bits): Phase {
        b.keineErweiterung()
        val zeiten = b.ja(); val tempo = b.ja(); val regional = b.ja()
        val phase = when (b.bits(4)) {              // MovementPhaseState
            3    -> Phase.RED                       // stop-And-Remain
            4    -> Phase.RED_YELLOW                // pre-Movement
            5, 6 -> Phase.GREEN                     // permissive-/protected-Movement-Allowed
            7, 8 -> Phase.YELLOW                    // permissive-/protected-clearance
            else -> Phase.UNKNOWN
        }
        if (zeiten) {
            // TimeChangeDetails: start, [min], max, likely, confidence, next
            val da = List(5) { b.ja() }
            if (da[0]) b.bits(16)
            b.bits(16)
            if (da[1]) b.bits(16)
            if (da[2]) b.bits(16)
            if (da[3]) b.bits(4)
            if (da[4]) b.bits(16)
        }
        if (tempo) { val n = b.bits(4) + 1; repeat(n) { empfehlung(b) } }
        b.keineErweiterung(regional)
        return phase
    }

    /** AdvisorySpeed: Tempo für die grüne Welle */
    private fun empfehlung(b: Bits) {
        b.keineErweiterung()
        val da = List(5) { b.ja() }
        b.keineErweiterung(); b.bits(2)             // type
        if (da[0]) b.bits(9)
        if (da[1]) b.bits(3)
        if (da[2]) b.bits(14)
        if (da[3]) b.bits(8)
        b.keineErweiterung(da[4])
    }

    /** ConnectionManeuverAssist: Rückstau und Ähnliches */
    private fun hinweis(b: Bits) {
        b.keineErweiterung()
        val da = List(5) { b.ja() }
        b.bits(8)
        if (da[0]) b.bits(14)
        if (da[1]) b.bits(14)
        if (da[2]) b.bits(1)
        if (da[3]) b.bits(1)
        b.keineErweiterung(da[4])
    }
}
