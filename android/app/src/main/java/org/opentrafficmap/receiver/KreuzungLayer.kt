package org.opentrafficmap.receiver

import android.content.Context
import android.graphics.Canvas
import android.graphics.DashPathEffect
import android.graphics.Paint
import android.graphics.Path
import android.graphics.Point
import org.osmdroid.util.GeoPoint
import org.osmdroid.views.MapView
import org.osmdroid.views.Projection
import org.osmdroid.views.overlay.Overlay
import kotlin.math.hypot

/**
 * Zeichnet die Spuren einer Kreuzung (aus der MAPEM) und darüber die Fahrwege in der Farbe
 * ihrer Ampel (aus der SPATEM). Ohne frische Ampelnachricht bleiben die Wege grau.
 */
class KreuzungLayer(private val map: MapView, private val context: Context) : Overlay() {

    private class Eintrag(var plan: Kreuzung, var gesehen: Long)
    private class Stand(val gruppen: Map<Int, SpatTemParser.Phase>, val zeit: Long)

    private val plaene = mutableMapOf<Long, Eintrag>()
    private val ampeln = mutableMapOf<Long, Stand>()
    private val dp = context.resources.displayMetrics.density

    private val stift = Paint(Paint.ANTI_ALIAS_FLAG).apply {
        style = Paint.Style.STROKE; strokeJoin = Paint.Join.ROUND
    }

    fun add(f: Frame) {
        val jetzt = System.currentTimeMillis()
        f.kreuzungen?.forEach { neu ->
            val alt = plaene[neu.id]
            // Große Pläne kommen in mehreren Teilen, gleiche Fassung also zusammenführen
            val plan = if (alt == null || alt.plan.revision != neu.revision) neu
                       else neu.copy(spuren = (alt.plan.spuren + neu.spuren).associateBy { it.id }.values.toList())
            plaene[neu.id] = Eintrag(plan, jetzt)
        }
        f.ampeln?.forEach { ampeln[it.kreuzung] = Stand(it.gruppen, jetzt) }
        if (!f.kreuzungen.isNullOrEmpty() || !f.ampeln.isNullOrEmpty()) {
            map.invalidate()
            map.postInvalidateDelayed(FRISCH_MS + 100)   // danach wird die Farbe grau
        }
    }

    /** Sind für diese Nachricht gerade Spuren zu sehen? Dann stört das Symbol in der Mitte. */
    fun zeigt(f: Frame, zoom: Double): Boolean = zoom >= AB_ZOOM &&
        ((f.kreuzungen?.any { it.id in plaene } ?: false) || (f.ampeln?.any { a -> plaene.keys.any { gleich(it, a.kreuzung) } } ?: false))

    fun prune(ttlMs: Long) {
        val jetzt = System.currentTimeMillis()
        plaene.values.removeAll { jetzt - it.gesehen > ttlMs }
        ampeln.values.removeAll { jetzt - it.zeit > FRISCH_MS }
    }

    fun clear() { plaene.clear(); ampeln.clear() }

    /** Die Region ist freiwillig und fehlt manchmal in einer der beiden Nachrichten */
    private fun gleich(a: Long, b: Long) = a == b || ((a shr 16 == 0L || b shr 16 == 0L) && (a and 0xFFFF) == (b and 0xFFFF))

    private fun phasen(id: Long): Map<Int, SpatTemParser.Phase> {
        val stand = ampeln[id] ?: ampeln.entries.firstOrNull { gleich(it.key, id) }?.value ?: return emptyMap()
        return if (System.currentTimeMillis() - stand.zeit <= FRISCH_MS) stand.gruppen else emptyMap()
    }

