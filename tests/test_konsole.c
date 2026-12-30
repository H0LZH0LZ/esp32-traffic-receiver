#include <stdio.h>
#include "../firmware/main/konsole_lesen.h"

static int fehler;
#define PRUEFE(x) do { if (!(x)) { printf("FEHLER Zeile %d: %s\n", __LINE__, #x); fehler++; } } while (0)

static befehl_t lies(const char *t)
{
    char z[128];
    snprintf(z, sizeof(z), "%s", t);
    return befehl_lesen(z);
}

int main(void)
{
    befehl_t b;
    b = lies("status");            PRUEFE(b.art == BEFEHL_STATUS && b.gueltig && !b.aendert && !b.englisch);
    b = lies("  EN  Status \r");   PRUEFE(b.art == BEFEHL_STATUS && b.gueltig && b.englisch);
    b = lies("de hilfe");          PRUEFE(b.art == BEFEHL_HILFE && !b.englisch);
    b = lies("?");                 PRUEFE(b.art == BEFEHL_HILFE);
    b = lies("kanal");             PRUEFE(b.art == BEFEHL_KANAL && b.gueltig && !b.aendert);
    b = lies("Kanal 5880");        PRUEFE(b.gueltig && b.aendert && b.wert[0] == 5880);
    const char *falsch[] = { "kanal 5905", "kanal 5850", "kanal 5910", "kanal 2412", "kanal abc", "kanal -5900", "kanal 5900 5890",
                             "kanal 59000000000", "led", "led vielleicht", "led an aus", "zyklus 1 2 3 4", "zyklus 1000 1000 500",
                             "zyklus 1000 1000 500 400 300", "zyklus 1000 1000 500 60001", "status jetzt", "neustart 5" };
    for (unsigned i = 0; i < sizeof(falsch) / sizeof(*falsch); i++) {
        b = lies(falsch[i]);
        if (!strcmp(falsch[i], "led")) PRUEFE(b.gueltig && !b.aendert);
        else if (b.gueltig) { printf("FEHLER: „%s“ gilt als gültig\n", falsch[i]); fehler++; }
    }
    b = lies("help");              PRUEFE(b.art == BEFEHL_HILFE && b.englisch);
    b = lies("hilfe");             PRUEFE(b.art == BEFEHL_HILFE && !b.englisch);
    b = lies("channel");           PRUEFE(b.art == BEFEHL_KANAL && b.englisch && !b.aendert);
    b = lies("status");            PRUEFE(b.art == BEFEHL_STATUS && !b.englisch);
    b = lies("de channel");        PRUEFE(b.art == BEFEHL_KANAL && !b.englisch);
    b = lies("en kanal 5880");     PRUEFE(b.aendert && b.englisch && b.wert[0] == 5880);
        b = lies("led aus");           PRUEFE(b.art == BEFEHL_LED && b.gueltig && b.aendert && b.wert[0] == 0);
    b = lies("en broadcast ON");   PRUEFE(b.art == BEFEHL_ANALLE && b.gueltig && b.wert[0] == 1);
    b = lies("cycle 1000 900 500 400"); PRUEFE(b.art == BEFEHL_ZYKLUS && b.gueltig && b.wert[1] == 900 && b.wert[3] == 400);
    b = lies("reboot");            PRUEFE(b.art == BEFEHL_NEUSTART && b.gueltig);
    b = lies("nachricht alle");    PRUEFE(b.art == BEFEHL_SENDER && b.gueltig && !b.englisch && !strcmp(b.wort, "nachricht"));
    b = lies("send 30 2000");      PRUEFE(b.art == BEFEHL_SENDER && b.gueltig && b.englisch && !strcmp(b.wort, "send"));
    b = lies("stopp");             PRUEFE(b.art == BEFEHL_SENDER && b.gueltig && !b.englisch);
    b = lies("list");              PRUEFE(b.art == BEFEHL_SENDER && b.englisch);
    b = lies("");                  PRUEFE(b.art == BEFEHL_UNBEKANNT);
    b = lies("de");                PRUEFE(b.art == BEFEHL_UNBEKANNT);
    b = lies("senden");            PRUEFE(b.art == BEFEHL_SENDER);
    b = lies("foobar");            PRUEFE(b.art == BEFEHL_UNBEKANNT);
    b = lies("a b c d e f g h i"); PRUEFE(b.art == BEFEHL_UNBEKANNT);

    puts(fehler ? "Konsole: fehlgeschlagen" : "Konsole: ok");
    return fehler != 0;
}
