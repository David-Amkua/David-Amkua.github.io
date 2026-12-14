/* Portfolio learning records. Original media retained.
   Integrated reference sketch is illustrative; not verified as the exact filming sketch.
   Measurements are never invented. */
window.PORTFOLIO_PROJECTS = [
  {
    "id": "arduino-integrated-input-system",
    "kind": "learning",
    "featured": true,
    "learningNumber": "BUILD",
    "title": "Integrated Arduino Control: Button, Potentiometer & LED",
    "shortTitle": "Integrated Input & LED System",
    "category": "electronics",
    "categories": [
      "electronics",
      "mechatronics"
    ],
    "categoryLabel": "Learning Lab · Final integration build",
    "status": "completed",
    "statusLabel": "Prototype documented",
    "image": "assets/images/learning/integrated-build-5488.webp",
    "imageAlt": "Photograph showing a USB-connected KEYESTUDIO board and breadboard assembly with yellow LED, controls and jumpers",
    "summary": "Brought together digital input, analogue reading, conditional logic and a reusable LED function in one breadboard prototype. Two original photos and a demonstration video document the assembly.",
    "tags": [
      "Arduino C++",
      "Button input",
      "AnalogRead / map",
      "System integration"
    ],
    "tools": [
      "KEYESTUDIO Uno-compatible R3",
      "Breadboard and jumper wires",
      "LED and series resistor",
      "Push-button and potentiometer",
      "Arduino IDE on Linux Mint"
    ],
    "role": "Personally assembled, programmed and filmed a guided integrated learning prototype",
    "timeframe": "December 2026",
    "outputs": "Combined input–process–output prototype; original photographs and footage; reference Arduino sketch",
    "media": {
      "photos": [
        {
          "src": "assets/images/learning/integrated-build-5488.webp",
          "alt": "Second original photograph of the assembled KEYESTUDIO board and breadboard with illuminated board status LEDs",
          "caption": "Second original photograph — alternate angle of the integrated prototype"
        },
        {
          "src": "assets/images/learning/integrated-build-5489.webp",
          "alt": "Original photograph of Arduino board connected by blue USB cable to a breadboard with LED and rotary controls",
          "caption": "Original photograph — board, breadboard, controls and wiring on the work surface"
        }
      ],
      "videos": [
        {
          "src": "assets/videos/learning/arduino-button-potentiometer-demo.mp4",
          "label": "Integrated board and breadboard — original 32-second demo",
          "poster": "assets/images/video-posters/arduino-button-potentiometer-demo.webp"
        }
      ],
      "poster": "assets/images/video-posters/arduino-button-potentiometer-demo.webp"
    },
    "sections": [
      {
        "number": "01",
        "title": "Why I built this",
        "paragraphs": [
          "After practising Arduino C++ through separate lessons on variables, conditions, loops, functions and arrays, I wanted to bring physical inputs and LED output into a single working prototype. This was a guided learning build rather than a new invention."
        ],
        "bullets": [
          "Combine a push-button and potentiometer in the same circuit.",
          "Use Arduino code to read inputs and decide how the LED should behave.",
          "Document the assembly and identify improvements for the next iteration."
        ]
      },
      {
        "number": "02",
        "title": "Hardware and assembly",
        "paragraphs": [
          "I assembled the circuit on a breadboard and connected it to my KEYESTUDIO Uno-compatible board with jumper wires and USB power. The submitted photographs show the real assembly, including the LED and rotary components.",
          "The reference schematic below illustrates the intended wiring from the lesson, not a verified tracing of every jumper in the pictures."
        ],
        "bullets": [
          "D8: external LED through a suitable current-limiting resistor (reference code).",
          "D2: push-button input using the internal pull-up resistor (reference code).",
          "A0: analogue input from a potentiometer (reference code)."
        ]
      },
      {
        "number": "03",
        "title": "Input, processing and output",
        "paragraphs": [
          "The principle is input → processing → output. In the teaching implementation, the button acts as an active-low digital input, and the potentiometer gives a 0–1023 analogue reading. A function maps the analogue input into a 100–1000 ms blink interval.",
          "The if/else condition determines whether the LED blinks. Reusable functions separate the input-to-time calculation from the LED timing sequence."
        ],
        "bullets": [
          "digitalRead(buttonPin) checks whether the button is pressed.",
          "analogRead(potPin) reads the potentiometer position.",
          "map() transforms the reading into a programmed delay.",
          "blinkLED(duration) performs one ON/OFF cycle."
        ]
      },
      {
        "number": "04",
        "title": "What I learned by integrating the lessons",
        "paragraphs": [
          "This stage showed how small programming concepts combine to control real hardware: variables hold pin assignments, functions organise tasks and conditions connect an input to an output.",
          "A previous mistake was writing a pause function that switched the LED on rather than leaving it off. That reinforced the need to describe what every function is supposed to do before implementing it."
        ],
        "bullets": [
          "Software structure and physical wiring must agree.",
          "A program can compile even if the actual wiring or observed behaviour is incorrect.",
          "A small prototype benefits from a test plan and recorded measurements, not just a video."
        ]
      },
      {
        "number": "05",
        "title": "Evidence, limitations and next iteration",
        "paragraphs": [
          "Two original photographs and a video show the powered Arduino and breadboard arrangement. They are the evidence supplied for this build. The exact sketch flashed in the recording has not been archived, and the video alone does not establish quantitative timing or sensor calibration.",
          "The downloadable sketch is a clearly labelled reference implementation based on the Lesson 8 exercise, not a claim that the original demonstration was running those exact file bytes."
        ],
        "bullets": [
          "Verify and log the button released/pressed behaviour with repeatable tests.",
          "Record analogue readings at minimum, midpoint and maximum knob positions.",
          "Replace blocking delay() with millis() so releasing the button can be detected promptly."
        ],
        "callout": "Evidence status: Original hardware photos and footage supplied; no measured voltages, response times or verified circuit trace were provided."
      }
    ],
    "technical": {
      "sketch": "assets/source/integrated_warning/integrated_warning_reference.ino",
      "sketchName": "integrated_warning_reference.ino",
      "sketchText": "/* Educational reference implementation for the documented integrated prototype.\n   This program is reconstructed from the Lesson 8 teaching example;\n   it has NOT been confirmed as the exact sketch running in the filmed demo.\n\n   REFERENCE WIRING (verify against your real circuit before uploading):\n   LED: D8 -> 220-330 ohm resistor -> LED anode; LED cathode -> GND\n   Button: D2 -> pushbutton -> GND (internal pull-up enabled)\n   Potentiometer: outer terminals 5V and GND; centre/wiper -> A0\n\n   Behaviour: While button is pressed, flash LED at a speed set by the knob.\n   When button is released, switch LED off after the current blink finishes.\n   Uses delay() so release is NOT detected instantly.\n*/\nconst int ledPin = 8;\nconst int buttonPin = 2;\nconst int potPin = A0;\n\nvoid blinkLED(int duration) {\n  digitalWrite(ledPin, HIGH);\n  delay(duration);\n  digitalWrite(ledPin, LOW);\n  delay(duration);\n}\n\nint getBlinkTime() {\n  int sensorValue = analogRead(potPin);\n  return map(sensorValue, 0, 1023, 100, 1000);\n}\n\nvoid setup() {\n  pinMode(ledPin, OUTPUT);\n  pinMode(buttonPin, INPUT_PULLUP);\n  digitalWrite(ledPin, LOW);\n}\n\nvoid loop() {\n  if (digitalRead(buttonPin) == LOW) {\n    blinkLED(getBlinkTime());\n  } else {\n    digitalWrite(ledPin, LOW);\n  }\n}\n",
      "schematic": "assets/diagrams/integrated-button-pot-led.svg",
      "schematicAlt": "Illustrative input-output wiring diagram: external LED on D8 with resistor, button on D2 with pull-up to GND, potentiometer wiper on A0",
      "results": [
        [
          "Hardware assembly",
          "Arduino + LED + button + potentiometer connected",
          "Original photographs and video supplied"
        ],
        [
          "Board power",
          "Arduino connected by USB",
          "Board status LEDs illuminated in photos and video"
        ],
        [
          "Button released",
          "Reference sketch: LED OFF",
          "Not independently verified from available evidence"
        ],
        [
          "Button held",
          "Reference sketch: LED blinks",
          "Actual input-to-output sequence not independently verified"
        ],
        [
          "Potentiometer motion",
          "Reference sketch: approximately 100–1000 ms delay",
          "No recorded analogue samples or timed measurements"
        ],
        [
          "Response on release",
          "Reference sketch checks after blocking blink",
          "Not measured"
        ]
      ],
      "limitation": "The sketch and schematic are reference teaching materials. The supplied media documents physical assembly, but exact recorded source, electrical measurements and control-response behaviour have not been independently verified.",
      "worksheet": "assets/test-logs/integrated-warning-measurements.csv"
    }
  },
  {
    "id": "arduino-led-timing",
    "kind": "learning",
    "learningNumber": "01",
    "title": "LED Control, Timing & My First C++ Loops",
    "shortTitle": "LED Patterns & C++ Loops",
    "category": "electronics",
    "categories": [
      "electronics"
    ],
    "categoryLabel": "Learning Lab · Arduino fundamentals",
    "status": "completed",
    "statusLabel": "Completed exercise",
    "image": "assets/images/learning-led.svg",
    "imageAlt": "Conceptual illustration of an LED and three timing pulses; not a photograph of the build",
    "summary": "From my first successful upload to a custom sequence of slow and fast flashes, then a shorter version using a for loop.",
    "tags": [
      "Arduino C++",
      "Digital output",
      "For loops"
    ],
    "tools": [
      "KEYESTUDIO R3 (Uno-compatible)",
      "Arduino IDE on Linux Mint",
      "LED and resistor",
      "Breadboard",
      "Digital multimeter"
    ],
    "role": "Guided learning exercise · personally wired, coded, tested and debugged",
    "timeframe": "November 2026",
    "outputs": "Working LED timing patterns, first Arduino C++ exercises, debugging notes",
    "media": {
      "photos": [
        {
          "src": "assets/images/learning/1000091219.webp",
          "alt": "Original photograph of Arduino LED timing experiment",
          "caption": "Featured build photograph — actual setup"
        },
        {
          "src": "assets/images/learning/1000091167.webp",
          "alt": "Original photograph of Arduino LED timing experiment",
          "caption": "Breadboard and wiring — alternate view"
        },
        {
          "src": "assets/images/learning/1000091169.webp",
          "alt": "Original photograph of Arduino LED timing experiment",
          "caption": "Circuit assembly — additional angle"
        },
        {
          "src": "assets/images/learning/1000091168.webp",
          "alt": "Original photograph of Arduino LED timing experiment",
          "caption": "Project test arrangement — actual workbench"
        },
        {
          "src": "assets/images/learning/1000091164.webp",
          "alt": "Original photograph of Arduino LED timing experiment",
          "caption": "Circuit documentation — additional view"
        }
      ],
      "videos": [
        {
          "src": "assets/videos/learning/1000091170.mp4",
          "label": "LED timing — full circuit view",
          "poster": "assets/images/video-posters/1000091170.webp"
        },
        {
          "src": "assets/videos/learning/1000091196.mp4",
          "label": "LED output — close-up demonstration",
          "poster": "assets/images/video-posters/1000091196.webp"
        },
        {
          "src": "assets/videos/learning/1000091198.mp4",
          "label": "LED output — second demonstration",
          "poster": "assets/images/video-posters/1000091198.webp"
        },
        {
          "src": "assets/videos/learning/1000091199.mp4",
          "label": "LED timing — wide workbench view",
          "poster": "assets/images/video-posters/1000091199.webp"
        },
        {
          "src": "assets/videos/learning/1000091218.mp4",
          "label": "LED output — breadboard close-up",
          "poster": "assets/images/video-posters/1000091218.webp"
        }
      ],
      "poster": "assets/images/learning/1000091219.webp"
    },
    "sections": [
      {
        "number": "01",
        "title": "What I wanted to build",
        "paragraphs": [
          "My starting point was simple: make an LED blink, then control its timing instead of accepting the default example. I moved from the board's built-in LED to an external LED and resistor on a breadboard."
        ],
        "bullets": [
          "Make an LED turn ON and OFF at chosen intervals.",
          "Create a repeating sequence: one slow flash, three quick flashes, a two-second ON period, and a three-second OFF period.",
          "Rewrite the repeated short flashes using a for loop."
        ]
      },
      {
        "number": "02",
        "title": "How I went about it",
        "paragraphs": [
          "I connected the KEYESTUDIO R3 to my Linux Mint laptop and uploaded the basic Blink example. Once it worked, I modified the delay values to change the LED timing and tried combining several flashes into one sequence.",
          "At first I could make the LED blink continuously at one speed, but I couldn't combine quick flashes with a long pause. I learned that instructions inside loop() execute from top to bottom, so I wrote the three flashes consecutively before adding the final pause. After that, I replaced the repeated code with a for loop."
        ],
        "bullets": [
          "Selected the Uno-compatible board and its USB serial port in Arduino IDE.",
          "Controlled the external LED using a digital output and a current-limiting resistor.",
          "Changed delays, observed the timing, and compared the results with the intended sequence."
        ]
      },
      {
        "number": "03",
        "title": "What I learned",
        "paragraphs": [
          "This exercise introduced the structure of Arduino C++, including setup(), loop(), braces, semicolons, and the difference between a function and a command. I learned that delay() measures time in milliseconds and pauses execution while the output maintains its last state."
        ],
        "bullets": [
          "pinMode() configures a digital pin; digitalWrite() sets its output state.",
          "A for loop repeats a block of instructions using a counter and a condition.",
          "A digital output changes between LOW and HIGH; an LED needs a suitable series resistor.",
          "Reading and changing code is different from only uploading a tutorial example."
        ]
      },
      {
        "number": "04",
        "title": "A problem I had to solve",
        "paragraphs": [
          "My first upload failed with a permission-denied error on /dev/ttyUSB0. The issue was access to the Linux serial device, not the LED program. I updated my user account's dialout group membership and restarted my session; uploading then worked.",
          "While measuring a blinking circuit with my multimeter, I noticed that the DC reading fluctuated. That led me to investigate the difference between a constant voltage and a digital output that switches between HIGH and LOW."
        ],
        "callout": "Evidence status: Original build photographs and short demonstration clips are now included. Quantitative measurements remain to be added."
      },
      {
        "number": "05",
        "title": "What comes next",
        "paragraphs": [
          "My next improvement is to learn to write the same behaviour using a timer based on millis(), instead of blocking the program with delay(). That will matter when a project needs to read buttons or sensors while other actions are happening."
        ]
      }
    ],
    "technical": {
      "sketch": "assets/source/led_timing/led_timing.ino",
      "sketchName": "led_timing.ino",
      "sketchText": "/* Arduino LED timing sequence — reconstructed from our learning exercises.\n   KEYESTUDIO Uno-compatible R3; external LED on D8 in series with 220 ohm resistor.\n   Pattern: one slow flash, three fast flashes, 2s on, 3s off.\n*/\nvoid setup() {\n  pinMode(8, OUTPUT);\n}\n\nvoid loop() {\n  digitalWrite(8, HIGH);\n  delay(1000);\n  digitalWrite(8, LOW);\n  delay(1000);\n\n  for (int i = 0; i < 3; i++) {\n    digitalWrite(8, HIGH);\n    delay(200);\n    digitalWrite(8, LOW);\n    delay(200);\n  }\n\n  digitalWrite(8, HIGH);\n  delay(2000);\n  digitalWrite(8, LOW);\n  delay(3000);\n}\n",
      "schematic": "assets/diagrams/led-output.svg",
      "schematicAlt": "Reference schematic connecting Uno pin D8 through a 220 ohm series resistor and LED to ground",
      "results": [
        [
          "One slow blink",
          "1 s ON / 1 s OFF",
          "Observed running; no instrument timing log"
        ],
        [
          "Three short flashes",
          "3 × (0.2 s ON / 0.2 s OFF)",
          "Observed running; no instrument timing log"
        ],
        [
          "Final hold / pause",
          "2 s ON / 3 s OFF",
          "Observed running; no instrument timing log"
        ],
        [
          "D8 output voltage",
          "about 0 V LOW / 5 V HIGH",
          "Not recorded"
        ],
        [
          "Resistor current (illustrative)",
          "about 13.6 mA for a 2 V red LED and 220 Ω",
          "Not recorded"
        ]
      ],
      "limitation": "Timing values are specified by the sketch, not independently measured with an instrument. Current is a theoretical example, not a recorded reading.",
      "worksheet": "assets/test-logs/led_timing-measurements.csv"
    }
  },
  {
    "id": "arduino-button-input",
    "kind": "learning",
    "learningNumber": "02",
    "title": "Push-Button Input & LED Decision Logic",
    "shortTitle": "Push-Button LED Control",
    "category": "electronics",
    "categories": [
      "electronics"
    ],
    "categoryLabel": "Learning Lab · Digital inputs",
    "status": "completed",
    "statusLabel": "Completed exercise",
    "image": "assets/images/learning-button.svg",
    "imageAlt": "Conceptual diagram of a push button controlling a red LED, not a build photograph",
    "summary": "Built a button-controlled LED, troubleshot an always-ON circuit, and reversed the behaviour using if/else logic.",
    "tags": [
      "Digital input",
      "INPUT_PULLUP",
      "if / else"
    ],
    "tools": [
      "KEYESTUDIO R3",
      "Breadboard",
      "Momentary push button",
      "LED and resistor",
      "Arduino C++"
    ],
    "role": "Guided learning exercise · personally wired, coded, tested and debugged",
    "timeframe": "November 2026",
    "outputs": "Working button-controlled LED with two behaviours; wiring troubleshooting",
    "media": {
      "photos": [
        {
          "src": "assets/images/learning/1000091222.webp",
          "alt": "Original photograph of Arduino button-controlled LED experiment",
          "caption": "Featured build photograph — actual setup"
        },
        {
          "src": "assets/images/learning/1000091221.webp",
          "alt": "Original photograph of Arduino button-controlled LED experiment",
          "caption": "Breadboard and wiring — alternate view"
        },
        {
          "src": "assets/images/learning/1000091223.webp",
          "alt": "Original photograph of Arduino button-controlled LED experiment",
          "caption": "Circuit assembly — additional angle"
        },
        {
          "src": "assets/images/learning/1000091224.webp",
          "alt": "Original photograph of Arduino button-controlled LED experiment",
          "caption": "Project test arrangement — actual workbench"
        }
      ],
      "videos": [
        {
          "src": "assets/videos/learning/1000091225.mp4",
          "label": "Button input — press test",
          "poster": "assets/images/video-posters/1000091225.webp"
        },
        {
          "src": "assets/videos/learning/1000091226.mp4",
          "label": "Button input — vertical demonstration",
          "poster": "assets/images/video-posters/1000091226.webp"
        },
        {
          "src": "assets/videos/learning/1000091239.mp4",
          "label": "Button input — LED response",
          "poster": "assets/images/video-posters/1000091239.webp"
        }
      ],
      "poster": "assets/images/learning/1000091222.webp"
    },
    "sections": [
      {
        "number": "01",
        "title": "What I wanted to build",
        "paragraphs": [
          "After controlling an LED with programmed delays, I wanted the circuit to respond to a physical input. The goal was for the LED to turn ON when I pressed a button and OFF when I released it."
        ]
      },
      {
        "number": "02",
        "title": "How I went about it",
        "paragraphs": [
          "I put the push button on the breadboard and connected it between digital pin 2 and GND. The LED was connected to digital pin 8 through a current-limiting resistor. I configured the button as INPUT_PULLUP so the input would have a defined state even when the switch was open.",
          "I used digitalRead() to check the input and an if/else condition to choose whether the LED should be ON or OFF. Once the basic behaviour worked, I changed the output states to reverse it: pressed meant OFF, released meant ON."
        ],
        "bullets": [
          "Kept the Arduino disconnected from USB power while changing the wiring.",
          "Used pin 2 for button input and pin 8 for LED output.",
          "Tested both the original and reversed input-to-output behaviour."
        ]
      },
      {
        "number": "03",
        "title": "What I learned",
        "paragraphs": [
          "I learned the difference between reading a pin and driving a pin. With INPUT_PULLUP, a released button reads HIGH, while a pressed button connects the input to ground and reads LOW. I also learned how == tests a condition inside an if statement and how else handles the alternative."
        ],
        "bullets": [
          "Digital inputs let software respond to events in the physical world.",
          "INPUT_PULLUP avoids a floating input without an extra external resistor.",
          "A simple system can be described as input → decision → output.",
          "The breadboard's connected rows and a four-legged switch's internal connections matter as much as the code."
        ]
      },
      {
        "number": "04",
        "title": "A problem I had to solve",
        "paragraphs": [
          "At first, the LED remained ON continuously. I went back to the wiring and button connection rather than assuming the C++ code was wrong. After correcting the setup, the button-controlled behaviour worked."
        ],
        "callout": "Original photographs and short button demonstration videos are included below. Circuit behaviour is documented as observed; no formal performance measurements are claimed."
      },
      {
        "number": "05",
        "title": "What comes next",
        "paragraphs": [
          "A useful next improvement is button debouncing, followed by a press-once toggle. That would introduce state variables and make the program behave more like a real control system."
        ]
      }
    ],
    "technical": {
      "sketch": "assets/source/button_control/button_control.ino",
      "sketchName": "button_control.ino",
      "sketchText": "/* Push-button input — reconstructed tutorial sketch.\n   Button: pin D2 to GND; INPUT_PULLUP enabled in software.\n   LED: pin D8 -> 220 ohm resistor -> LED -> GND.\n*/\nvoid setup() {\n  pinMode(8, OUTPUT);\n  pinMode(2, INPUT_PULLUP);\n}\n\nvoid loop() {\n  if (digitalRead(2) == LOW) {\n    digitalWrite(8, HIGH);\n  } else {\n    digitalWrite(8, LOW);\n  }\n}\n",
      "schematic": "assets/diagrams/button-input.svg",
      "schematicAlt": "Reference schematic: momentary push-button between pin D2 and ground, LED and series resistor from D8 to ground",
      "results": [
        [
          "Button released",
          "D2 HIGH; LED OFF",
          "LED turned OFF after wiring fix"
        ],
        [
          "Button pressed",
          "D2 LOW; LED ON",
          "LED responded correctly after wiring fix"
        ],
        [
          "Reversed behaviour",
          "Press = OFF; release = ON",
          "Completed and confirmed"
        ],
        [
          "Pin D2 voltage",
          "HIGH near 5 V; LOW near 0 V",
          "Not measured"
        ]
      ],
      "limitation": "The behavioural checks were observed during the exercise; no switch-debounce or voltage data have been recorded.",
      "worksheet": "assets/test-logs/button_control-measurements.csv"
    }
  },
  {
    "id": "arduino-potentiometer-pwm",
    "kind": "learning",
    "learningNumber": "03",
    "title": "Potentiometer Input & PWM LED Dimming",
    "shortTitle": "Potentiometer & PWM Dimming",
    "category": "electronics",
    "categories": [
      "electronics"
    ],
    "categoryLabel": "Learning Lab · Analog & PWM",
    "status": "completed",
    "statusLabel": "Completed exercise",
    "image": "assets/images/learning-pwm.svg",
    "imageAlt": "Conceptual illustration of a rotary potentiometer with an LED brightness waveform; not a project photograph",
    "summary": "Used a rotary potentiometer to vary LED brightness, learning analog readings, integer variables, scaling and PWM duty cycle.",
    "tags": [
      "analogRead",
      "PWM output",
      "Variables"
    ],
    "tools": [
      "KEYESTUDIO R3",
      "10 kΩ potentiometer",
      "LED and 220 Ω resistor",
      "Breadboard",
      "Arduino IDE"
    ],
    "role": "Guided learning exercise · personally wired, coded, tested and debugged",
    "timeframe": "November 2026",
    "outputs": "Working adjustable LED brightness; understanding of analog input and PWM output",
    "media": {
      "photos": [
        {
          "src": "assets/images/learning/1000091254.webp",
          "alt": "Original photograph of Arduino potentiometer PWM LED dimming experiment",
          "caption": "Featured build photograph — actual setup"
        },
        {
          "src": "assets/images/learning/1000091252.webp",
          "alt": "Original photograph of Arduino potentiometer PWM LED dimming experiment",
          "caption": "Breadboard and wiring — alternate view"
        },
        {
          "src": "assets/images/learning/1000091253.webp",
          "alt": "Original photograph of Arduino potentiometer PWM LED dimming experiment",
          "caption": "Circuit assembly — additional angle"
        },
        {
          "src": "assets/images/learning/1000091255.webp",
          "alt": "Original photograph of Arduino potentiometer PWM LED dimming experiment",
          "caption": "Project test arrangement — actual workbench"
        }
      ],
      "videos": [
        {
          "src": "assets/videos/learning/1000091256.mp4",
          "label": "Potentiometer — LED dimming test",
          "poster": "assets/images/video-posters/1000091256.webp"
        }
      ],
      "poster": "assets/images/learning/1000091254.webp"
    },
    "sections": [
      {
        "number": "01",
        "title": "What I wanted to build",
        "paragraphs": [
          "I wanted an LED whose brightness changed smoothly when I turned a knob. That required the Arduino to measure a changing input and translate it into an output suitable for dimming."
        ]
      },
      {
        "number": "02",
        "title": "How I went about it",
        "paragraphs": [
          "I connected the two outer potentiometer terminals to 5V and GND and its centre terminal to analog input A0. I connected the LED and its series resistor to PWM-capable digital pin 9.",
          "The program read the analog input into an integer variable, reduced the 0–1023 reading to approximately 0–255 by dividing by four, and passed the result to analogWrite(). After uploading the program, turning the knob changed the LED's visible brightness."
        ],
        "bullets": [
          "Read the potentiometer voltage through A0 using analogRead().",
          "Stored the reading in an int variable and converted the numeric range.",
          "Used analogWrite() on PWM pin 9 to control the apparent LED brightness."
        ]
      },
      {
        "number": "03",
        "title": "What I learned",
        "paragraphs": [
          "My first explanation was that the knob changed the constant voltage delivered through the LED. I corrected that understanding: on the Uno, analogWrite() generates a PWM signal, rapidly switching between LOW and HIGH. The duty cycle changes how long the LED conducts during each cycle, which changes its apparent brightness."
        ],
        "bullets": [
          "The potentiometer works as a voltage divider; A0 measures the changing voltage.",
          "analogRead() normally returns 0–1023 on the Uno; analogWrite() takes a PWM value of 0–255.",
          "PWM is not a steady variable-voltage output from pin 9.",
          "Variables let a program capture a measurement and use it in a later calculation."
        ]
      },
      {
        "number": "04",
        "title": "What worked & what is still missing",
        "paragraphs": [
          "The LED brightness responded to turning the potentiometer. I haven't collected calibrated measurements of current, duty cycle or brightness, so this entry does not claim quantitative performance."
        ],
        "callout": "Original circuit photographs and a user-played, muted video are included below. A reconstructed tutorial sketch and reference schematic are available above. Numerical instrument readings can be added later."
      },
      {
        "number": "05",
        "title": "What comes next",
        "paragraphs": [
          "I plan to practise Arduino C++ more deliberately, then explore potentiometer-controlled servo movement and non-blocking control loops. Understanding inputs, outputs and program state is the foundation for more capable machines."
        ]
      }
    ],
    "technical": {
      "sketch": "assets/source/potentiometer_pwm/potentiometer_pwm.ino",
      "sketchName": "potentiometer_pwm.ino",
      "sketchText": "/* Potentiometer dimming — reconstructed tutorial sketch.\n   10k potentiometer: outside ends to 5V and GND; center (wiper) to A0.\n   LED: D9 (~PWM) -> 220 ohm resistor -> LED -> GND.\n*/\nvoid setup() {\n  pinMode(9, OUTPUT);\n}\n\nvoid loop() {\n  int sensorValue = analogRead(A0);   // 0 to 1023 on Uno R3\n  int brightness = sensorValue / 4;   // map approximately to 0..255\n  analogWrite(9, brightness);         // PWM, not steady DC voltage\n  delay(10);\n}\n",
      "schematic": "assets/diagrams/pwm-dimming.svg",
      "schematicAlt": "Reference schematic: 10k potentiometer from 5V to ground with wiper connected to A0; D9 PWM powers LED through a 220 ohm resistor",
      "results": [
        [
          "Knob at minimum",
          "ADC near 0; PWM near 0",
          "LED dimmed / changed brightness"
        ],
        [
          "Knob near midpoint",
          "ADC near 512; PWM near 128",
          "No numerical measurements recorded"
        ],
        [
          "Knob at maximum",
          "ADC near 1023; PWM near 255",
          "LED brightened / changed brightness"
        ],
        [
          "Actual A0 voltage",
          "0–5 V input range; about 2.5 V at midpoint",
          "Not recorded"
        ]
      ],
      "limitation": "Expected values are based on the 5 V ADC reference and illustrative potentiometer positions. Actual measurements, current and photometric brightness have not been recorded.",
      "worksheet": "assets/test-logs/potentiometer_pwm-measurements.csv"
    }
  }
];
