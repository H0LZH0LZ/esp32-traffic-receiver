package org.opentrafficmap.receiver

import android.os.Bundle
import android.view.inputmethod.EditorInfo
import androidx.appcompat.app.AppCompatActivity
import org.opentrafficmap.receiver.databinding.ActivityKonsoleBinding

/** Textbefehle an das Board, dieselben wie am PC mit einem seriellen Monitor. */
class KonsoleActivity : AppCompatActivity() {

    private lateinit var binding: ActivityKonsoleBinding
    private val deutsch get() = resources.configuration.locales[0].language == "de"

    override fun onCreate(savedInstanceState: Bundle?) {
        super.onCreate(savedInstanceState)
        binding = ActivityKonsoleBinding.inflate(layoutInflater)
        setContentView(binding.root)
        binding.toolbar.setNavigationOnClickListener { finish() }
        for ((knopf, de, en) in listOf(
            Triple(binding.btnHilfe, "hilfe", "help"),
            Triple(binding.btnStatus, "status", "status"),
            Triple(binding.btnKanal, "kanal", "channel"))) {
            val befehl = if (deutsch) de else en
            knopf.text = befehl
            knopf.setOnClickListener { senden(befehl) }
        }
        binding.btnLeeren.setOnClickListener { Konsole.leeren() }
        binding.btnSenden.setOnClickListener { eingabe() }
        binding.edBefehl.setOnEditorActionListener { _, aktion, _ ->
            (aktion == EditorInfo.IME_ACTION_SEND).also { if (it) eingabe() }
        }
    }

    override fun onStart() {
        super.onStart()
        Konsole.beobachter = ::zeigen
        zeigen()
    }

    override fun onStop() {
        super.onStop()
        Konsole.beobachter = null
    }

    private fun eingabe() {
        val befehl = binding.edBefehl.text.toString().trim()
        if (befehl.isEmpty()) return
        senden(befehl)
        binding.edBefehl.setText("")
    }

    private fun senden(befehl: String) {
        Konsole.dazu(listOf("> $befehl"))
        // Das Wort davor wählt die Sprache der Antwort
        if (Konsole.senden?.invoke((if (deutsch) "de " else "en ") + befehl) != true)
            Konsole.dazu(listOf(getString(R.string.console_not_connected)))
    }

    private fun zeigen() {
        binding.ausgabe.text = Konsole.text().ifEmpty { getString(R.string.console_empty) }
        binding.rollen.post { binding.rollen.scrollTo(0, binding.ausgabe.height) }
    }
}
