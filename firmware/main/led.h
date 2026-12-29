#pragma once

#include <stdbool.h>

void led_update(void);
void led_init(void);

/* Einfarbige Status-LED, Muster in led_muster.h. Die Aufrufe sind aus jeder
 * Aufgabe erlaubt. Bluetooth- und USB-Versand zeigt diese LED nicht an. */
void led_pulse_sniffer_rx(void);
void led_pulse_ble_tx(void);
void led_pulse_usb_tx(void);

void led_status_ble_connected(bool connected);
void led_status_sniffer_running(bool running);
