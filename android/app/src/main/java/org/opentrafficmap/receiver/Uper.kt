package org.opentrafficmap.receiver

/**
 * Liest bitgenau gepackte ITS-Nachrichten (ASN.1 UPER). Unbekannte Erweiterungen und
 * regionale Zusätze tragen ihre Länge bei sich und werden übersprungen.
 */
class Uper(private val b: ByteArray, startByte: Int) {

    class NichtLesbar : Exception()

    private var pos = startByte * 8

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

    /** Vorzeichenlose Zahl mit 32 Bit */
    fun lang(n: Int): Long = bits(n).toLong() and 0xFFFFFFFFL

    /** Zahl mit Vorzeichen, deren Bereich bei -2^(n-1) beginnt */
    fun versatz(n: Int) = bits(n) - (1 shl (n - 1))

    /** Liste, deren Länge mit [n] Bit angegeben ist und bei [ab] beginnt */
    fun <T> liste(n: Int, ab: Int = 1, lesen: (Uper) -> T): List<T> { val k = bits(n) + ab; return List(k) { lesen(this) } }

    /** Erweiterbare Aufzählung oder Auswahl. null: ein Wert, den diese App nicht kennt */
    fun auswahl(n: Int): Int? = if (ja()) { kleineZahl(); null } else bits(n)

    /** Erweiterbare SEQUENCE mit [n] freiwilligen Feldern */
    fun <T> folge(n: Int, lesen: (List<Boolean>) -> T): T {
        val erweitert = ja()
        val da = List(n) { ja() }
        val wert = lesen(da)
        if (erweitert) {
            val vorhanden = List(kleineZahl() + 1) { ja() }
            vorhanden.forEach { if (it) offen() }
        }
        return wert
    }

    private fun kleineZahl(): Int { if (ja()) throw NichtLesbar(); return bits(6) }

    /** Feld mit eigener Längenangabe überspringen */
    fun offen() {
        val n = if (!ja()) bits(7) else if (!ja()) bits(14) else throw NichtLesbar()
        if ((pos + n * 8L) > b.size * 8L) throw NichtLesbar()
        pos += n * 8
    }

    fun regionalEins() { bits(8); offen() }
    fun regional(da: Boolean) { if (da) liste(2) { regionalEins() } }

    /** DescriptiveName: 1 bis 63 Zeichen zu je 7 Bit */
    fun name(): String = liste(6) { bits(7).toChar() }.joinToString("")

    /** IntersectionReferenceID als eine Zahl: Region und Nummer */
    fun kreuzungsId(): Long { val region = if (ja()) lang(16) else 0L; return (region shl 16) or lang(16) }
}
