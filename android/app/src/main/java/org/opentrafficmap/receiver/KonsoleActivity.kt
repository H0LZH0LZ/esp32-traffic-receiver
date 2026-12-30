package org.opentrafficmap.receiver

import android.os.Bundle
import android.text.SpannableStringBuilder
import android.text.Spanned
import android.text.style.ForegroundColorSpan
import android.text.style.StyleSpan
import android.view.MenuItem
import android.view.View
import android.view.inputmethod.EditorInfo
import android.widget.LinearLayout
import android.widget.ScrollView
import android.widget.TextView
import androidx.appcompat.app.AppCompatActivity
import androidx.core.content.ContextCompat
import com.google.android.material.chip.Chip
import com.google.android.material.dialog.MaterialAlertDialogBuilder
import org.opentrafficmap.receiver.databinding.ActivityKonsoleBinding

/** Textbefehle an das angeschlossene Board, mit Vorschlägen und einer Übersicht zum Nachlesen. */
class KonsoleActivity : AppCompatActivity() {

    private lateinit var binding: ActivityKonsoleBinding
    private val deutsch get() = resources.configuration.locales[0].language == "de"
    private val entwickler get() = Prefs.developerMode(this)

    override fun onCreate(savedInstanceState: Bundle?) {
        super.onCreate(savedInstanceState)
        binding = ActivityKonsoleBinding.inflate(layoutInflater)
        setContentView(binding.root)
        binding.toolbar.setNavigationOnClickListener { finish() }
        binding.toolbar.inflateMenu(R.menu.konsole)
        binding.toolbar.setOnMenuItemClickListener(::menuGewaehlt)

        binding.btnSenden.setOnClickListener { eingabe() }
        binding.edBefehl.setOnEditorActionListener { _, aktion, _ ->
            (aktion == EditorInfo.IME_ACTION_SEND).also { if (it) eingabe() }
        }
        binding.edBefehl.addTextChangedListener(object : android.text.TextWatcher {
            override fun afterTextChanged(s: android.text.Editable?) = vorschlaege()
            override fun beforeTextChanged(s: CharSequence?, a: Int, b: Int, c: Int) {}
            override fun onTextChanged(s: CharSequence?, a: Int, b: Int, c: Int) {}
        })
        vorschlaege()
    }

    override fun onStart() {
        super.onStart()
        Konsole.beobachter = ::zeigen
        zeigen()
        vorschlaege()   // falls der Entwicklermodus inzwischen umgestellt wurde
    }

    override fun onStop() {
        super.onStop()
        Konsole.beobachter = null
    }

    private fun menuGewaehlt(item: MenuItem): Boolean = when (item.itemId) {
        R.id.action_leeren -> { Konsole.leeren(); true }
        else -> false
    }

    // ── Vorschläge als Chips ─────────────────────────────────────────────────

    private fun vorschlaege() {
        val gruppe = binding.chips
        gruppe.removeAllViews()
        // Erster Chip öffnet immer die Übersicht, danach die passenden Befehle
        chip(getString(R.string.console_reference_title)) { referenz() }
        for (b in Befehle.vorschlaege(binding.edBefehl.text?.toString() ?: "", deutsch, entwickler))
            chip(b.vorlage(deutsch).trim()) { einsetzen(b) }
    }

    private fun chip(text: String, beiKlick: () -> Unit) {
        val c = layoutInflater.inflate(R.layout.chip_befehl, binding.chips, false) as Chip
        c.text = text
        c.setOnClickListener { beiKlick() }
        binding.chips.addView(c)
    }

    private fun einsetzen(b: Befehle.Befehl) {
        val v = b.vorlage(deutsch)
        binding.edBefehl.setText(v)
        binding.edBefehl.setSelection(v.length)
        binding.edBefehl.requestFocus()
    }

    // ── Übersicht zum Nachlesen ──────────────────────────────────────────────

    private fun referenz() {
        val rand = (16 * resources.displayMetrics.density).toInt()
        val liste = LinearLayout(this).apply {
            orientation = LinearLayout.VERTICAL
            setPadding(rand, rand / 2, rand, rand / 2)
        }
        var dialog: androidx.appcompat.app.AlertDialog? = null
        fun gruppe(titel: Int, sender: Boolean) {
            liste.addView(TextView(this).apply {
                setText(titel)
                setTypeface(typeface, android.graphics.Typeface.BOLD)
                setPadding(0, rand / 2, 0, rand / 4)
            })
            for (b in Befehle.alle.filter { it.sender == sender }) {
                val sb = SpannableStringBuilder()
                val cmd = b.vorlage(deutsch).trim()
                sb.append(cmd).setSpan(StyleSpan(android.graphics.Typeface.BOLD), 0, cmd.length, Spanned.SPAN_EXCLUSIVE_EXCLUSIVE)
                val von = sb.length
                sb.append("\n").append(b.hilfe(deutsch))
                sb.setSpan(ForegroundColorSpan(ContextCompat.getColor(this, R.color.text_dim)), von, sb.length, Spanned.SPAN_EXCLUSIVE_EXCLUSIVE)
                liste.addView(TextView(this).apply {
                    text = sb
                    setPadding(0, rand / 3, 0, rand / 3)
                    isClickable = true
                    setOnClickListener { einsetzen(b); dialog?.dismiss() }
                })
            }
        }
        gruppe(R.string.console_group_receiver, false)
        if (entwickler) gruppe(R.string.console_group_sender, true)
        dialog = MaterialAlertDialogBuilder(this)
            .setTitle(R.string.console_reference_title)
            .setView(ScrollView(this).apply { addView(liste) })
            .setPositiveButton(R.string.console_close, null)
            .show()
    }

    // ── Senden und Anzeigen ──────────────────────────────────────────────────

    private fun eingabe() {
        val befehl = binding.edBefehl.text.toString().trim()
        if (befehl.isEmpty()) return
        senden(befehl)
        binding.edBefehl.setText("")
    }

    private fun senden(befehl: String) {
        // Unverändert senden, damit das Terminal mit jedem Board dieses Projekts spricht
        Konsole.dazu(listOf("> $befehl"))
        if (Konsole.senden?.invoke(befehl) != true)
            Konsole.dazu(listOf(getString(R.string.console_not_connected)))
    }

    private fun zeigen() {
        binding.ausgabe.text = Konsole.text().ifEmpty { getString(R.string.console_empty) }
        binding.rollen.post { binding.rollen.scrollTo(0, binding.ausgabe.height) }
    }
}
