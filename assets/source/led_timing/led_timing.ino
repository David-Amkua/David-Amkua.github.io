/* Arduino LED timing sequence — reconstructed from our learning exercises.
   KEYESTUDIO Uno-compatible R3; external LED on D8 in series with 220 ohm resistor.
   Pattern: one slow flash, three fast flashes, 2s on, 3s off.
*/
void setup() {
  pinMode(8, OUTPUT);
}

void loop() {
  digitalWrite(8, HIGH);
  delay(1000);
  digitalWrite(8, LOW);
  delay(1000);

  for (int i = 0; i < 3; i++) {
    digitalWrite(8, HIGH);
    delay(200);
    digitalWrite(8, LOW);
    delay(200);
  }

  digitalWrite(8, HIGH);
  delay(2000);
  digitalWrite(8, LOW);
  delay(3000);
}
