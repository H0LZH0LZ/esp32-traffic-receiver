#pragma once

#include <stdint.h>
#include "esp_err.h"

/* Nur der Teil der ESP-IDF-Komponente „pcap“, den der Empfänger braucht. */
typedef enum {
    PCAP_LINK_TYPE_ETHERNET = 1,
    PCAP_LINK_TYPE_802_11 = 105,
} pcap_link_type_t;
