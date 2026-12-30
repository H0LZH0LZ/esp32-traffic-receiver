package org.opentrafficmap.receiver

/**
 * Liest aus einer SPATEM (ETSI TS 103 301, Aufbau nach ISO/TS 19091) den Zustand der Ampeln.
 *
 * Eine Kreuzung hat mehrere Signalgruppen. Welche für welche Spur gilt, steht in der MAPEM,
 * siehe [MapemParser]. Für die ganze Kreuzung gibt es eine Farbe nur, wenn sie für alle
 * Gruppen dieselbe ist, sonst [Phase.MIXED]. Lässt sich etwas nicht lesen: [Phase.UNKNOWN].
 */
object SpatTemParser {

    enum class Phase { RED, RED_YELLOW, YELLOW, GREEN, MIXED, UNKNOWN }

    /** @param gruppen Signalgruppe und ihr aktueller Zustand */
    data class Ampel(val kreuzung: Long, val gruppen: Map<Int, Phase>)

    /**
     * @param p      vollständiges Funkpaket
     * @param btpOff Beginn des BTP-Kopfs in [p]
     */
    fun lesen(p: ByteArray, btpOff: Int): List<Ampel>? {
        val its = btpOff + 4
        if (its + 6 > p.size) return null
        if (p[its].toInt() != 2 || p[its + 1].toInt() != 4) return null // Version 2, SPATEM
        return try { spat(Uper(p, its + 6)) } catch (_: Uper.NichtLesbar) { null }
    }

    fun gemeinsam(ampeln: List<Ampel>?): Phase {
        val alle = ampeln.orEmpty().flatMap { it.gruppen.values }
        return when {
            alle.isEmpty() || Phase.UNKNOWN in alle -> Phase.UNKNOWN
            alle.distinct().size == 1               -> alle[0]
            else                                    -> Phase.MIXED
        }
    }

    private fun spat(b: Uper): List<Ampel> = b.folge(3) { (zeit, name, regional) ->
        if (zeit) b.bits(20)
        if (name) b.name()
        val ampeln = b.liste(5) { kreuzung(b) }
        b.regional(regional)
        ampeln
    }

    private fun kreuzung(b: Uper): Ampel = b.folge(6) { da ->
        if (da[0]) b.name()
        val id = b.kreuzungsId()
        b.bits(7); b.bits(16)                       // revision, status
        if (da[1]) b.bits(20)                       // moy
        if (da[2]) b.bits(16)                       // timeStamp
        if (da[3]) b.liste(4) { b.bits(8) }         // enabledLanes
        val gruppen = b.liste(8) { gruppe(b) }.toMap()
        if (da[4]) b.liste(4) { hinweis(b) }
        b.regional(da[5])
        Ampel(id, gruppen)
    }

    /** MovementState: eine Signalgruppe. Der erste Eintrag ist der aktuelle Zustand. */
    private fun gruppe(b: Uper): Pair<Int, Phase> = b.folge(3) { (name, hinweise, regional) ->
        if (name) b.name()
        val nr = b.bits(8)
        val phase = b.liste(4) { ereignis(b) }[0]
        if (hinweise) b.liste(4) { hinweis(b) }
        b.regional(regional)
        nr to phase
    }

    private fun ereignis(b: Uper): Phase = b.folge(3) { (zeiten, tempo, regional) ->
        val phase = when (b.bits(4)) {              // MovementPhaseState
            3    -> Phase.RED                       // stop-And-Remain
            4    -> Phase.RED_YELLOW                // pre-Movement
            5, 6 -> Phase.GREEN                     // permissive-/protected-Movement-Allowed
            7, 8 -> Phase.YELLOW                    // permissive-/protected-clearance
            else -> Phase.UNKNOWN
        }
        if (zeiten) {
            // TimeChangeDetails, nicht erweiterbar: start, [min], max, likely, confidence, next
            val da = List(5) { b.ja() }
            if (da[0]) b.bits(16)
            b.bits(16)
            if (da[1]) b.bits(16)
            if (da[2]) b.bits(16)
            if (da[3]) b.bits(4)
            if (da[4]) b.bits(16)
        }
        if (tempo) b.liste(4) { empfehlung(b) }
        b.regional(regional)
        phase
    }

    /** AdvisorySpeed: Tempo für die grüne Welle */
    private fun empfehlung(b: Uper) = b.folge(5) { da ->
        b.auswahl(2)
        if (da[0]) b.bits(9)
        if (da[1]) b.bits(3)
        if (da[2]) b.bits(14)
        if (da[3]) b.bits(8)
        b.regional(da[4])
    }

    /** ConnectionManeuverAssist: Rückstau und Ähnliches */
    private fun hinweis(b: Uper) = b.folge(5) { da ->
        b.bits(8)
        if (da[0]) b.bits(14)
        if (da[1]) b.bits(14)
        if (da[2]) b.bits(1)
        if (da[3]) b.bits(1)
        b.regional(da[4])
    }
}
