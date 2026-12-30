package org.opentrafficmap.receiver

import android.content.Context
import android.graphics.Bitmap
import android.graphics.Canvas
import android.graphics.Paint
import android.graphics.Typeface
import android.graphics.drawable.BitmapDrawable
import android.graphics.drawable.Drawable
import androidx.core.content.ContextCompat
import androidx.core.graphics.drawable.DrawableCompat
import org.osmdroid.util.GeoPoint
import org.osmdroid.views.MapView
import org.osmdroid.views.Projection
import org.osmdroid.views.overlay.Marker
import org.osmdroid.views.overlay.Polyline

class MarkerLayer(private val map: MapView, private val context: Context) {

    private data class Entry(val marker: Marker, val createdMs: Long)

    private val entries = ArrayDeque<Entry>()

    // One marker per CAM station, updated in place instead of stacking
    private val camMarkers  = mutableMapOf<Long, Marker>()
    private val camLastSeen = mutableMapOf<Long, Long>()

    // Path tracking for CAM vehicles
    private val pathPoints   = mutableMapOf<Long, MutableList<GeoPoint>>()
    private val pathLines    = mutableMapOf<Long, Polyline>()
    private val pathLastSeen = mutableMapOf<Long, Long>()

    /** Ampeln und Kreuzungen stehen still und senden ständig: ein Symbol je Sender genügt */
    private val feste = mutableMapOf<Pair<Long, ItsG5Decoder.MsgType>, FesterMarker>()

    private val kreuzungen = KreuzungLayer(map, context).also { map.overlays.add(0, it) }

    private inner class FesterMarker(var frame: Frame) : Marker(map) {
        var gesehen = System.currentTimeMillis()
        override fun draw(canvas: Canvas, pj: Projection) {
            if (!kreuzungen.zeigt(frame, pj.zoomLevel)) super.draw(canvas, pj)
        }
    }

    fun add(f: Frame) {
        kreuzungen.add(f)
        val ll = f.latLon ?: return
        val pt = GeoPoint(ll.first, ll.second)

        if (f.msgType == ItsG5Decoder.MsgType.CAM && f.stationId != null) {
            updatePath(f.stationId, pt)
            updateCamMarker(f, pt)
            return
        }

        if ((f.msgType == ItsG5Decoder.MsgType.SPATEM || f.msgType == ItsG5Decoder.MsgType.MAPEM) && f.stationId != null) {
            val m = feste.getOrPut(f.stationId to f.msgType) {
                FesterMarker(f).apply {
                    setAnchor(Marker.ANCHOR_CENTER, Marker.ANCHOR_CENTER)
                    icon = makeDrawable(f.msgType)
                }.also { map.overlays.add(it) }
            }
            m.frame = f; m.gesehen = System.currentTimeMillis()
            m.position = pt; m.title = buildTitle(f); m.snippet = buildSnippet(f)
            map.invalidate()
            return
        }

        val m = Marker(map).apply {
            position = pt
            setAnchor(Marker.ANCHOR_CENTER, Marker.ANCHOR_CENTER)
            icon    = makeDrawable(f.msgType)
            f.headingDeg?.let { rotation = it.toFloat() }
            title   = buildTitle(f)
            snippet = buildSnippet(f)
        }
        map.overlays.add(m)
        entries.addLast(Entry(m, System.currentTimeMillis()))
        prune()
    }

    private fun updateCamMarker(f: Frame, pt: GeoPoint) {
        val sid = f.stationId!!
        val m = camMarkers.getOrPut(sid) {
            Marker(map).apply {
                setAnchor(Marker.ANCHOR_CENTER, Marker.ANCHOR_CENTER)
            }.also { map.overlays.add(it) }
        }
        m.position = pt
        m.icon     = makeCarIcon(f.speedMps, f.headingDeg)
        m.title    = buildTitle(f)
        m.snippet  = buildSnippet(f)
        camLastSeen[sid] = System.currentTimeMillis()
        map.invalidate()
    }

    /** Bitmap with pre-rotated car icon + speed text below.
     *  Rotation is baked in so the label stays horizontal on the map. */
    private fun makeCarIcon(speedMps: Double?, headingDeg: Double?): Drawable {
        val dm      = context.resources.displayMetrics
        val iconPx  = (40 * dm.density).toInt()
        val hasSpd  = speedMps != null && speedMps > 0.5
        val textH   = if (hasSpd) (16 * dm.density).toInt() else 0
        val totalH  = iconPx + textH

        val bm = Bitmap.createBitmap(iconPx, totalH, Bitmap.Config.ARGB_8888)
        val canvas = Canvas(bm)

        val carD = ContextCompat.getDrawable(context, R.drawable.ic_marker_car)!!.mutate()
        DrawableCompat.setTint(carD, ItsG5Decoder.MsgType.CAM.color)
        canvas.save()
        canvas.rotate(headingDeg?.toFloat() ?: 0f, iconPx / 2f, iconPx / 2f)
        carD.setBounds(0, 0, iconPx, iconPx)
        carD.draw(canvas)
        canvas.restore()

        if (hasSpd) {
            val paint = Paint(Paint.ANTI_ALIAS_FLAG).apply {
                textSize  = 10 * dm.density
                textAlign = Paint.Align.CENTER
                typeface  = Typeface.DEFAULT_BOLD
            }
            val text = "%.0f km/h".format(speedMps!! * 3.6)
            val y    = iconPx + 11 * dm.density
            // Dunkler Rand um weiße Schrift, lesbar auf heller und dunkler Karte
            paint.style = Paint.Style.STROKE; paint.strokeWidth = 3 * dm.density
            paint.strokeJoin = Paint.Join.ROUND; paint.color = 0xFF1C1C1E.toInt()
            canvas.drawText(text, iconPx / 2f, y, paint)
            paint.style = Paint.Style.FILL; paint.color = 0xFFFFFFFF.toInt()
            canvas.drawText(text, iconPx / 2f, y, paint)
        }

        return BitmapDrawable(context.resources, bm)
    }

