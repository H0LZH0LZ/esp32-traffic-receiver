package org.opentrafficmap.receiver

import kotlin.math.cos

/** Ein Weg über die Kreuzung. [gruppe] ist die Signalgruppe, die ihn freigibt. */
data class Verbindung(val nach: Int, val gruppe: Int?, val andereKreuzung: Boolean)

data class Spur(
    val id: Int,
    val art: Art,
    val hinein: Boolean,
    val hinaus: Boolean,
    /** Breite und Länge, beginnt an der Haltelinie */
    val punkte: List<Pair<Double, Double>>,
    val verbindungen: List<Verbindung>,
) {
    enum class Art { FAHRZEUGE, FUSSGAENGER, RAD, SCHIENE, SONSTIGE }
}

data class Kreuzung(val id: Long, val name: String?, val revision: Int, val spuren: List<Spur>)

/** Liest aus einer MAPEM (ETSI TS 103 301, Aufbau nach ISO/TS 19091) den Plan der Kreuzung. */
object MapemParser {

    fun lesen(p: ByteArray, btpOff: Int): List<Kreuzung>? {
        val its = btpOff + 4
        if (its + 6 > p.size) return null
        if (p[its].toInt() != 2 || p[its + 1].toInt() != 5) return null // Version 2, MAPEM
        return try { karte(Uper(p, its + 6)) } catch (_: Uper.NichtLesbar) { null }
    }

    private fun karte(b: Uper): List<Kreuzung> {
        // Nach den Kreuzungen kommt nichts, was die App braucht
        b.bits(1)
        val da = List(8) { b.ja() }
        if (da[0]) b.bits(20)
        b.bits(7)                                   // msgIssueRevision
        if (da[1]) b.auswahl(3)                     // layerType
        if (da[2]) b.bits(7)                        // layerID
        return if (da[3]) b.liste(5) { kreuzung(b) } else emptyList()
    }

    private fun kreuzung(b: Uper): Kreuzung = b.folge(5) { da ->
        val name = if (da[0]) b.name() else null
        val id = b.kreuzungsId()
        val revision = b.bits(7)
        val mitte = b.folge(2) { (hoehe, regional) ->
            val lat = (b.lang(31) - 900_000_000L) / 1e7
            val lon = (b.lang(32) - 1_800_000_000L) / 1e7
            if (hoehe) b.bits(16)
            b.regional(regional)
            lat to lon
        }
        if (da[1]) b.bits(15)                       // laneWidth
        if (da[2]) tempolimits(b)
        val roh = b.liste(8) { spur(b, mitte) }
        // Der Rest (Vorrangdaten, regionale Zusätze) wird überlesen
        if (da[3]) b.liste(5) { b.folge(0) { b.regionalEins() } }
        b.regional(da[4])
        Kreuzung(id, name, revision, berechnet(roh, mitte))
    }

    private fun tempolimits(b: Uper) { b.liste(4) { b.auswahl(4); b.bits(13) } }

    /** Zwischenstand: entweder fertige Punkte oder „wie Spur [wie], aber verschoben“ */
    private class Roh(val spur: Spur, val wie: Int?, val x: Int, val y: Int)

