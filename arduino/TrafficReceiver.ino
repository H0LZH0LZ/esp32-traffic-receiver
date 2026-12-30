// Traffic Receiver für den Seeed XIAO ESP32-C5
// https://github.com/H0LZH0LZ/esp32-traffic-receiver (MIT)
//
// Board: XIAO_ESP32C5, Partition Scheme: Custom, USB CDC On Boot: Disabled
//
// Diesen Sketch baut tools/make_arduino.py aus firmware/main, Änderungen bitte dort.

#if !CONFIG_IDF_TARGET_ESP32C5
#error "Bitte als Board XIAO_ESP32C5 auswählen."
#endif
#if ARDUINO_USB_CDC_ON_BOOT
#error "Bitte USB CDC On Boot auf Disabled stellen: Über USB laufen die Daten für die App."
#endif

extern "C" void traffic_receiver_start(void);

// Sonst gibt der Arduino-Core den Bluetooth-Speicher vor dem Start frei
extern "C" bool btInUse(void) { return true; }

void setup() { traffic_receiver_start(); }

void loop() { vTaskDelete(NULL); }
