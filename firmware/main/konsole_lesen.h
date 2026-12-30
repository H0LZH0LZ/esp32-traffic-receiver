#pragma once

/* Zerlegt eine Befehlszeile der Konsole. Ohne ESP-IDF, damit es am PC prüfbar ist. */

#include <ctype.h>
#include <stdbool.h>
#include <stdint.h>
#include <string.h>

typedef enum {
    BEFEHL_UNBEKANNT, BEFEHL_HILFE, BEFEHL_STATUS, BEFEHL_KANAL, BEFEHL_ANALLE,
    BEFEHL_LED, BEFEHL_ZYKLUS, BEFEHL_NEUSTART,
} befehl_art_t;

typedef struct {
    befehl_art_t art;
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
    static const struct { const char *name; befehl_art_t art; } namen[] = {
        { "help", BEFEHL_HILFE },         { "hilfe", BEFEHL_HILFE },     { "?", BEFEHL_HILFE },
        { "status", BEFEHL_STATUS },
        { "channel", BEFEHL_KANAL },      { "kanal", BEFEHL_KANAL },
        { "broadcast", BEFEHL_ANALLE },   { "analle", BEFEHL_ANALLE },
        { "led", BEFEHL_LED },
        { "cycle", BEFEHL_ZYKLUS },       { "zyklus", BEFEHL_ZYKLUS },
        { "reboot", BEFEHL_NEUSTART },    { "neustart", BEFEHL_NEUSTART },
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
    if (n && (!strcmp(teil[0], "de") || !strcmp(teil[0], "en"))) b.englisch = teil[i++][0] == 'e';
    if (i == n) return b;
    for (unsigned k = 0; k < sizeof(namen) / sizeof(*namen); k++)
        if (!strcmp(teil[i], namen[k].name)) b.art = namen[k].art;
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
    default:
        break;
    }
    return b;
}
