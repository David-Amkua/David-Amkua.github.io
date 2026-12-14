/* Educational reference implementation for the documented integrated prototype.
   This program is reconstructed from the Lesson 8 teaching example;
   it has NOT been confirmed as the exact sketch running in the filmed demo.

   REFERENCE WIRING (verify against your real circuit before uploading):
   LED: D8 -> 220-330 ohm resistor -> LED anode; LED cathode -> GND
   Button: D2 -> pushbutton -> GND (internal pull-up enabled)
   Potentiometer: outer terminals 5V and GND; centre/wiper -> A0

   Behaviour: While button is pressed, flash LED at a speed set by the knob.
   When button is released, switch LED off after the current blink finishes.
   Uses delay() so release is NOT detected instantly.
*/
const int ledPin = 8;
const int buttonPin = 2;
const int potPin = A0;

void blinkLED(int duration) {
  digitalWrite(ledPin, HIGH);
  delay(duration);
  digitalWrite(ledPin, LOW);
  delay(duration);
}

int getBlinkTime() {
  int sensorValue = analogRead(potPin);
  return map(sensorValue, 0, 1023, 100, 1000);
}

void setup() {
  pinMode(ledPin, OUTPUT);
  pinMode(buttonPin, INPUT_PULLUP);
  digitalWrite(ledPin, LOW);
}

void loop() {
  if (digitalRead(buttonPin) == LOW) {
    blinkLED(getBlinkTime());
  } else {
    digitalWrite(ledPin, LOW);
  }
}
