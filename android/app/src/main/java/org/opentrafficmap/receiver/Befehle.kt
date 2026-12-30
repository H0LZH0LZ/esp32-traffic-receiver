package org.opentrafficmap.receiver

/**
 * Alle Befehle, die man in der Konsole an ein Board dieses Projekts schicken kann:
 * die des Empfängers und die des separaten Senders. Rein für die Vorschläge und
 * die Übersicht in der App gedacht – ausgeführt werden sie auf dem Board.
 */
object Befehle {

    /** wortDe/wortEn: das Befehlswort je Sprache. arg*: ein Beispielargument zum Weitertippen. */
    data class Befehl(
        val wortDe: String, val wortEn: String,
        val argDe: String, val argEn: String,
        val hilfeDe: String, val hilfeEn: String,
        val sender: Boolean = false,
    ) {
        fun wort(de: Boolean) = if (de) wortDe else wortEn
        fun vorlage(de: Boolean) = wort(de) + (if (de) argDe else argEn)
        fun hilfe(de: Boolean) = if (de) hilfeDe else hilfeEn
    }

    val alle = listOf(
        // Empfänger
        Befehl("hilfe", "help", "", "", "Alle Befehle des Boards zeigen", "List the board's commands"),
        Befehl("status", "status", "", "", "Version, Chip, Kanal, Empfang, Zahl der Nachrichten", "Version, chip, channel, reception, number of messages"),
        Befehl("kanal", "channel", " 5900", " 5900", "Frequenz: 5860, 5870, 5880, 5890 oder 5900 MHz", "Frequency: 5860, 5870, 5880, 5890 or 5900 MHz"),
        Befehl("analle", "broadcast", " an", " on", "Nur Nachrichten an alle durchlassen (an/aus)", "Only pass messages to everyone (on/off)"),
        Befehl("led", "led", " aus", " off", "Status-LED schalten (an/aus)", "Switch the status LED (on/off)"),
        Befehl("zyklus", "cycle", " 1000 1000 500 400", " 1000 1000 500 400", "Wechsel zwischen Empfang und Bluetooth in ms", "Reception/Bluetooth cycle in ms"),
        Befehl("neustart", "reboot", "", "", "Board neu starten", "Restart the board"),
        // Sender (separates Projekt, funkt auf 5,9 GHz)
        Befehl("liste", "list", "", "", "Ursachen mit Nummer und Name auflisten", "List the causes with number and name", sender = true),
        Befehl("nachricht", "message", " alle", " all", "Warnung senden: Nummer, „alle“ oder „liste“", "Send a warning: number, “all” or “list”", sender = true),
        Befehl("senden", "send", "", "", "Neutrale Testrahmen senden, ohne Verkehrsinhalt", "Send neutral test frames without traffic content", sender = true),
        Befehl("stopp", "stop", "", "", "Laufenden Sendelauf beenden", "Stop a running transmission", sender = true),
    )

    /** Passende Befehle zur Eingabe. Steht schon ein Leerzeichen (also bei den Argumenten), keine.
     *  Sender-Befehle nur, wenn der Entwicklermodus an ist. */
    fun vorschlaege(eingabe: String, de: Boolean, entwickler: Boolean): List<Befehl> {
        val s = eingabe.trimStart()
        if (s.contains(' ')) return emptyList()
        val wort = s.lowercase()
        return alle.filter {
            (entwickler || !it.sender) &&
                (wort.isEmpty() || it.wortDe.startsWith(wort) || it.wortEn.startsWith(wort))
        }
    }
}
