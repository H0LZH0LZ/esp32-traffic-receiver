package org.opentrafficmap.receiver

/**
 * Minimal UPER bit-reader for ETSI EN 302 637-3 DENM messages.
 *
 * Extracts causeCode and subCauseCode from the SituationContainer.
 * Follows Annex A of EN 302 637-3 V1.3.1:
 *   – DENM itself not extensible, 3 optional containers
 *   – ManagementContainer extensible, 5 optional-field flags
 *   – SituationContainer extensible, 2 optional-field flags, informationQuality mandatory
 *   – AltitudeValue INT(-100000..800001) = 20 bits
 *   – RelevanceDistance ENUM(8) = 3 bits, RelevanceTrafficDirection ENUM(4) = 2 bits
 */
object DenmParser {

    data class Cause(val causeCode: Int, val subCauseCode: Int) {
        fun label(de: Boolean): String = URSACHEN[causeCode]?.text(de) ?: "Code $causeCode"

        /** Unterursache. Texte gibt es für die, die in der Norm selbst stehen, sonst die Nummer. */
        fun sublabel(de: Boolean): String = when {
            subCauseCode == 0 -> ""
            else -> UNTERURSACHEN[causeCode]?.get(subCauseCode)?.text(de)?.let { "($it)" } ?: "/$subCauseCode"
        }
    }

    private fun String.text(de: Boolean) = split("|")[if (de) 0 else 1]

    /**
     * @param p      full 802.11 frame payload
     * @param btpOff byte offset of the 4-byte BTP-B header within [p]
     */
    fun extractCause(p: ByteArray, btpOff: Int): Cause? {
        val itsStart = btpOff + 4
        if (itsStart + 6 > p.size) return null
        if ((p[itsStart].toInt() and 0xFF) != 2) return null   // protocolVersion
        if ((p[itsStart + 1].toInt() and 0xFF) != 1) return null // messageID = DENM
        return try {
            parseDenmCause(Bits(p, itsStart + 6))
        } catch (_: Exception) {
            null
        }
    }

    private fun parseDenmCause(b: Bits): Cause? {
        // DecentralizedEnvironmentalNotificationMessage: 3 optional containers, not extensible
        val sitPresent = b.bit()
        b.bit()                       // location present
        b.bit()                       // alacarte present

        // ManagementContainer: extension bit + 5 optional/default field flags
        b.bit()
        val termPres    = b.bit()
        val relDistPres = b.bit()
        val relDirPres  = b.bit()
        val valDurPres  = b.bit()
        val transIntPres= b.bit()

        // ActionID: originatingStationID(32) + sequenceNumber(16)
        b.bits(48)

        // detectionTime + referenceTime: TimestampIts INTEGER(0..4398046511103) = 42 bits each
        b.bits(84)

        // termination OPTIONAL: ENUMERATED{isCancellation, isNegation} = 1 bit
        if (termPres == 1) b.bit()

        // eventPosition = ReferencePosition:
        //   latitude  INT(-900000000..900000000) = 31 bits
        //   longitude INT(-1800000000..1800000000) = 32 bits
        //   PosConfidenceEllipse: 3 × SemiAxisLength/HeadingValue(12b each) = 36 bits
        //   AltitudeValue INT(-100000..800001) = 20 bits
        //   AltitudeConfidence ENUMERATED(16 values) = 4 bits
        b.bits(123)

        // relevanceDistance OPTIONAL: ENUM(8 non-ext values) = 3 bits
        if (relDistPres == 1) b.bits(3)

        // relevanceTrafficDirection OPTIONAL: ENUM(4 non-ext values) = 2 bits
        if (relDirPres == 1) b.bits(2)

        // validityDuration DEFAULT(600): INT(0..86400) = 17 bits
        if (valDurPres == 1) b.bits(17)

        // transmissionInterval OPTIONAL: INT(1..10000) = 14 bits
        if (transIntPres == 1) b.bits(14)

        // stationType: INT(0..255) = 8 bits
        b.bits(8)

        if (sitPresent == 0) return null

        // SituationContainer: extension bit + 2 optional flags, informationQuality is mandatory
        b.bit()                        // extension bit
        b.bit()                        // linkedCause present
        b.bit()                        // eventHistory present
        b.bits(3)                      // informationQuality INT(0..7)

        b.bit()                        // CauseCode is extensible too (TS 102 894-2)
        val causeCode    = b.bits(8)
        val subCauseCode = b.bits(8)
        return Cause(causeCode, subCauseCode)
    }

    private class Bits(val b: ByteArray, startByte: Int) {
        var pos = startByte * 8

        fun bit(): Int {
            if (pos / 8 >= b.size) return 0
            return ((b[pos / 8].toInt() ushr (7 - pos % 8)) and 1).also { pos++ }
        }

