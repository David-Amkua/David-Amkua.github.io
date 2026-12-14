/* Push-button input — reconstructed tutorial sketch.
   Button: pin D2 to GND; INPUT_PULLUP enabled in software.
   LED: pin D8 -> 220 ohm resistor -> LED -> GND.
*/
void setup() {
  pinMode(8, OUTPUT);
  pinMode(2, INPUT_PULLUP);
}

void loop() {
  if (digitalRead(2) == LOW) {
    digitalWrite(8, HIGH);
  } else {
    digitalWrite(8, LOW);
  }
}
