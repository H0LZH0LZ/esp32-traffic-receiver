package org.opentrafficmap.receiver

/** Verlauf der Konsole. Lebt neben der Ansicht weiter, damit nichts verloren geht, solange sie zu ist. */
object Konsole {
    private const val MAX = 300
    private val zeilen = ArrayDeque<String>()

    /** Wird nach jeder Änderung auf dem Haupt-Thread aufgerufen */
    var beobachter: (() -> Unit)? = null

    /** Schickt einen Befehl an das verbundene Board, false ohne Verbindung */
    var senden: ((String) -> Boolean)? = null

    fun dazu(neue: List<String>) {
        if (neue.isEmpty()) return
        zeilen.addAll(neue)
        while (zeilen.size > MAX) zeilen.removeFirst()
        beobachter?.invoke()
    }

    fun leeren() { zeilen.clear(); beobachter?.invoke() }
    fun text() = zeilen.joinToString("\n")
}
