/* Textbefehle für das Board, über USB (App oder serieller Monitor) und Bluetooth (App).
 * Das Board sendet auf 5,9 GHz nichts, dafür gibt es hier bewusst auch keinen Befehl. */

#include "sdkconfig.h"

#include <stdarg.h>
#include <stdio.h>

#include "esp_app_desc.h"
#include "esp_chip_info.h"
#include "esp_heap_caps.h"
#include "esp_timer.h"

#include "bt_stream.h"
#include "cmd_sniffer.h"
#include "config.h"
#include "konsole.h"
#include "konsole_lesen.h"
#include "led.h"

#ifdef PROJEKT_VERSION
#define VERSION PROJEKT_VERSION
#else
#define VERSION esp_app_get_description()->version
#endif

typedef struct { char *text; size_t groesse, laenge; } schreiber_t;

static void sag(schreiber_t *s, const char *fmt, ...)
{
    if (s->laenge + 1 >= s->groesse) return;
    va_list ap;
    va_start(ap, fmt);
    int n = vsnprintf(s->text + s->laenge, s->groesse - s->laenge, fmt, ap);
    va_end(ap);
    if (n < 0) return;
    s->laenge += (size_t)n;
    if (s->laenge >= s->groesse) s->laenge = s->groesse - 1;
}

#define T(de, en) (b.englisch ? (en) : (de))

static void status(schreiber_t *s, befehl_t b)
{
    esp_chip_info_t chip;
    esp_chip_info(&chip);
    uint32_t sek = (uint32_t)(esp_timer_get_time() / 1000000);
    uint32_t anzahl, vor;
    sniffer_zaehler(&anzahl, &vor);

    sag(s, "Firmware: %s\n", VERSION);
    sag(s, "Chip: ESP32-C5 %s %d.%d\n", T("Revision", "revision"), chip.revision / 100, chip.revision % 100);
    sag(s, T("Läuft seit: %u:%02u:%02u\n", "Uptime: %u:%02u:%02u\n"),
        (unsigned)(sek / 3600), (unsigned)(sek / 60 % 60), (unsigned)(sek % 60));
    sag(s, T("Kanal: %u MHz\n", "Channel: %u MHz\n"), (unsigned)sniffer_kanal());
    sag(s, T("Empfang: %s\n", "Reception: %s\n"),
        !sniffer_laeuft() ? T("aus", "off") :
        bt_stream_durchgehend() ? T("durchgehend, USB liest mit", "continuous, USB is reading")
                                : T("im Wechsel mit Bluetooth", "alternating with Bluetooth"));
    if (anzahl) sag(s, T("Nachrichten: %u, letzte vor %u s\n", "Messages: %u, last %u s ago\n"), (unsigned)anzahl, (unsigned)vor);
    else        sag(s, "%s", T("Nachrichten: noch keine\n", "Messages: none yet\n"));
    sag(s, "Bluetooth: %s\n", bt_stream_verbunden() ? T("verbunden", "connected") : T("nicht verbunden", "not connected"));
    sag(s, T("Speicher frei: %u kB\n", "Free memory: %u kB\n"), (unsigned)(heap_caps_get_free_size(MALLOC_CAP_INTERNAL) / 1024));
}

