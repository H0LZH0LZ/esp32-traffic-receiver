#pragma once

/* Blinkmuster der einfarbigen LED. Ohne ESP-IDF, damit es am PC prüfbar ist. */

#include <stdbool.h>
#include <stdint.h>

#define LED_TAKT_MS 40u     /* so oft wird das Muster neu berechnet */
#define LED_START_MS 900u   /* dreimal Blinken nach dem Einschalten */
#define LED_PERIODE_MS 3000u

typedef struct {
    bool empfang_laeuft;
    bool ble_verbunden;
    bool nachricht;     /* gerade kam eine Nachricht an */
} led_zustand_t;

/* true = LED leuchtet */
static inline bool led_muster(uint32_t ms, led_zustand_t z)
{
    if (ms < LED_START_MS)
        return ms % 300u < 150u;

    if (z.nachricht)
        return true;

    if (!z.empfang_laeuft)      /* Dauerblinken: kein Empfang */
        return ms % 1000u < 500u;

    /* Lebenszeichen alle 3 s: 1x = wartet, 2x = Handy über Bluetooth verbunden */
    uint32_t t = (ms - LED_START_MS) % LED_PERIODE_MS;
    if (t < 80u)
        return true;
    return z.ble_verbunden && t >= 280u && t < 360u;
}