        fun bits(n: Int): Int = (0 until n).fold(0) { acc, _ -> (acc shl 1) or bit() }
    }

    // ── Ursachen nach ETSI EN 302 637-3 V1.3.1, Tabelle 10 (Deutsch|Englisch) ──

    private val URSACHEN = mapOf(
        1  to "Verkehrsstau|Traffic jam",
        2  to "Unfall|Accident",
        3  to "Baustelle|Roadworks",
        6  to "Glätte|Slippery road",
        9  to "Schlechte Fahrbahn|Hazardous road surface",
        10 to "Hindernis auf der Fahrbahn|Obstacle on the road",
        11 to "Tier auf der Fahrbahn|Animal on the road",
        12 to "Person auf der Fahrbahn|Person on the road",
        14 to "Falschfahrer|Wrong-way driver",
        15 to "Rettung und Bergung|Rescue and recovery",
        17 to "Extremes Wetter|Extreme weather",
        18 to "Schlechte Sicht|Reduced visibility",
        19 to "Starker Niederschlag|Heavy precipitation",
        26 to "Langsames Fahrzeug|Slow vehicle",
        27 to "Gefährliches Stauende|Dangerous end of queue",
        91 to "Fahrzeugpanne|Vehicle breakdown",
        92 to "Nach einem Unfall|Post crash",
        93 to "Gesundheitlicher Notfall|Human problem",
        94 to "Stehendes Fahrzeug|Stationary vehicle",
        95 to "Einsatzfahrzeug nähert sich|Emergency vehicle approaching",
        96 to "Gefährliche Kurve|Dangerous curve",
        97 to "Kollisionsgefahr|Collision risk",
        98 to "Vorfahrt oder Rot missachtet|Signal violation",
        99 to "Gefährliche Situation|Dangerous situation",
    )

    private val UNTERURSACHEN: Map<Int, Map<Int, String>> = mapOf(
        1  to mapOf(2 to "wächst langsam|slowly increasing", 3 to "wächst|increasing", 4 to "wächst stark|strongly increasing",
                    5 to "steht|stationary", 6 to "löst sich langsam auf|slightly decreasing", 7 to "löst sich auf|decreasing",
                    8 to "löst sich schnell auf|strongly decreasing"),
        2  to mapOf(8 to "Hilfe angefordert|assistance requested"),
        3  to mapOf(4 to "Tagesbaustelle|short-term", 5 to "Straßenreinigung|street cleaning", 6 to "Winterdienst|winter service"),
        14 to mapOf(1 to "falsche Spur|wrong lane", 2 to "falsche Richtung|wrong direction"),
        91 to mapOf(1 to "Tank leer|lack of fuel", 2 to "Batterie leer|lack of battery", 3 to "Motor|engine", 4 to "Getriebe|transmission",
                    5 to "Kühlung|engine cooling", 6 to "Bremsen|brakes", 7 to "Lenkung|steering", 8 to "Reifen|tyre puncture"),
        92 to mapOf(1 to "ohne Notruf|no eCall", 2 to "Notruf von Hand|manual eCall", 3 to "Notruf automatisch|automatic eCall",
                    4 to "Notruf ohne Netz|eCall without network"),
        93 to mapOf(1 to "Blutzucker|glycaemia", 2 to "Herz|heart"),
        94 to mapOf(1 to "gesundheitlicher Notfall|human problem", 2 to "Panne|breakdown", 3 to "Unfall|post crash",
                    4 to "Haltestelle|public transport stop", 5 to "Gefahrgut|dangerous goods"),
        95 to mapOf(1 to "Einsatzfahrzeug|emergency vehicle", 2 to "bevorrechtigtes Fahrzeug|prioritised vehicle"),
        96 to mapOf(1 to "Linkskurve|left turn", 2 to "Rechtskurve|right turn", 3 to "mehrere Kurven|multiple curves",
                    4 to "mehrere, zuerst links|multiple, left first", 5 to "mehrere, zuerst rechts|multiple, right first"),
        97 to mapOf(1 to "längs|longitudinal", 2 to "kreuzend|crossing", 3 to "seitlich|lateral",
                    4 to "Fußgänger oder Radfahrer|vulnerable road user"),
        98 to mapOf(1 to "Stoppschild|stop sign", 2 to "Ampel|traffic light", 3 to "Abbiegeregel|turning regulation"),
        99 to mapOf(1 to "Notbremslicht|emergency brake lights", 2 to "Insassenschutz aktiv|pre-crash system active", 3 to "ESP aktiv|ESP active",
                    4 to "ABS aktiv|ABS active", 5 to "Notbremsassistent aktiv|AEB active", 6 to "Bremswarnung|brake warning",
                    7 to "Kollisionswarnung|collision warning"),
    )
}
