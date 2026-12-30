package org.opentrafficmap.receiver

/** Ein Satz je Nachrichtentyp für Laien, in der Detailansicht und unter „Begriffe erklärt“. */
object Erklaerung {
    private val TEXTE = linkedMapOf(
        ItsG5Decoder.MsgType.CAM     to (R.string.msgtype_cam     to R.string.erkl_cam),
        ItsG5Decoder.MsgType.DENM    to (R.string.msgtype_denm    to R.string.erkl_denm),
        ItsG5Decoder.MsgType.SPATEM  to (R.string.msgtype_spatem  to R.string.erkl_spatem),
        ItsG5Decoder.MsgType.MAPEM   to (R.string.msgtype_mapem   to R.string.erkl_mapem),
        ItsG5Decoder.MsgType.IVIM    to (R.string.msgtype_ivim    to R.string.erkl_ivim),
        ItsG5Decoder.MsgType.SREM    to (R.string.msgtype_srem    to R.string.erkl_srem),
        ItsG5Decoder.MsgType.SSEM    to (R.string.msgtype_ssem    to R.string.erkl_ssem),
        ItsG5Decoder.MsgType.RTCMEM  to (R.string.msgtype_rtcmem  to R.string.erkl_rtcmem),
        ItsG5Decoder.MsgType.UNKNOWN to (R.string.msgtype_unknown to R.string.erkl_unknown),
    )

    /** Titel und Erklärung aller Typen, in Anzeigereihenfolge */
    val alle: Collection<Pair<Int, Int>> get() = TEXTE.values

    fun zu(typ: ItsG5Decoder.MsgType): Int = TEXTE[typ]?.second ?: R.string.erkl_unknown
}
