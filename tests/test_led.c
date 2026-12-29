#include <stdio.h>
#include "../firmware/main/led_muster.h"

static int fehler;
#define PRUEFE(x) do { if (!(x)) { printf("FEHLER Zeile %d: %s\n", __LINE__, #x); fehler++; } } while (0)

/* Zählt, wie oft die LED im Zeitraum angeht, im echten Takt der Firmware */
static int blinks(uint32_t von, uint32_t bis, led_zustand_t z)
{
    int n = 0;
    bool vorher = false;
    for (uint32_t t = von; t < bis; t += LED_TAKT_MS) {
        bool an = led_muster(t, z);
        n += an && !vorher;
        vorher = an;
    }
    return n;
}

int main(void)
{
    led_zustand_t wartet = { .empfang_laeuft = true };
    led_zustand_t handy = { .empfang_laeuft = true, .ble_verbunden = true };
    led_zustand_t aus = { 0 };
    led_zustand_t nachricht = { .empfang_laeuft = true, .nachricht = true };

    PRUEFE(blinks(0, LED_START_MS, wartet) == 3);
    /* jede Phasenlage des Takts muss das Lebenszeichen treffen */
    for (uint32_t p = 0; p < LED_TAKT_MS; p++) {
        uint32_t von = LED_START_MS + 1000 + p;
        PRUEFE(blinks(von, von + LED_PERIODE_MS, wartet) == 1);
        PRUEFE(blinks(von, von + LED_PERIODE_MS, handy) == 2);
        PRUEFE(blinks(von, von + 3000, aus) >= 3);
    }
    for (uint32_t t = LED_START_MS; t < 10000; t++)
        PRUEFE(led_muster(t, nachricht));

    puts(fehler ? "LED: fehlgeschlagen" : "LED: ok");
    return fehler != 0;
}
