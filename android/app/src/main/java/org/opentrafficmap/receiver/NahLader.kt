package org.opentrafficmap.receiver

import android.graphics.Canvas
import org.osmdroid.util.MapTileIndex
import org.osmdroid.views.MapView
import org.osmdroid.views.Projection
import org.osmdroid.views.overlay.Overlay
import kotlin.math.PI
import kotlin.math.floor
import kotlin.math.ln
import kotlin.math.tan

/**
 * Kartenbilder gibt es nur bis zu einer höchsten Zoomstufe. Darüber vergrößert osmdroid die
 * vorhandenen Bilder, lädt aber keine nach. Das holt diese unsichtbare Ebene nach.
 */
class NahLader(private val map: MapView) : Overlay() {

    private val angefragt = HashMap<Long, Long>()

    override fun draw(canvas: Canvas, pj: Projection) {
        val provider = map.tileProvider
        val stufe = provider.tileSource.maximumZoomLevel
        if (pj.zoomLevel < stufe + 1) return
        val jetzt = System.currentTimeMillis()
        val box = pj.boundingBox
        val n = 1 shl stufe
        fun spalte(lon: Double) = floor((lon + 180) / 360 * n).toInt().coerceIn(0, n - 1)
        fun zeile(lat: Double): Int {
            val b = Math.toRadians(lat)
            return floor((1 - ln(tan(b) + 1 / kotlin.math.cos(b)) / PI) / 2 * n).toInt().coerceIn(0, n - 1)
        }
        for (x in spalte(box.lonWest)..spalte(box.lonEast)) for (y in zeile(box.latNorth)..zeile(box.latSouth)) {
            val i = MapTileIndex.getTileIndex(stufe, x, y)
            if (jetzt - (angefragt[i] ?: 0L) < WIEDER_MS) continue
            if (angefragt.size > 500) angefragt.clear()
            angefragt[i] = jetzt
            provider.getMapTile(i)
            map.postInvalidateDelayed(1_500)     // dann liegt das Bild im Speicher
        }
    }

    private companion object { const val WIEDER_MS = 10_000L }
}