bool konsole_ausfuehren(char *zeile, bool darf_aendern, char *antwort, size_t groesse)
{
    schreiber_t s = { antwort, groesse, 0 };
    antwort[0] = '\0';
    befehl_t b = befehl_lesen(zeile);

    if (b.art == BEFEHL_SENDER) {
        /* Die App schickt Befehle an jedes Board; dieser gehört dem Testsender */
        sag(&s, T("„%s“ ist ein Befehl für den Testsender. Dieses Board ist der Empfänger und führt ihn nicht aus.\n",
                  "“%s” is a command for the test sender. This board is the receiver and does not run it.\n"),
            b.wort ? b.wort : "?");
        return false;
    }
    if (b.art == BEFEHL_UNBEKANNT) {
        sag(&s, "%s", T("Unbekannter Befehl. „hilfe“ zeigt alle.\n", "Unknown command. “help” lists all of them.\n"));
        return false;
    }
    if (!b.gueltig) {
        sag(&s, "%s", T("Diese Angabe passt nicht, siehe „hilfe“.\n", "This value does not fit, see “help”.\n"));
        return false;
    }
    /* Den Zyklus durfte die App schon immer über Bluetooth ändern */
    if (!darf_aendern && ((b.aendert && b.art != BEFEHL_ZYKLUS) || b.art == BEFEHL_NEUSTART)) {
        sag(&s, "%s", T("Das geht nur über USB.\n", "This only works via USB.\n"));
        return false;
    }

    esp_err_t err = ESP_OK;
    switch (b.art) {
    case BEFEHL_HILFE:
        sag(&s, "%s", T(
            "status              Zustand des Boards\n"
            "kanal               Frequenz zeigen\n"
            "kanal 5900          Frequenz setzen: 5860, 5870, 5880, 5890, 5900\n"
            "analle an|aus       nur Nachrichten an alle durchlassen\n"
            "led an|aus          Status-LED\n"
            "zyklus              Wechsel Empfang/Bluetooth in ms\n"
            "zyklus 1000 1000 500 400\n"
            "neustart            Board neu starten\n",
            "status              state of the board\n"
            "channel             show frequency\n"
            "channel 5900        set frequency: 5860, 5870, 5880, 5890, 5900\n"
            "broadcast on|off    only pass messages addressed to everyone\n"
            "led on|off          status LED\n"
            "cycle               reception/Bluetooth cycle in ms\n"
            "cycle 1000 1000 500 400\n"
            "reboot              restart the board\n"));
        break;
    case BEFEHL_STATUS:
        status(&s, b);
        break;
    case BEFEHL_KANAL:
        if (b.aendert) {
            err = config_set_u32(CONFIG_INDEX_AUTOSTART_CHAN, b.wert[0]);
            if (err == ESP_OK) sniffer_kanal_setzen(b.wert[0]);
        }
        sag(&s, T("Kanal: %u MHz\n", "Channel: %u MHz\n"), (unsigned)sniffer_kanal());
        break;
    case BEFEHL_ANALLE: {
        uint8_t an = (uint8_t)b.wert[0];
        if (b.aendert) {
            err = config_set_u8(CONFIG_INDEX_BROADCAST_ONLY, an);
            if (err == ESP_OK) sniffer_nur_an_alle(an);
        } else {
            err = config_get_u8(CONFIG_INDEX_BROADCAST_ONLY, &an);
        }
        sag(&s, T("Nur Nachrichten an alle: %s\n", "Only messages to everyone: %s\n"), an ? T("an", "on") : T("aus", "off"));
        break;
    }
    case BEFEHL_LED: {
        uint8_t an = (uint8_t)b.wert[0];
        if (b.aendert) {
            err = config_set_u8(CONFIG_INDEX_LED_BRIGHTNESS, an);
            if (err == ESP_OK) led_update();
        } else {
            err = config_get_u8(CONFIG_INDEX_LED_BRIGHTNESS, &an);
        }
        sag(&s, "LED: %s\n", an ? T("an", "on") : T("aus", "off"));
        break;
    }
    case BEFEHL_ZYKLUS: {
        uint16_t z[4];
        if (b.aendert) {
            for (int i = 0; i < 4; i++) z[i] = (uint16_t)b.wert[i];
            bt_stream_zyklus_setzen(z);
        }
        bt_stream_zyklus(z);
        sag(&s, T("Ohne Handy: %u ms Empfang, %u ms Bluetooth\nMit Handy: %u ms Empfang, %u ms Bluetooth\n",
                  "No phone: %u ms reception, %u ms Bluetooth\nWith phone: %u ms reception, %u ms Bluetooth\n"),
            z[0], z[1], z[2], z[3]);
        break;
    }
    case BEFEHL_NEUSTART:
        sag(&s, "%s", T("Startet neu …\n", "Restarting …\n"));
        return true;
    default:
        break;
    }
    if (err != ESP_OK) sag(&s, T("Speichern fehlgeschlagen: %s\n", "Saving failed: %s\n"), esp_err_to_name(err));
    return false;
}
