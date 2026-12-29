package org.opentrafficmap.receiver

import android.view.View
import android.view.ViewGroup
import android.widget.TextView
import androidx.core.view.ViewCompat
import androidx.core.view.children

/** Macht Überschriften ([R.string]-Text im Stil Section.Header) antippbar: Sie klappen die Karte darunter auf und zu. */
object Abschnitte {
    fun einrichten(liste: ViewGroup) {
        val teile = liste.children.toList()
        teile.zipWithNext { kopf, karte ->
            if (kopf is TextView && karte is ViewGroup) {
                ViewCompat.setAccessibilityHeading(kopf, true)
                kopf.setOnClickListener {
                    val auf = karte.visibility != View.VISIBLE
                    karte.visibility = if (auf) View.VISIBLE else View.GONE
                    kopf.setCompoundDrawablesRelativeWithIntrinsicBounds(
                        0, 0, if (auf) R.drawable.ic_abschnitt_offen else R.drawable.ic_abschnitt_zu, 0)
                }
            }
        }
    }
}
