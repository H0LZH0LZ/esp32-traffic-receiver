/* Der Mitschnitt über JTAG ist ein Werkzeug für ESP-IDF und fehlt im Arduino-Sketch.
 * Die Aufzeichnung in der App ist davon unabhängig. */
#include "cmd_pcap.h"

esp_err_t packet_capture(void *payload, uint32_t length, uint32_t seconds, uint32_t microseconds)
{
    (void)payload; (void)length; (void)seconds; (void)microseconds;
    return ESP_ERR_NOT_SUPPORTED;
}

esp_err_t sniff_packet_start(pcap_link_type_t link_type)
{
    (void)link_type;
    return ESP_ERR_NOT_SUPPORTED;
}

esp_err_t sniff_packet_stop(void) { return ESP_OK; }

void register_pcap_cmd(void) {}
