/* Potentiometer dimming — reconstructed tutorial sketch.
   10k potentiometer: outside ends to 5V and GND; center (wiper) to A0.
   LED: D9 (~PWM) -> 220 ohm resistor -> LED -> GND.
*/
void setup() {
  pinMode(9, OUTPUT);
}

void loop() {
  int sensorValue = analogRead(A0);   // 0 to 1023 on Uno R3
  int brightness = sensorValue / 4;   // map approximately to 0..255
  analogWrite(9, brightness);         // PWM, not steady DC voltage
  delay(10);
}
