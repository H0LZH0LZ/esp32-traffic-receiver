package org.opentrafficmap.receiver

import android.content.Context
import android.view.LayoutInflater
import android.view.View
import android.widget.TextView
import com.google.android.material.bottomsheet.BottomSheetDialog
import java.text.SimpleDateFormat
import java.util.Date
import java.util.Locale
import kotlin.math.abs

object FrameDetailSheet {

    private val timeFmt = SimpleDateFormat("HH:mm:ss.SSS", Locale.US)

    fun show(context: Context, f: Frame) {
        val sheet = BottomSheetDialog(context)
        val view  = LayoutInflater.from(context).inflate(R.layout.dialog_frame_detail, null)
        sheet.setContentView(view)

        view.findViewById<View>(R.id.detailDot)
            .backgroundTintList = android.content.res.ColorStateList.valueOf(f.msgType.color)
        view.findViewById<TextView>(R.id.detailTitle).text = titleFor(context, f)
        view.findViewById<TextView>(R.id.detailSize).text  = "${f.len} B"
        view.findViewById<TextView>(R.id.detailErklaerung).setText(Erklaerung.zu(f.msgType))
        view.findViewById<TextView>(R.id.detailMeta).text  = buildMeta(context, f)
        view.findViewById<TextView>(R.id.detailHex).text   = hexDump(f.payload)

        sheet.show()
    }

    private fun deutsch(ctx: Context) = ctx.resources.configuration.locales[0].language == "de"

    private fun titleFor(ctx: Context, f: Frame): String = when (f.msgType) {
        ItsG5Decoder.MsgType.CAM     -> ctx.getString(R.string.detail_type_cam)
        ItsG5Decoder.MsgType.DENM    -> f.denmCause
            ?.let { "DENM – ${it.label(deutsch(ctx))}" }
            ?: ctx.getString(R.string.detail_type_denm)
        ItsG5Decoder.MsgType.MAPEM   -> ctx.getString(R.string.detail_type_mapem)
        ItsG5Decoder.MsgType.SPATEM  -> ctx.getString(R.string.detail_type_spatem)
        ItsG5Decoder.MsgType.IVIM    -> ctx.getString(R.string.detail_type_ivim)
        ItsG5Decoder.MsgType.SREM    -> ctx.getString(R.string.detail_type_srem)
        ItsG5Decoder.MsgType.SSEM    -> ctx.getString(R.string.detail_type_ssem)
        ItsG5Decoder.MsgType.TLM     -> ctx.getString(R.string.detail_type_tlm)
        ItsG5Decoder.MsgType.RTCMEM  -> ctx.getString(R.string.detail_type_rtcmem)
        ItsG5Decoder.MsgType.UNKNOWN -> when (f.etherType) {
            null   -> ctx.getString(R.string.detail_type_unknown)
            0x8947 -> ctx.getString(R.string.detail_type_itsg5_unknown)
            else   -> "EtherType 0x%04x".format(f.etherType)
        }
    }

    private fun buildMeta(ctx: Context, f: Frame): String {
        val sb = StringBuilder()
        fun row(label: String, value: String) = sb.append("%-14s  %s\n".format(label, value))

        row(ctx.getString(R.string.detail_label_frame), "#${f.seq}")
        row(ctx.getString(R.string.detail_label_time),
            timeFmt.format(Date()) + "  (ts ${f.sec}.%06d s)".format(f.usec))
        row(ctx.getString(R.string.detail_label_ethertype), when (f.etherType) {
            null   -> "—"
            0x8947 -> "0x8947  ITS-G5"
            else   -> "0x%04x".format(f.etherType)
        })

        if (f.stationId != null)
            row(ctx.getString(R.string.detail_label_station), "%016x".format(f.stationId))

        val ll = f.latLon
        if (ll != null) {
            val latStr = "%.6f° %s".format(abs(ll.first),  if (ll.first  >= 0) "N" else "S")
            val lonStr = "%.6f° %s".format(abs(ll.second), if (ll.second >= 0) "E" else "W")
            row(ctx.getString(R.string.detail_label_position), "$latStr   $lonStr")
        } else {
            row(ctx.getString(R.string.detail_label_position), "—")
        }

        if (f.speedMps != null && f.speedMps > 0.0)
            row(ctx.getString(R.string.detail_label_speed), "%.1f km/h".format(f.speedMps * 3.6))
        if (f.headingDeg != null)
            row(ctx.getString(R.string.detail_label_heading),
                "%.1f°  %s".format(f.headingDeg, compassPoint(f.headingDeg)))
        f.kreuzungen?.forEach { k ->
            row(ctx.getString(R.string.detail_label_intersection), (k.name?.let { "$it  " } ?: "") + "#${k.id and 0xFFFF}")
            row(ctx.getString(R.string.detail_label_lanes), "${k.spuren.size}")
        }
        f.ampeln?.forEach { a ->
            row(ctx.getString(R.string.detail_label_intersection), "#${a.kreuzung and 0xFFFF}")
            a.gruppen.toSortedMap().forEach { (nr, phase) ->
                row(ctx.getString(R.string.detail_label_group, nr), ctx.getString(when (phase) {
                    SpatTemParser.Phase.RED        -> R.string.log_phase_red
                    SpatTemParser.Phase.RED_YELLOW -> R.string.log_phase_red_yellow
                    SpatTemParser.Phase.YELLOW     -> R.string.log_phase_yellow
                    SpatTemParser.Phase.GREEN      -> R.string.log_phase_green
                    else                           -> R.string.log_phase_unknown
                }))
            }
        }
        if (f.denmCause != null) {
            val sub = f.denmCause.sublabel(deutsch(ctx))
            val causeStr = "${f.denmCause.causeCode} – ${f.denmCause.label(deutsch(ctx))}" +
                (if (sub.isNotEmpty()) "  $sub" else "") +
                " / ${f.denmCause.subCauseCode}"
            row(ctx.getString(R.string.detail_label_cause), causeStr)
        }

        return sb.toString().trimEnd()
    }

    /** 8 Bytes je Zeile, damit sie auf ein Handy im Hochformat passt */
    private fun hexDump(data: ByteArray): String = data.toList().chunked(8).withIndex().joinToString("\n") { (zeile, bytes) ->
        val hex  = bytes.joinToString(" ") { "%02x".format(it.toInt() and 0xFF) }
        val text = bytes.joinToString("") { val c = it.toInt() and 0xFF; if (c in 0x20..0x7E) c.toChar().toString() else "." }
        "%04x  %-23s  %s".format(zeile * 8, hex, text)
    }

    private fun compassPoint(deg: Double): String {
        val idx = (((deg % 360 + 360) % 360 + 22.5) / 45).toInt() % 8
        return arrayOf("N", "NE", "E", "SE", "S", "SW", "W", "NW")[idx]
    }
}