    private fun spur(b: Uper, mitte: Pair<Double, Double>): Roh = b.folge(7) { da ->
        val id = b.bits(8)
        if (da[0]) b.name()
        if (da[1]) b.bits(4)
        if (da[2]) b.bits(4)
        // LaneAttributes
        val attrRegional = b.ja()
        val hinein = b.ja(); val hinaus = b.ja()
        b.bits(10)                                  // sharedWith
        val art = when (val a = b.auswahl(3)) {
            null -> { b.offen(); Spur.Art.SONSTIGE }
            0    -> { if (b.ja()) throw Uper.NichtLesbar(); b.bits(8); Spur.Art.FAHRZEUGE }
            else -> { b.bits(16); when (a) {
                1, 3 -> Spur.Art.FUSSGAENGER
                2    -> Spur.Art.RAD
                6    -> Spur.Art.SCHIENE
                else -> Spur.Art.SONSTIGE
            } }
        }
        if (attrRegional) b.regionalEins()
        if (da[3]) b.bits(12)                       // maneuvers

        // NodeListXY: Punkte oder Verweis auf eine andere Spur
        var punkte = emptyList<Pair<Double, Double>>()
        var wie: Int? = null; var x = 0; var y = 0
        when (b.auswahl(1)) {
            null -> b.offen()
            0 -> punkte = punkte(b, mitte)
            else -> b.folge(4) { c ->
                val ref = b.bits(8)
                x = achse(b); y = achse(b)
                if (c[0]) b.bits(15)
                if (c[1]) b.bits(12)
                if (c[2]) b.bits(12)
                b.regional(c[3])
                // Gedrehte oder gestreckte Spuren lieber weglassen als falsch zeichnen
                if (!c[0] && !c[1] && !c[2]) wie = ref
            }
        }
        val verbindungen = if (da[4]) b.liste(4) { verbindung(b) } else emptyList()
        if (da[5]) b.liste(3) { b.bits(8) }         // overlays
        b.regional(da[6])
        Roh(Spur(id, art, hinein, hinaus, punkte, verbindungen), wie, x, y)
    }

    private fun achse(b: Uper) = if (b.ja()) b.bits(16) - 32767 else b.bits(12) - 2047

    private fun verbindung(b: Uper): Verbindung {
        val andere = b.ja(); val gruppe = b.ja(); val klasse = b.ja(); val nr = b.ja()
        val richtung = b.ja()
        val nach = b.bits(8)
        if (richtung) b.bits(12)
        if (andere) b.kreuzungsId()
        val g = if (gruppe) b.bits(8) else null
        if (klasse) b.bits(8)
        if (nr) b.bits(8)
        return Verbindung(nach, g, andere)
    }

    /** Jeder Punkt ist gegenüber dem vorigen verschoben, der erste gegenüber der Mitte. Angaben in cm. */
    private fun punkte(b: Uper, mitte: Pair<Double, Double>): List<Pair<Double, Double>> {
        var ort = mitte
        return b.liste(6, 2) {
            b.folge(1) { (zusatz) ->
                val art = b.bits(3)
                if (art < 6) {
                    val n = intArrayOf(10, 11, 12, 13, 14, 16)[art]
                    val x = b.versatz(n)
                    ort = verschoben(ort, x, b.versatz(n))
                } else if (art == 6) {
                    val lon = (b.lang(32) - 1_800_000_000L) / 1e7
                    ort = (b.lang(31) - 900_000_000L) / 1e7 to lon
                } else throw Uper.NichtLesbar()     // regionale Koordinaten
                if (zusatz) zusaetze(b)
                ort
            }
        }
    }

    private fun zusaetze(b: Uper) = b.folge(7) { da ->
        if (da[0]) b.liste(3) { b.auswahl(4) }
        if (da[1]) b.liste(3) { b.auswahl(6) }
        if (da[2]) b.liste(3) { b.auswahl(6) }
        if (da[3]) b.liste(3) {
            when (b.auswahl(3)) {
                null    -> b.offen()
                0, 4    -> b.bits(9)
                1, 2, 3 -> b.bits(8)
                5       -> tempolimits(b)
                6       -> b.regional(true)
                else    -> throw Uper.NichtLesbar()
            }
        }
        if (da[4]) b.bits(10)
        if (da[5]) b.bits(10)
        b.regional(da[6])
    }

    private fun verschoben(o: Pair<Double, Double>, xCm: Int, yCm: Int): Pair<Double, Double> {
        val lat = o.first + yCm / 100.0 / METER_JE_GRAD
        return lat to o.second + xCm / 100.0 / (METER_JE_GRAD * cos(Math.toRadians(o.first)))
    }

    private fun berechnet(roh: List<Roh>, mitte: Pair<Double, Double>): List<Spur> {
        val fertig = roh.filter { it.wie == null }.associate { it.spur.id to it.spur.punkte }
        return roh.map { r ->
            val vorbild = r.wie?.let { fertig[it] } ?: return@map r.spur
            r.spur.copy(punkte = vorbild.map { verschoben(it, r.x, r.y) })
        }
    }

    private const val METER_JE_GRAD = 111_320.0
}
