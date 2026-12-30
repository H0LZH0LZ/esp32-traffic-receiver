#pragma once

/* Wann Bluetooth für USB pausiert. Ohne ESP-IDF, damit es am PC prüfbar ist. */

#include <stdbool.h>
#include <stdint.h>

#define USB_VORRANG_PRUEFEN_MS 500u
#define USB_VORRANG_GEDULD 4u       /* so viele Fehlversuche in Folge, also etwa 2 s, bis Bluetooth zurückkommt */

typedef struct {
    bool aktiv;
    uint8_t fehlversuche;
} usb_vorrang_t;

/* usb_liest: Die Gegenstelle hat die Testdaten abgeholt, dort liest also ein Programm mit. */
static inline bool usb_vorrang(usb_vorrang_t *v, bool usb_liest)
{
    if (usb_liest) {
        v->aktiv = true;
        v->fehlversuche = 0;
    } else if (v->aktiv && ++v->fehlversuche >= USB_VORRANG_GEDULD) {
        v->aktiv = false;
        v->fehlversuche = 0;
    }
    return v->aktiv;
}
