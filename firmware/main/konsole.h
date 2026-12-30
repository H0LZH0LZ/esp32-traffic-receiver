#pragma once

#include <stdbool.h>
#include <stddef.h>

/** Führt eine Befehlszeile aus und schreibt die Antwort nach antwort (immer mit \0).
 *  darf_aendern: false für Bluetooth, dort kann sich jeder in der Nähe verbinden.
 *  Rückgabe: true, wenn das Board danach neu starten soll. */
bool konsole_ausfuehren(char *zeile, bool darf_aendern, char *antwort, size_t groesse);

#define KONSOLE_ANTWORT_MAX 900
