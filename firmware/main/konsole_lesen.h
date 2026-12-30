#pragma once

/* Zerlegt eine Befehlszeile der Konsole. Ohne ESP-IDF, damit es am PC prüfbar ist. */

#include <ctype.h>
#include <stdbool.h>
#include <stdint.h>
#include <string.h>

typedef enum {
    BEFEHL_UNBEKANNT, BEFEHL_HILFE, BEFEHL_STATUS, BEFEHL_KANAL, BEFEHL_ANALLE,
    BEFEHL_LED, BEFEHL_ZYKLUS, BEFEHL_NEUSTART,
    BEFEHL_SENDER,   /* ein Befehl des Testsenders, den dieses Board nicht ausführt */
} befehl_art_t;

typedef struct {
    befehl_art_t art;
    const char *wort;       /* das getippte Befehlswort, zeigt in zeile */
    bool englisch;
    bool gueltig;           /* Angaben passen zum Befehl */
    bool aendert;           /* mit Angaben: Einstellung setzen, ohne: anzeigen */
    uint32_t wert[4];
} befehl_t;

static inline bool befehl_zahl(const char *t, uint32_t *z)
{
    uint32_t n = 0;
    if (!*t || strlen(t) > 6) return false;
    for (; *t; t++) {
        if (!isdigit((unsigned char)*t)) return false;
        n = n * 10 + (uint32_t)(*t - '0');
    }
    *z = n;
    return true;
}

static inline bool befehl_schalter(const char *t, uint32_t *z)
{
    bool an = !strcmp(t, "on") || !strcmp(t, "an") || !strcmp(t, "1");
    *z = an;
    return an || !strcmp(t, "off") || !strcmp(t, "aus") || !strcmp(t, "0");
}

/* Verändert zeile. Vor dem Befehl darf „de“ oder „en“ stehen, das wählt die Sprache der Antwort. */
static inline befehl_t befehl_lesen(char *zeile)
{
    /* sprache: 0 = deutsch, 1 = englisch, -1 = gleich in beiden */
    static const struct { const char *name; befehl_art_t art; int sprache; } namen[] = {
        { "help", BEFEHL_HILFE, 1 },      { "hilfe", BEFEHL_HILFE, 0 },  { "?", BEFEHL_HILFE, -1 },
        { "status", BEFEHL_STATUS, -1 },
        { "channel", BEFEHL_KANAL, 1 },   { "kanal", BEFEHL_KANAL, 0 },
        { "broadcast", BEFEHL_ANALLE, 1 },{ "analle", BEFEHL_ANALLE, 0 },
        { "led", BEFEHL_LED, -1 },
        { "cycle", BEFEHL_ZYKLUS, 1 },    { "zyklus", BEFEHL_ZYKLUS, 0 },
        { "reboot", BEFEHL_NEUSTART, 1 }, { "neustart", BEFEHL_NEUSTART, 0 },
        /* Befehle des Testsenders – nur, um sie zu erkennen und freundlich abzulehnen */
        { "senden", BEFEHL_SENDER, 0 },    { "send", BEFEHL_SENDER, 1 },
        { "nachricht", BEFEHL_SENDER, 0 }, { "message", BEFEHL_SENDER, 1 },
        { "liste", BEFEHL_SENDER, 0 },     { "list", BEFEHL_SENDER, 1 },
        { "stopp", BEFEHL_SENDER, 0 },     { "stop", BEFEHL_SENDER, 1 },
    };
    befehl_t b = { .art = BEFEHL_UNBEKANNT };
    char *teil[6] = { 0 };
    int n = 0;
    char *p = zeile;
    while (*p) {
        while (*p && isspace((unsigned char)*p)) *p++ = '\0';
        if (!*p) break;
        if (n == 6) return b;
        teil[n++] = p;
        for (; *p && !isspace((unsigned char)*p); p++) *p = (char)tolower((unsigned char)*p);
    }
    int i = 0;
    bool explizit = false;
    if (n && (!strcmp(teil[0], "de") || !strcmp(teil[0], "en"))) { b.englisch = teil[i++][0] == 'e'; explizit = true; }
    if (i == n) return b;
    for (unsigned k = 0; k < sizeof(namen) / sizeof(*namen); k++)
        if (!strcmp(teil[i], namen[k].name)) {
            b.art = namen[k].art;
            b.wort = teil[i];
            /* Antwort in der Sprache des Befehlsworts, außer de/en steht ausdrücklich davor */
            if (!explizit && namen[k].sprache >= 0) b.englisch = namen[k].sprache;
        }
    char **a = &teil[i + 1];
    int zahl = n - i - 1;
    b.aendert = zahl > 0;
    b.gueltig = zahl == 0;
    if (zahl == 0) return b;

    switch (b.art) {
    case BEFEHL_KANAL:
        /* Mittenfrequenzen der fünf ITS-G5-Kanäle */
        b.gueltig = zahl == 1 && befehl_zahl(a[0], &b.wert[0]) &&
                    b.wert[0] >= 5860 && b.wert[0] <= 5900 && b.wert[0] % 10 == 0;
        break;
    case BEFEHL_ANALLE:
    case BEFEHL_LED:
        b.gueltig = zahl == 1 && befehl_schalter(a[0], &b.wert[0]);
        break;
    case BEFEHL_ZYKLUS:
        b.gueltig = zahl == 4;
        for (int k = 0; b.gueltig && k < 4; k++)
            b.gueltig = befehl_zahl(a[k], &b.wert[k]) && b.wert[k] >= 100 && b.wert[k] <= 60000;
        break;
    case BEFEHL_SENDER:
        b.gueltig = true;   /* die Argumente prüft der Sender, nicht der Empfänger */
        break;
    default:
        break;
    }
    return b;
}
