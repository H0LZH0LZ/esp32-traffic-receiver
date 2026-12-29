/* Status-LED des XIAO-Boards: eine einfarbige LED, die bei LOW leuchtet.
 * Ersetzt die WS2812-Ansteuerung des Originals, gleiche Schnittstelle (led.h). */

#include "sdkconfig.h"

#include <stdatomic.h>
#include <stdbool.h>
#include <stdint.h>

#include "driver/gpio.h"
#include "esp_err.h"
#include "esp_event.h"
#include "esp_timer.h"

#include "config.h"
#include "events.h"
#include "led.h"
#include "led_muster.h"

#define NACHRICHT_MS 80u

static atomic_bool s_empfang_laeuft;
static atomic_bool s_ble_verbunden;
static atomic_bool s_aus;               /* ledbrightness = 0 */
static atomic_uint s_letzte_nachricht;
static atomic_bool s_nachricht;

static uint32_t jetzt_ms(void)
{
    return (uint32_t)(esp_timer_get_time() / 1000);
}

static void led_schalten(bool an)
{
#if CONFIG_LED_ACTIVE_LOW
    gpio_set_level(CONFIG_LED_PIN, !an);
#else
    gpio_set_level(CONFIG_LED_PIN, an);
#endif
}

static void takt(void *arg)
{
    (void)arg;
    uint32_t ms = jetzt_ms();

    if (atomic_load(&s_nachricht) && ms - atomic_load(&s_letzte_nachricht) >= NACHRICHT_MS)
        atomic_store(&s_nachricht, false);

    led_zustand_t z = {
        .empfang_laeuft = atomic_load(&s_empfang_laeuft),
        .ble_verbunden = atomic_load(&s_ble_verbunden),
        .nachricht = atomic_load(&s_nachricht),
    };
    led_schalten(!atomic_load(&s_aus) && led_muster(ms, z));
}

static void sniffer_event_handler(void *arg, esp_event_base_t base, int32_t id, void *data)
{
    (void)arg; (void)base; (void)data;
    switch (id) {
    case SNIFFER_RECEIVED_PACKET: led_pulse_sniffer_rx(); break;
    case SNIFFER_STARTED: led_status_sniffer_running(true); break;
    case SNIFFER_STOPPED: led_status_sniffer_running(false); break;
    }
}

void led_pulse_sniffer_rx(void)
{
    atomic_store(&s_letzte_nachricht, jetzt_ms());
    atomic_store(&s_nachricht, true);
}

/* Mit nur einer Farbe zählt allein der Empfang, nicht die Weitergabe. */
void led_pulse_ble_tx(void) {}
void led_pulse_usb_tx(void) {}

void led_status_ble_connected(bool connected) { atomic_store(&s_ble_verbunden, connected); }
void led_status_sniffer_running(bool running) { atomic_store(&s_empfang_laeuft, running); }

void led_update(void)
{
    uint8_t helligkeit;
    ESP_ERROR_CHECK(config_get_u8(CONFIG_INDEX_LED_BRIGHTNESS, &helligkeit));
    atomic_store(&s_aus, helligkeit == 0);
}

void led_init(void)
{
    /* Erst den Pegel setzen, dann den Pin als Ausgang schalten */
    led_schalten(false);
    gpio_config_t io = {
        .pin_bit_mask = 1ULL << CONFIG_LED_PIN,
        .mode = GPIO_MODE_OUTPUT,
    };
    ESP_ERROR_CHECK(gpio_config(&io));

    led_update();

    ESP_ERROR_CHECK(esp_event_handler_register(SNIFFER_EVENT_BASE, ESP_EVENT_ANY_ID,
                                               sniffer_event_handler, NULL));

    esp_timer_handle_t timer;
    esp_timer_create_args_t args = { .callback = takt, .name = "led" };
    ESP_ERROR_CHECK(esp_timer_create(&args, &timer));
    ESP_ERROR_CHECK(esp_timer_start_periodic(timer, LED_TAKT_MS * 1000u));
}
