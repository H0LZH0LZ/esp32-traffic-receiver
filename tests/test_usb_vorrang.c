#include <stdio.h>
#include "../firmware/main/usb_vorrang.h"

static int fehler;
#define PRUEFE(x) do { if (!(x)) { printf("FEHLER Zeile %d: %s\n", __LINE__, #x); fehler++; } } while (0)

int main(void)
{
    usb_vorrang_t v = {0};

    /* Nur Strom: Bluetooth bleibt an, egal wie lange */
    for (int i = 0; i < 1000; i++) PRUEFE(!usb_vorrang(&v, false));
    /* Sobald jemand mitliest, pausiert Bluetooth sofort */
    PRUEFE(usb_vorrang(&v, true));
    /* Kurze Aussetzer schaden nicht, auch nicht viele nacheinander */
    for (int k = 0; k < 50; k++) {
        for (unsigned i = 1; i < USB_VORRANG_GEDULD; i++) PRUEFE(usb_vorrang(&v, false));
        PRUEFE(usb_vorrang(&v, true));
    }
    /* Abgezogen: nach der Geduld kommt Bluetooth zurück und bleibt */
    for (unsigned i = 1; i < USB_VORRANG_GEDULD; i++) PRUEFE(usb_vorrang(&v, false));
    for (int i = 0; i < 1000; i++) PRUEFE(!usb_vorrang(&v, false));
    PRUEFE(usb_vorrang(&v, true));

    puts(fehler ? "USB-Vorrang: fehlgeschlagen" : "USB-Vorrang: ok");
    return fehler != 0;
}