    fun prune() {
        val now   = System.currentTimeMillis()
        val ttlMs = Prefs.markerTtlMinutes(context).toLong() * 60_000L
        var changed = false

        while (entries.isNotEmpty() && now - entries.first().createdMs > ttlMs) {
            map.overlays.remove(entries.removeFirst().marker)
            changed = true
        }
        while (entries.size > MAX_MARKERS) {
            map.overlays.remove(entries.removeFirst().marker)
            changed = true
        }

        val stalePaths = pathLastSeen.entries.filter { now - it.value > ttlMs }.map { it.key }
        for (sid in stalePaths) {
            pathLines.remove(sid)?.let { map.overlays.remove(it); changed = true }
            pathPoints.remove(sid)
            pathLastSeen.remove(sid)
        }

        val staleCams = camLastSeen.entries.filter { now - it.value > ttlMs }.map { it.key }
        for (sid in staleCams) {
            camMarkers.remove(sid)?.let { map.overlays.remove(it); changed = true }
            camLastSeen.remove(sid)
        }

        kreuzungen.prune(ttlMs)
        for (k in feste.filterValues { now - it.gesehen > ttlMs }.keys) {
            feste.remove(k)?.let { map.overlays.remove(it); changed = true }
        }

        if (changed) map.invalidate()
    }

    fun clear() {
        for (e in entries) map.overlays.remove(e.marker)
        entries.clear()
        for (m in feste.values) map.overlays.remove(m)
        feste.clear(); kreuzungen.clear()
        for (poly in pathLines.values) map.overlays.remove(poly)
        pathLines.clear(); pathPoints.clear(); pathLastSeen.clear()
        for (m in camMarkers.values) map.overlays.remove(m)
        camMarkers.clear(); camLastSeen.clear()
        map.invalidate()
    }

    private fun updatePath(stationId: Long, pt: GeoPoint) {
        val pts = pathPoints.getOrPut(stationId) { mutableListOf() }
        pts.add(pt)
        if (pts.size > PATH_MAX_POINTS) pts.removeAt(0)

        val line = pathLines.getOrPut(stationId) {
            Polyline().also { poly ->
                poly.outlinePaint.color       = ItsG5Decoder.MsgType.CAM.color
                poly.outlinePaint.strokeWidth = 5f
                poly.outlinePaint.alpha       = 160
                map.overlays.add(0, poly)
            }
        }
        line.setPoints(pts)
        pathLastSeen[stationId] = System.currentTimeMillis()
        map.invalidate()
    }

    private fun makeDrawable(t: ItsG5Decoder.MsgType): Drawable {
        val resId = when (t) {
            ItsG5Decoder.MsgType.CAM    -> R.drawable.ic_marker_car
            ItsG5Decoder.MsgType.SPATEM -> R.drawable.ic_marker_trafficlight
            ItsG5Decoder.MsgType.MAPEM  -> R.drawable.ic_marker_intersection
            ItsG5Decoder.MsgType.DENM   -> R.drawable.ic_marker_hazard
            else                        -> R.drawable.ic_marker_dot
        }
        val d = ContextCompat.getDrawable(context, resId)!!.mutate()
        DrawableCompat.setTint(d, t.color)
        return d
    }

    private fun buildTitle(f: Frame): String {
        val sid = f.stationId?.let { "#%08x".format(it.toInt()) } ?: ""
        return if (sid.isEmpty()) "${f.msgType.short} frame #${f.seq}"
               else "${f.msgType.short} $sid"
    }

    private fun buildSnippet(f: Frame): String {
        val (lat, lon) = f.latLon ?: return "len=${f.len}"
        val sb = StringBuilder()
        sb.append("lat=%.6f  lon=%.6f\n".format(lat, lon))
        f.speedMps?.takeIf { it > 0.5 }?.let { sb.append("speed=%.1f km/h\n".format(it * 3.6)) }
        f.headingDeg?.let { sb.append("hdg=%.0f°\n".format(it)) }
        sb.append("len=${f.len}")
        return sb.toString()
    }

    companion object {
        private const val MAX_MARKERS     = 500
        private const val PATH_MAX_POINTS = 50
    }
}