    override fun draw(canvas: Canvas, pj: Projection) {
        if (pj.zoomLevel < AB_ZOOM) return
        val meter = pj.metersToPixels(1f)
        for (e in plaene.values) {
            val phasen = phasen(e.plan.id)
            val spuren = e.plan.spuren.filter { it.punkte.size >= 2 }.map { it to it.punkte.map { p -> pixel(pj, p) } }
            val nach = spuren.associate { it.first.id to it }

            // Fahrbahnen
            for ((s, p) in spuren) {
                val zuFuss = s.art == Spur.Art.FUSSGAENGER || s.art == Spur.Art.RAD
                if (zuFuss) continue
                val breite = maxOf(2.6f * meter, 2 * dp)
                linie(canvas, weg(p), breite + 1.5f * dp, 0xB0FFFFFF.toInt(), Paint.Cap.BUTT)
                linie(canvas, weg(p), breite, if (s.hinein) 0xFF55585E.toInt() else 0xFF7C8088.toInt(), Paint.Cap.BUTT)
            }
            // Überwege gestrichelt, in der Farbe ihrer Ampel
            for ((s, p) in spuren) {
                if (s.art != Spur.Art.FUSSGAENGER && s.art != Spur.Art.RAD) continue
                val f = farbe(s.verbindungen.mapNotNull { it.gruppe }.map { phasen[it] }.distinct().singleOrNull())
                stift.pathEffect = DashPathEffect(floatArrayOf(0.7f * meter + dp, 0.5f * meter + dp), 0f)
                linie(canvas, weg(p), maxOf(2.2f * meter, 2 * dp), f, Paint.Cap.BUTT)
                stift.pathEffect = null
            }
            // Fahrwege über die Kreuzung. Grün zuletzt, damit es oben liegt.
            val wege = spuren.filter { it.first.hinein && it.first.art != Spur.Art.FUSSGAENGER && it.first.art != Spur.Art.RAD }
                .flatMap { (s, p) -> s.verbindungen.map { v -> Triple(p, v, v.gruppe?.let { phasen[it] }) } }
                .sortedBy { REIHE.indexOf(it.third) }
            for ((p, v, phase) in wege) {
                val ziel = if (v.andereKreuzung) null else nach[v.nach]?.second
                val w = Path()
                // Auf den letzten Metern vor der Haltelinie beginnen, damit man die Spur erkennt
                val a = p[0]; val ra = richtung(p); val vor = 9 * meter
                w.moveTo(a[0] - ra[0] * vor, a[1] - ra[1] * vor)
                w.lineTo(a[0], a[1])
                if (ziel != null) {
                    val z = ziel[0]; val rz = richtung(ziel)
                    val k = 0.45f * hypot(z[0] - a[0], z[1] - a[1])
                    w.cubicTo(a[0] + ra[0] * k, a[1] + ra[1] * k, z[0] + rz[0] * k, z[1] + rz[1] * k, z[0], z[1])
                }
                // Freie Wege kräftig, gesperrte schmal, sonst verdeckt das Rot die ganze Mitte
                val frei = phase == SpatTemParser.Phase.GREEN || phase == SpatTemParser.Phase.YELLOW
                val b = if (frei) maxOf(1.1f * meter, 3 * dp) else maxOf(0.45f * meter, 1.5f * dp)
                if (frei) linie(canvas, w, b + 2 * dp, 0xFF1C1C1E.toInt(), Paint.Cap.ROUND)
                linie(canvas, w, b, farbe(phase), Paint.Cap.ROUND)
            }
        }
    }

    private fun linie(c: Canvas, w: Path, breite: Float, farbe: Int, ende: Paint.Cap) {
        stift.strokeWidth = breite; stift.color = farbe; stift.strokeCap = ende
        c.drawPath(w, stift)
    }

    private fun weg(p: List<FloatArray>) = Path().apply {
        moveTo(p[0][0], p[0][1]); for (q in p.drop(1)) lineTo(q[0], q[1])
    }

    /** Einheitsvektor vom zweiten Punkt der Spur über die Haltelinie in die Kreuzung hinein */
    private fun richtung(p: List<FloatArray>): FloatArray {
        val x = p[0][0] - p[1][0]; val y = p[0][1] - p[1][1]; val l = hypot(x, y).coerceAtLeast(0.001f)
        return floatArrayOf(x / l, y / l)
    }

    private fun pixel(pj: Projection, p: Pair<Double, Double>): FloatArray {
        val q = pj.toPixels(GeoPoint(p.first, p.second), Point())
        return floatArrayOf(q.x.toFloat(), q.y.toFloat())
    }

    private fun farbe(p: SpatTemParser.Phase?): Int = when (p) {
        SpatTemParser.Phase.RED        -> 0xFFE53935.toInt()
        SpatTemParser.Phase.RED_YELLOW -> 0xFFFB8C00.toInt()
        SpatTemParser.Phase.YELLOW     -> 0xFFFDD835.toInt()
        SpatTemParser.Phase.GREEN      -> 0xFF43C64A.toInt()
        else                           -> 0xFFB4B8BF.toInt()
    }

    companion object {
        const val AB_ZOOM = 17.0
        /** Älter darf eine Ampelfarbe nicht sein */
        private const val FRISCH_MS = 5_000L
        private val REIHE = listOf(null, SpatTemParser.Phase.UNKNOWN, SpatTemParser.Phase.MIXED, SpatTemParser.Phase.RED,
            SpatTemParser.Phase.RED_YELLOW, SpatTemParser.Phase.YELLOW, SpatTemParser.Phase.GREEN)
    }
}
