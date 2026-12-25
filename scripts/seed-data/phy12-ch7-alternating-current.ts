import { buildSeedEntry, type SeedTestEntry } from "./types";

export const PHY12_CH7_TESTS: SeedTestEntry[] = [
  buildSeedEntry(
    {
      id: "phy12-c7-t1",
      slug: "class-12-physics-ch7-ac-rms-pure-r-l-c-circuits",
      title: "Alternating Current: RMS Values & Pure R, L, C AC Circuits",
      difficulty: "Beginner",
      durationMinutes: 20,
      description:
        "Topic-wise test covering rms voltage and current, phasors, pure resistive, pure inductive (X_L = ωL), and pure capacitive (X_C = 1/ωC) ac circuits (NCERT Class 12 Physics Ch 7).",
      topics: [
        "RMS Voltage, Current & Phasors",
        "Pure Resistive AC Circuit",
        "Pure Inductive AC Circuit (X_L)",
        "Pure Capacitive AC Circuit (X_C)",
      ],
      tags: ["Class 12", "Physics", "NCERT", "Chapter 7", "Alternating Current", "RMS"],
    },
    [
      {
        text: "Why is alternating current (ac) preferred over direct current (dc) for large-scale electric power transmission?",
        options: [
          "AC has zero resistance in copper wires",
          "AC voltages can be easily and efficiently stepped up or down using transformers, allowing economical high-voltage transmission over long distances",
          "AC does not produce Joule heating",
          "AC batteries store more energy",
        ],
        correct: "B",
        topic: "RMS Voltage, Current & Phasors",
        explanation:
          "Transformers easily step up ac voltage for low-loss transmission and step it down for safe domestic use (NCERT Section 7.1).",
      },
      {
        text: "A 100 Ω resistor is connected to a 220 V, 50 Hz ac supply. What are the rms current and net average power consumed over a full cycle?",
        options: [
          "2.2 A; 484 W",
          "3.11 A; 484 W",
          "2.2 A; 0 W",
          "1.1 A; 242 W",
        ],
        correct: "A",
        topic: "Pure Resistive AC Circuit",
        explanation:
          "I_rms = V_rms / R = 220 / 100 = 2.2 A. P = V_rms I_rms = 220 × 2.2 = 484 W (NCERT Exercise 7.1).",
      },
      {
        text: "The peak voltage of an ac supply is 300 V, and the rms current in another ac circuit is 10 A. What are (a) the rms voltage and (b) the peak current respectively?",
        options: [
          "(a) 424 V; (b) 7.07 A",
          "(a) 212 V; (b) 14.14 A",
          "(a) 150 V; (b) 20 A",
          "(a) 300 V; (b) 10 A",
        ],
        correct: "B",
        topic: "RMS Voltage, Current & Phasors",
        explanation:
          "V_rms = 300 / √2 ≈ 212.1 V; i_m = 10 × √2 ≈ 14.14 A (NCERT Exercise 7.2).",
      },
      {
        text: "A light bulb is rated at 100 W for a 220 V ac supply. What is the resistance of the bulb and the peak voltage of the source?",
        options: [
          "484 Ω; 220 V",
          "484 Ω; 311 V",
          "220 Ω; 311 V",
          "242 Ω; 440 V",
        ],
        correct: "B",
        topic: "Pure Resistive AC Circuit",
        explanation:
          "R = V^2 / P = 220^2 / 100 = 484 Ω. Peak voltage v_m = √2 × 220 ≈ 311 V (NCERT Example 7.1).",
      },
      {
        text: "What are the phase relationships between current and voltage in (i) a pure resistor, (ii) a pure inductor, and (iii) a pure capacitor?",
        options: [
          "(i) In phase; (ii) Current leads voltage by π/2; (iii) Current lags voltage by π/2",
          "(i) In phase; (ii) Current lags voltage by π/2; (iii) Current leads voltage by π/2",
          "(i) Out of phase by π; (ii) In phase; (iii) Lags by π/2",
          "In all three, current and voltage are in phase",
        ],
        correct: "B",
        topic: "RMS Voltage, Current & Phasors",
        explanation:
          "In R: v and i are in phase. In L: current lags voltage by π/2. In C: current leads voltage by π/2.",
      },
      {
        text: "A pure inductor of 25.0 mH is connected to a 220 V, 50 Hz ac source. What are the inductive reactance X_L and the rms current in the circuit?",
        options: [
          "X_L = 7.85 Ω; I = 28 A",
          "X_L = 15.7 Ω; I = 14 A",
          "X_L = 3.93 Ω; I = 56 A",
          "X_L = 78.5 Ω; I = 2.8 A",
        ],
        correct: "A",
        topic: "Pure Inductive AC Circuit (X_L)",
        explanation:
          "X_L = 2π ν L = 2 × 3.14 × 50 × 25×10^-3 = 7.85 Ω. I = 220 / 7.85 ≈ 28 A (NCERT Example 7.2).",
      },
      {
        text: "A 44 mH inductor is connected to a 220 V, 50 Hz ac supply. What is the rms current in the circuit?",
        options: [
          "15.9 A",
          "31.8 A",
          "7.96 A",
          "10.0 A",
        ],
        correct: "A",
        topic: "Pure Inductive AC Circuit (X_L)",
        explanation:
          "X_L = 2 × 3.14 × 50 × 44×10^-3 = 13.82 Ω. I = 220 / 13.82 ≈ 15.9 A (NCERT Exercise 7.3).",
      },
      {
        text: "A 15.0 μF capacitor is connected to a 220 V, 50 Hz source. What is its capacitive reactance X_C and rms current? What happens if the frequency is doubled?",
        options: [
          "X_C = 212 Ω, I = 1.04 A; doubling frequency halves X_C and doubles current",
          "X_C = 212 Ω, I = 1.04 A; doubling frequency doubles X_C and halves current",
          "X_C = 106 Ω, I = 2.08 A; doubling frequency has no effect",
          "X_C = 424 Ω, I = 0.52 A; doubling frequency doubles X_C",
        ],
        correct: "A",
        topic: "Pure Capacitive AC Circuit (X_C)",
        explanation:
          "X_C = 1/(2π × 50 × 15×10^-6) ≈ 212 Ω; I = 220/212 = 1.04 A. Since X_C = 1/(ωC), doubling ν halves X_C and doubles I (NCERT Example 7.4).",
      },
      {
        text: "What is the net average power absorbed by a pure inductor or a pure capacitor over one complete ac cycle?",
        options: [
          "V_rms I_rms",
          "(1/2) V_rms I_rms",
          "Zero (current is wattless because instantaneous power sin(2ωt) averages to zero)",
          "I_rms^2 X_L",
        ],
        correct: "C",
        topic: "Pure Inductive AC Circuit (X_L)",
        explanation:
          "In pure L or pure C, phase difference φ = ±π/2, so average power P = VI cos(±π/2) = 0 (NCERT Section 7.4, 7.5 & Exercise 7.5).",
      },
      {
        text: "A lamp is connected in series with a capacitor across (i) a dc source and (ii) an ac source. What happens if the capacitance C is reduced in each case?",
        options: [
          "(i) Lamp glows dimmer; (ii) Lamp glows brighter",
          "(i) Lamp does not glow at all (even if C changes); (ii) Lamp shines, and reducing C increases X_C = 1/(ωC) so lamp shines less brightly",
          "Both glow brighter",
          "Lamp glows in dc only",
        ],
        correct: "B",
        topic: "Pure Capacitive AC Circuit (X_C)",
        explanation:
          "A capacitor blocks steady dc after charging; in ac, reducing C raises X_C = 1/(ωC), reducing current and dimming the lamp (NCERT Example 7.3).",
      },
      {
        text: "A light bulb and an open-coil inductor are connected in series to an ac source. If an iron rod is inserted into the interior of the inductor, what happens to the glow of the bulb?",
        options: [
          "Increases",
          "Decreases (iron increases L and X_L, taking more voltage across the inductor and leaving less across the bulb)",
          "Remains unchanged",
          "Bulb immediately burns out",
        ],
        correct: "B",
        topic: "Pure Inductive AC Circuit (X_L)",
        explanation:
          "Inserting an iron core increases L and inductive reactance X_L = ωL, increasing impedance and reducing current through the bulb (NCERT Example 7.5).",
      },
      {
        text: "How is 1 ampere of rms alternating current defined, given that the average force between two parallel ac wires is zero?",
        options: [
          "Using electrostatic repulsion",
          "In terms of Joule heating: 1 A rms ac produces the same average heating effect as 1 A dc under the same conditions",
          "Using magnetic deflection of a compass",
          "As half the peak current",
        ],
        correct: "B",
        topic: "RMS Voltage, Current & Phasors",
        explanation:
          "Points to Ponder #4 (NCERT Ch 7): Since Joule heating (i^2 R) is independent of current direction, ac ampere is defined via equivalent average heating.",
      },
      {
        text: "In a phasor diagram, although voltage and current are represented as rotating vectors, physically voltage and current are:",
        options: [
          "Vector quantities in 3D space",
          "Scalar quantities (phasors are mathematical rotating vectors used only to add harmonically varying scalars with phase)",
          "Tensors",
          "Dimensionless",
        ],
        correct: "B",
        topic: "RMS Voltage, Current & Phasors",
        explanation:
          "Footnote (p. 181) & Points to Ponder #6: Voltage and current are scalar quantities; phasors simply provide a geometric way to add sinusoids.",
      },
      {
        text: "If the domestic ac mains voltage is quoted as 240 V (rms), what is its peak amplitude v_m?",
        options: [
          "240 V",
          "340 V (240 × √2)",
          "170 V",
          "480 V",
        ],
        correct: "B",
        topic: "RMS Voltage, Current & Phasors",
        explanation:
          "v_m = √2 V_rms = 1.414 × 240 ≈ 340 V (Points to Ponder #1, NCERT Ch 7).",
      },
      {
        text: "A 60 μF capacitor is connected to a 110 V, 60 Hz ac supply. What is the rms value of current in the circuit?",
        options: [
          "2.49 A",
          "1.25 A",
          "4.98 A",
          "0.40 A",
        ],
        correct: "A",
        topic: "Pure Capacitive AC Circuit (X_C)",
        explanation:
          "I = V ω C = 110 × (2 × 3.1416 × 60) × 60×10^-6 ≈ 2.49 A (NCERT Exercise 7.4).",
      },
    ]
  ),

  buildSeedEntry(
    {
      id: "phy12-c7-t2",
      slug: "class-12-physics-ch7-series-lcr-resonance-power-factor",
      title: "Alternating Current: Series LCR Circuit, Resonance & Power Factor",
      difficulty: "Intermediate",
      durationMinutes: 25,
      description:
        "Topic-wise test covering impedance Z, phase angle φ, series LCR resonance (ω_0 = 1/√LC), quality factor Q, average power P = VI cosφ, and power factor improvement (NCERT Class 12 Physics Ch 7).",
      topics: [
        "Impedance & Phase Angle in Series LCR",
        "Resonance & Quality Factor Q",
        "Power in AC & Power Factor",
        "Wattless Current & Applications",
      ],
      tags: ["Class 12", "Physics", "NCERT", "Chapter 7", "LCR Circuit", "Resonance"],
    },
    [
      {
        text: "What is the impedance Z and phase angle φ (between current and applied voltage) of a series LCR circuit?",
        options: [
          "Z = R + X_C + X_L; tanφ = (X_C + X_L)/R",
          "Z = √[R^2 + (X_C - X_L)^2]; tanφ = (X_C - X_L) / R",
          "Z = √[R^2 - (X_C - X_L)^2]; tanφ = R / (X_C - X_L)",
          "Z = R + |X_C - X_L|; φ = 0",
        ],
        correct: "B",
        topic: "Impedance & Phase Angle in Series LCR",
        explanation:
          "From the impedance triangle (Fig. 7.12), Z = √[R^2 + (X_C - X_L)^2] and tanφ = (X_C - X_L)/R (Eqs. 7.26, 7.27).",
      },
      {
        text: "In a series LCR circuit, if X_L > X_C, the circuit is predominantly _____ and the current _____ the source voltage.",
        options: [
          "Capacitive; leads",
          "Inductive; lags",
          "Resistive; is in phase with",
          "Inductive; leads",
        ],
        correct: "B",
        topic: "Impedance & Phase Angle in Series LCR",
        explanation:
          "When X_L > X_C (so X_C < X_L), φ = tan^-1[(X_C - X_L)/R] is negative, meaning the circuit is predominantly inductive and current lags voltage.",
      },
      {
        text: "A 200 Ω resistor and a 15.0 μF capacitor (X_C = 212.3 Ω) are connected in series to a 220 V, 50 Hz source. The rms voltages across R and C are V_R = 151 V and V_C = 160.3 V. Why is V_R + V_C = 311.3 V greater than 220 V?",
        options: [
          "Energy is created in the capacitor",
          "V_R and V_C are 90° out of phase, so they add vectorially as √(V_R^2 + V_C^2) = 220 V, not algebraically",
          "The ammeter is faulty",
          "Resistors double the voltage",
        ],
        correct: "B",
        topic: "Impedance & Phase Angle in Series LCR",
        explanation:
          "Because V_C lags V_R by π/2, total rms voltage is √(151^2 + 160.3^2) = 220 V (NCERT Example 7.6).",
      },
      {
        text: "What is the resonant angular frequency ω_0 of a series LCR circuit, and what is the impedance Z at resonance?",
        options: [
          "ω_0 = √(LC); Z = 0",
          "ω_0 = 1 / √(LC); Z = R (minimum impedance, maximum current i_m = v_m / R)",
          "ω_0 = 1 / (LC); Z = R + X_L",
          "ω_0 = R / L; Z = 2R",
        ],
        correct: "B",
        topic: "Resonance & Quality Factor Q",
        explanation:
          "At ω_0 = 1/√(LC), X_C = X_L so voltages across L and C cancel, Z = R (minimum), and current amplitude is maximum (Eq. 7.28).",
      },
      {
        text: "Can resonance occur in a series RL or series RC circuit (with only one reactive element)?",
        options: [
          "Yes, at ω = R/L or 1/(RC)",
          "No, presence of BOTH L and C is a must so their opposite-phase voltages can cancel each other",
          "Yes, in RC circuits only",
          "Only at zero frequency",
        ],
        correct: "B",
        topic: "Resonance & Quality Factor Q",
        explanation:
          "Points to Ponder #8 (NCERT Ch 7): Both L and C must be present for voltage cancellation and resonance.",
      },
      {
        text: "A series LCR circuit has R = 3 Ω, L = 25.48 mH (X_L = 8 Ω at 50 Hz), C = 796 μF (X_C = 4 Ω at 50 Hz), driven by peak voltage 283 V (V_rms = 200 V). What are the impedance Z and power factor cosφ at 50 Hz?",
        options: [
          "Z = 5 Ω; cosφ = 0.6",
          "Z = 7 Ω; cosφ = 0.43",
          "Z = 3 Ω; cosφ = 1.0",
          "Z = 5 Ω; cosφ = 0.8",
        ],
        correct: "A",
        topic: "Impedance & Phase Angle in Series LCR",
        explanation:
          "Z = √[3^2 + (8 - 4)^2] = √(9 + 16) = 5 Ω. Power factor cosφ = R/Z = 3/5 = 0.6 (NCERT Example 7.8).",
      },
      {
        text: "In the series LCR circuit of Example 7.8 (R = 3 Ω, L = 25.48 mH, C = 796 μF, V_rms = 200 V), what are the resonant frequency ν_r and the power dissipated at resonance?",
        options: [
          "ν_r = 50 Hz; P = 4800 W",
          "ν_r = 35.4 Hz; P = 13.35 kW",
          "ν_r = 70.8 Hz; P = 6.67 kW",
          "ν_r = 35.4 Hz; P = 4800 W",
        ],
        correct: "B",
        topic: "Resonance & Quality Factor Q",
        explanation:
          "ω_0 = 1/√(25.48×10^-3 × 796×10^-6) = 222.1 rad/s => ν_r = 222.1/(2π) ≈ 35.4 Hz. At resonance Z = R = 3 Ω, I = 200/3 = 66.7 A, P = I^2 R = 13.35 kW (NCERT Example 7.9).",
      },
      {
        text: "A charged 30 μF capacitor is connected to a 27 mH inductor. What is the angular frequency of free oscillations of the circuit?",
        options: [
          "1.11 × 10^3 rad/s",
          "3.7 × 10^3 rad/s",
          "1.11 × 10^6 rad/s",
          "9.0 × 10^2 rad/s",
        ],
        correct: "A",
        topic: "Resonance & Quality Factor Q",
        explanation:
          "ω_0 = 1/√(LC) = 1/√(27×10^-3 × 30×10^-6) = 1/√(8.1×10^-7) = 1 / (9×10^-4) ≈ 1.11 × 10^3 rad/s (NCERT Exercise 7.6).",
      },
      {
        text: "A series LCR circuit with R = 20 Ω, L = 1.5 H, and C = 35 μF is connected to a variable-frequency 200 V ac supply. When the supply frequency equals the natural frequency of the circuit, what is the average power transferred in one cycle?",
        options: [
          "1000 W",
          "2000 W",
          "4000 W",
          "0 W",
        ],
        correct: "B",
        topic: "Power in AC & Power Factor",
        explanation:
          "At natural (resonant) frequency, Z = R = 20 Ω and cosφ = 1. P = V^2 / R = 200^2 / 20 = 2000 W (NCERT Exercise 7.7).",
      },
      {
        text: "On what principle does an airport metal detector work?",
        options: [
          "Electrostatic shielding",
          "Resonance in ac LC circuits (metal in your pocket changes the circuit impedance, causing a significant change in current that triggers an alarm)",
          "DC electrolysis",
          "Hysteresis loss",
        ],
        correct: "B",
        topic: "Wattless Current & Applications",
        explanation:
          "NCERT Example 7.10: The metal detector's coil-capacitor circuit is tuned to resonance; nearby metal alters inductance/impedance and current, triggering the alarm.",
      },
      {
        text: "What is the formula for the Quality factor (Q) of a series RLC circuit?",
        options: [
          "Q = ω_0 R / L",
          "Q = ω_0 L / R = 1 / (ω_0 C R)",
          "Q = R / (ω_0 L)",
          "Q = √(LC) / R",
        ],
        correct: "B",
        topic: "Resonance & Quality Factor Q",
        explanation:
          "From NCERT table (p. 198): Q = ω_0 L / R = 1 / (ω_0 C R), which is dimensionless.",
      },
      {
        text: "Why does a low power factor (cosφ) in power transmission circuits imply large power loss?",
        options: [
          "Because to deliver a given power P = VI cosφ at fixed V, a small cosφ requires a larger current I, causing larger I^2 R transmission losses",
          "Because cosφ > 1",
          "Because voltage becomes zero",
          "Because transformers stop working",
        ],
        correct: "A",
        topic: "Power in AC & Power Factor",
        explanation:
          "I = P / (V cosφ); smaller cosφ means higher current and higher I^2 R loss (NCERT Example 7.7a).",
      },
      {
        text: "How can the power factor of an inductive load (where current lags voltage) be improved?",
        options: [
          "By connecting a resistor in series",
          "By connecting a capacitor of appropriate value in parallel to neutralize the lagging wattless current component I_q",
          "By removing the ac source",
          "By increasing frequency to infinity",
        ],
        correct: "B",
        topic: "Wattless Current & Applications",
        explanation:
          "A parallel capacitor draws a leading wattless current that cancels the lagging wattless component I_q, bringing net cosφ close to 1 (NCERT Example 7.7b).",
      },
      {
        text: "In an ac circuit, which element(s) dissipate average power over a complete cycle?",
        options: [
          "Inductors only",
          "Capacitors only",
          "Only the resistive element R (pure L and pure C dissipate zero average power)",
          "All three equally",
        ],
        correct: "C",
        topic: "Power in AC & Power Factor",
        explanation:
          "Points to Ponder #7 (NCERT Ch 7): The only element that dissipates energy in an ac circuit is the resistive element.",
      },
      {
        text: "In a series LCR circuit at resonance (L = 5.0 H, C = 80 μF, R = 40 Ω, V_rms = 230 V), what is the rms potential drop across the LC combination?",
        options: [
          "230 V",
          "Zero (V_L and V_C are equal in magnitude and 180° out of phase, cancelling each other)",
          "460 V",
          "115 V",
        ],
        correct: "B",
        topic: "Resonance & Quality Factor Q",
        explanation:
          "At resonance X_L = X_C, so V_L and V_C are equal and opposite in phase, giving V_LC = 0 while V_R = 230 V (NCERT Exercise 7.8c).",
      },
    ]
  ),

  buildSeedEntry(
    {
      id: "phy12-c7-t3",
      slug: "class-12-physics-ch7-transformers-energy-losses-transmission",
      title: "Alternating Current: Transformers, Energy Losses & Transmission",
      difficulty: "Intermediate",
      durationMinutes: 20,
      description:
        "Topic-wise test covering transformer principle (mutual induction), step-up & step-down turns ratio, ideal transformer equations, and real-world transformer losses (NCERT Class 12 Physics Ch 7).",
      topics: [
        "Transformer Principle & Turns Ratio",
        "Step-Up & Step-Down Transformers",
        "Energy Losses in Real Transformers",
        "Power Grid Transmission",
      ],
      tags: ["Class 12", "Physics", "NCERT", "Chapter 7", "Transformers", "Power Transmission"],
    },
    [
      {
        text: "On what physical principle does a transformer operate?",
        options: [
          "Self-induction only",
          "Mutual induction between primary and secondary coils wound on a soft-iron core",
          "Electrostatic shielding",
          "Resonance",
        ],
        correct: "B",
        topic: "Transformer Principle & Turns Ratio",
        explanation:
          "A transformer changes alternating voltage using mutual induction between insulated primary and secondary coils on a soft-iron core (NCERT Section 7.8).",
      },
      {
        text: "In an ideal transformer with N_p primary turns and N_s secondary turns, how are the secondary voltage V_s and secondary current I_s related to V_p and I_p?",
        options: [
          "V_s = (N_p / N_s) V_p; I_s = (N_s / N_p) I_p",
          "V_s = (N_s / N_p) V_p; I_s = (N_p / N_s) I_p",
          "Both V_s and I_s scale as N_s / N_p",
          "V_s = V_p and I_s = I_p",
        ],
        correct: "B",
        topic: "Transformer Principle & Turns Ratio",
        explanation:
          "V_s / V_p = N_s / N_p, and by energy conservation (I_p V_p = I_s V_s), I_s / I_p = N_p / N_s (Eq. 7.36).",
      },
      {
        text: "If the primary coil of an ideal transformer has 100 turns and the secondary has 200 turns, what output will a 220 V, 10 A input produce?",
        options: [
          "110 V at 20 A",
          "440 V at 5.0 A (step-up transformer)",
          "440 V at 20 A",
          "220 V at 5.0 A",
        ],
        correct: "B",
        topic: "Step-Up & Step-Down Transformers",
        explanation:
          "N_s / N_p = 2 => V_s = 2 × 220 = 440 V, and I_s = 10 / 2 = 5.0 A (NCERT Section 7.8).",
      },
      {
        text: "Why does a step-up transformer (which increases voltage from low to high) NOT violate the law of conservation of energy?",
        options: [
          "Because frequency increases",
          "Because the current is reduced in the exact same proportion, keeping input power equal to output power (I_p V_p = I_s V_s)",
          "Because transformers generate their own chemical energy",
          "Because resistance becomes negative",
        ],
        correct: "B",
        topic: "Step-Up & Step-Down Transformers",
        explanation:
          "Points to Ponder #11 (NCERT Ch 7): Stepping up voltage reduces current by the same factor so P_out ≤ P_in.",
      },
      {
        text: "In a step-down transformer:",
        options: [
          "N_s > N_p, V_s > V_p, and I_s < I_p",
          "N_s < N_p, V_s < V_p, and I_s > I_p",
          "N_s < N_p, V_s < V_p, and I_s < I_p",
          "N_s = N_p",
        ],
        correct: "B",
        topic: "Step-Up & Step-Down Transformers",
        explanation:
          "A step-down transformer has fewer secondary turns (N_s < N_p), reducing voltage (V_s < V_p) and increasing current (I_s > I_p).",
      },
      {
        text: "How is eddy current heating loss in the iron core of a transformer minimised?",
        options: [
          "By using thin copper wire",
          "By using a laminated iron core",
          "By winding coils far apart",
          "By using air gaps in the core",
        ],
        correct: "B",
        topic: "Energy Losses in Real Transformers",
        explanation:
          "Alternating flux induces eddy currents in the core; laminating the core reduces eddy current heating (NCERT Section 7.8 iii).",
      },
      {
        text: "How is flux leakage between primary and secondary coils of a transformer reduced?",
        options: [
          "By using a laminated core",
          "By winding the primary and secondary coils one over the other",
          "By using thick wire",
          "By using high-hysteresis steel",
        ],
        correct: "B",
        topic: "Energy Losses in Real Transformers",
        explanation:
          "Winding primary and secondary coils concentrically one over the other minimises flux leakage (NCERT Section 7.8 i).",
      },
      {
        text: "How is I^2 R heat loss in the windings of a high-current, low-voltage transformer coil minimised?",
        options: [
          "By using a laminated core",
          "By using thick wire of low resistance",
          "By using thin long wire",
          "By using a low-hysteresis core",
        ],
        correct: "B",
        topic: "Energy Losses in Real Transformers",
        explanation:
          "In high-current, low-voltage windings, thick wire reduces winding resistance and I^2 R loss (NCERT Section 7.8 ii).",
      },
      {
        text: "How is hysteresis loss in a transformer core kept to a minimum?",
        options: [
          "By using thick copper windings",
          "By using a magnetic core material (like soft iron) that has a low hysteresis loss",
          "By connecting a capacitor in series",
          "By increasing the frequency to 1000 Hz",
        ],
        correct: "B",
        topic: "Energy Losses in Real Transformers",
        explanation:
          "Repeated magnetisation reversals dissipate heat; choosing a core material with low hysteresis loss minimises it (NCERT Section 7.8 iv).",
      },
      {
        text: "Can a transformer be used to step up or step down a steady DC voltage?",
        options: [
          "Yes, with 100% efficiency",
          "No, because a steady dc current produces constant magnetic flux (dΦ/dt = 0), inducing no emf in the secondary",
          "Yes, if the core is laminated",
          "Yes, only for step-down",
        ],
        correct: "B",
        topic: "Transformer Principle & Turns Ratio",
        explanation:
          "Transformers rely on Faraday's law ε_s = -N_s (dΦ/dt), which requires a time-varying (ac) flux.",
      },
      {
        text: "What is the typical efficiency of a well-designed real transformer?",
        options: [
          "Around 25%",
          "Around 50%",
          "More than 95%",
          "Exactly 100% always",
        ],
        correct: "C",
        topic: "Energy Losses in Real Transformers",
        explanation:
          "NCERT Section 7.8 notes that a well-designed transformer can have an efficiency of more than 95%.",
      },
      {
        text: "In large-scale power distribution, why is the generator's output voltage first stepped UP before long-distance transmission, and then stepped DOWN near consumers?",
        options: [
          "Stepping up reduces current and cuts down I^2 R transmission losses; stepping down at sub-stations and utility poles provides safe 240 V to homes",
          "Stepping up increases I^2 R losses",
          "Transformers only step up at homes",
          "To convert ac to dc",
        ],
        correct: "A",
        topic: "Power Grid Transmission",
        explanation:
          "High-voltage transmission minimises I^2 R cable losses, and step-down transformers deliver safe 240 V mains power (NCERT Section 7.8).",
      },
      {
        text: "In an ideal transformer derivation, why must the back emf ε_p in the primary equal the applied primary voltage v_p?",
        options: [
          "Because secondary current is infinite",
          "Because primary resistance is assumed negligible (zero), so if ε_p ≠ v_p the primary current would be infinite",
          "Because flux leakage is 100%",
          "Because N_p = N_s",
        ],
        correct: "B",
        topic: "Transformer Principle & Turns Ratio",
        explanation:
          "With zero primary resistance, Kirchhoff's loop rule requires v_p - ε_p = 0 => ε_p = v_p.",
      },
      {
        text: "A step-down transformer converts 2200 V ac mains to 220 V. If the secondary has 100 turns, how many turns are in the primary?",
        options: [
          "10 turns",
          "1000 turns",
          "500 turns",
          "2200 turns",
        ],
        correct: "B",
        topic: "Step-Up & Step-Down Transformers",
        explanation:
          "N_p / N_s = V_p / V_s = 2200 / 220 = 10 => N_p = 10 × 100 = 1000 turns.",
      },
      {
        text: "In generators and motors, how do input and output energies compare?",
        options: [
          "Both take mechanical input and give electrical output",
          "In a motor, electrical energy is input and mechanical energy is output; in a generator, mechanical energy is input and electrical energy is output",
          "Both take electrical input",
          "Generators create energy from nothing",
        ],
        correct: "B",
        topic: "Power Grid Transmission",
        explanation:
          "Points to Ponder #10 (NCERT Ch 7): Motors and generators have reversed input/output roles.",
      },
    ]
  ),

  buildSeedEntry(
    {
      id: "phy12-c7-ch",
      slug: "class-12-physics-ch7-alternating-current-complete-test",
      title: "Chapter 7 Complete Test: Alternating Current",
      difficulty: "Intermediate",
      durationMinutes: 40,
      description:
        "Comprehensive 25-question chapter test covering rms values, phasors, pure R/L/C circuits, series LCR impedance & resonance, quality factor, power factor, and transformers (NCERT Class 12 Physics Ch 7).",
      topics: [
        "RMS Values, Phasors & Pure R, L, C",
        "Series LCR & Resonance",
        "AC Power & Power Factor",
        "Transformers & Transmission",
      ],
      tags: ["Class 12", "Physics", "NCERT", "Chapter 7", "Chapter Test", "Alternating Current"],
    },
    [
      {
        text: "What is the average value of sin(ωt) and sin^2(ωt) over one complete cycle respectively?",
        options: [
          "1/2 and 0",
          "0 and 1/2",
          "0 and 1",
          "1 and 1/2",
        ],
        correct: "B",
        topic: "RMS Values, Phasors & Pure R, L, C",
        explanation:
          "Average of sin(ωt) or cos(2ωt) over a full cycle is 0, whereas <sin^2(ωt)> = 1/2.",
      },
      {
        text: "How is rms current I related to peak current i_m for a sinusoidal ac?",
        options: [
          "I = i_m / 2 = 0.5 i_m",
          "I = i_m / √2 = 0.707 i_m",
          "I = √2 i_m = 1.414 i_m",
          "I = 2 i_m / π",
        ],
        correct: "B",
        topic: "RMS Values, Phasors & Pure R, L, C",
        explanation:
          "I = √(<i^2>) = i_m / √2 ≈ 0.707 i_m (Eq. 7.6).",
      },
      {
        text: "In a pure inductive circuit, the current reaches its maximum value _____ than the voltage by _____ of a period.",
        options: [
          "Earlier; one-fourth (T/4)",
          "Later; one-fourth (T/4)",
          "Earlier; one-half (T/2)",
          "At the exact same time",
        ],
        correct: "B",
        topic: "RMS Values, Phasors & Pure R, L, C",
        explanation:
          "Current lags voltage by π/2 rad, which corresponds to T/4 later in time (NCERT Section 7.4).",
      },
      {
        text: "What is the SI unit of inductive reactance X_L and capacitive reactance X_C?",
        options: [
          "Henry (H) and Farad (F)",
          "Ohm (Ω) for both",
          "Siemens (S)",
          "Tesla (T)",
        ],
        correct: "B",
        topic: "RMS Values, Phasors & Pure R, L, C",
        explanation:
          "Both X_L = ωL and X_C = 1/(ωC) have the same dimensions as resistance and are measured in ohms (Ω).",
      },
      {
        text: "How do inductive reactance X_L and capacitive reactance X_C vary with ac frequency ν?",
        options: [
          "Both increase with ν",
          "X_L is directly proportional to ν (X_L = 2πνL), whereas X_C is inversely proportional to ν (X_C = 1/(2πνC))",
          "X_L is inversely proportional to ν; X_C is directly proportional to ν",
          "Both are independent of ν",
        ],
        correct: "B",
        topic: "RMS Values, Phasors & Pure R, L, C",
        explanation:
          "X_L ∝ ν while X_C ∝ 1/ν.",
      },
      {
        text: "Which element(s) allow steady dc to pass easily while opposing high-frequency ac, and which block steady dc while passing ac?",
        options: [
          "Capacitor passes dc; Inductor blocks dc",
          "Inductor passes steady dc (X_L = 0 at ν = 0) and opposes high-frequency ac; Capacitor blocks steady dc (X_C -> ∞) and passes ac",
          "Both block dc",
          "Both pass dc",
        ],
        correct: "B",
        topic: "RMS Values, Phasors & Pure R, L, C",
        explanation:
          "At ν = 0 (dc), X_L = 0 and X_C = ∞.",
      },
      {
        text: "In a series LCR circuit, when X_C > X_L, the phase angle φ = tan^-1[(X_C - X_L)/R] is positive. This means:",
        options: [
          "The circuit is predominantly inductive and current lags voltage",
          "The circuit is predominantly capacitive and current leads source voltage",
          "Power factor is zero",
          "Impedance equals R",
        ],
        correct: "B",
        topic: "Series LCR & Resonance",
        explanation:
          "For X_C > X_L, φ > 0 so i = i_m sin(ωt + φ) leads v = v_m sin(ωt) (Fig. 7.13).",
      },
      {
        text: "What is the difference between the steady-state solution and transient solution of a series LCR circuit?",
        options: [
          "Phasor diagrams give the general solution including initial conditions",
          "Phasor diagrams give only the steady-state solution; a transient solution also exists initially (even for v = 0) and dies out after a sufficiently long time",
          "Transient solution never dies out",
          "Steady-state solution is always zero",
        ],
        correct: "B",
        topic: "Series LCR & Resonance",
        explanation:
          "NCERT Section 7.6.1: General solution = transient solution + steady-state solution; phasors yield the steady-state behaviour.",
      },
      {
        text: "A series LCR circuit with L = 5.0 H, C = 80 μF, and R = 40 Ω is connected to a variable frequency 230 V source. What is the resonant angular frequency ω_0?",
        options: [
          "50 rad/s",
          "25 rad/s",
          "100 rad/s",
          "10 rad/s",
        ],
        correct: "A",
        topic: "Series LCR & Resonance",
        explanation:
          "ω_0 = 1/√(LC) = 1/√(5.0 × 80×10^-6) = 1/√(4×10^-4) = 1 / 0.02 = 50 rad/s (NCERT Exercise 7.8a).",
      },
      {
        text: "In the previous circuit (L = 5.0 H, C = 80 μF, R = 40 Ω, V_rms = 230 V), what are the impedance at resonance and the amplitude (peak) of current at resonance?",
        options: [
          "Z = 40 Ω; i_m = 5.75 A",
          "Z = 40 Ω; i_m = 8.13 A",
          "Z = 0 Ω; i_m = ∞",
          "Z = 80 Ω; i_m = 4.06 A",
        ],
        correct: "B",
        topic: "Series LCR & Resonance",
        explanation:
          "At resonance Z = R = 40 Ω. I_rms = 230 / 40 = 5.75 A; amplitude i_m = √2 × 5.75 ≈ 8.13 A (NCERT Exercise 7.8b).",
      },
      {
        text: "In radio/TV tuning, how do we select one particular broadcasting station from many signals picked up by the antenna?",
        options: [
          "By removing the inductor",
          "By varying the capacitance C of the tuning circuit so its resonant frequency ω_0 = 1/√(LC) matches the desired station's frequency, maximising its current amplitude",
          "By stepping up the antenna voltage with a dc battery",
          "By increasing R to infinity",
        ],
        correct: "B",
        topic: "Series LCR & Resonance",
        explanation:
          "Tuning varies C to match ω_0 = 1/√(LC) to the station's carrier frequency so current for that frequency peaks sharply (NCERT Section 7.6.2).",
      },
      {
        text: "In a series LCR circuit driven by v = v_m sin(ωt), the average power dissipated over a cycle is P = V I cosφ. What is cosφ called, and what is its value at resonance?",
        options: [
          "Quality factor; 0",
          "Power factor; 1 (giving maximum power dissipation P = I^2 R)",
          "Reactance; 0.5",
          "Impedance; R",
        ],
        correct: "B",
        topic: "AC Power & Power Factor",
        explanation:
          "cosφ = R/Z is the power factor; at resonance Z = R, so cosφ = 1 and P = I^2 R is maximum.",
      },
      {
        text: "What is 'wattless current'?",
        options: [
          "Current in a pure resistor",
          "Current flowing in a purely inductive or purely capacitive circuit (or the perpendicular component I_q), where φ = ±π/2 so cosφ = 0 and average power dissipated is zero",
          "Zero current",
          "Direct current from a battery",
        ],
        correct: "B",
        topic: "AC Power & Power Factor",
        explanation:
          "When φ = ±π/2, current flows without dissipating any average power (P = VI cos(π/2) = 0), hence called wattless current.",
      },
      {
        text: "Which statement about power consumed in an ac circuit is ALWAYS true?",
        options: [
          "Power consumed can be negative",
          "Power consumed in an ac circuit is never negative",
          "Power is always zero",
          "Power depends only on L and C",
        ],
        correct: "B",
        topic: "AC Power & Power Factor",
        explanation:
          "Points to Ponder #3 (NCERT Ch 7): Average power P = I^2 R ≥ 0 is never negative.",
      },
      {
        text: "In a series LCR circuit with L = 1.00 mH and C = 1.00 nF driven by v_m = 100 V, what is the resonant angular frequency ω_0, and how does peak current compare for R = 100 Ω vs R = 200 Ω?",
        options: [
          "ω_0 = 10^6 rad/s; peak current for 100 Ω (1.0 A) is twice that for 200 Ω (0.5 A)",
          "ω_0 = 10^3 rad/s; peak current is the same for both",
          "ω_0 = 10^6 rad/s; peak current for 200 Ω is twice that for 100 Ω",
          "ω_0 = 10^9 rad/s; peak current is zero",
        ],
        correct: "A",
        topic: "Series LCR & Resonance",
        explanation:
          "ω_0 = 1/√(10^-3 × 10^-9) = 10^6 rad/s. At resonance i_m = v_m / R, so 100 Ω gives 1.0 A and 200 Ω gives 0.5 A (Fig. 7.14).",
      },
      {
        text: "Which of the following is NOT one of the four energy loss mechanisms in real transformers listed in NCERT Section 7.8?",
        options: [
          "Flux leakage",
          "Resistance of the windings (I^2 R)",
          "Eddy currents and hysteresis",
          "Photoelectric emission from the iron core",
        ],
        correct: "D",
        topic: "Transformers & Transmission",
        explanation:
          "The four losses in real transformers are flux leakage, winding resistance, eddy currents, and hysteresis.",
      },
      {
        text: "Why is a soft-iron core used in transformers and wound with laminations?",
        options: [
          "Soft iron has low hysteresis loss and high permeability, and laminating reduces eddy current losses",
          "Soft iron is an electrical insulator",
          "Soft iron has high hysteresis loss",
          "Laminations increase eddy currents",
        ],
        correct: "A",
        topic: "Transformers & Transmission",
        explanation:
          "Soft iron provides strong flux linkage with low hysteresis loss, while laminations cut down eddy current heating.",
      },
      {
        text: "An ideal step-up transformer has N_p = 500, N_s = 2500. If primary input is 220 V ac, what is the secondary output voltage?",
        options: [
          "44 V",
          "1100 V",
          "2200 V",
          "550 V",
        ],
        correct: "B",
        topic: "Transformers & Transmission",
        explanation:
          "V_s = (N_s / N_p) V_p = (2500 / 500) × 220 = 5 × 220 = 1100 V.",
      },
      {
        text: "What is the dimensional formula of Quality factor Q and Power factor cosφ?",
        options: [
          "[T^-1] for both",
          "Both are dimensionless",
          "[M L^2 T^-3 A^-2]",
          "[A]",
        ],
        correct: "B",
        topic: "AC Power & Power Factor",
        explanation:
          "Both Q = ω_0 L / R and power factor cosφ are dimensionless (Table p. 198).",
      },
      {
        text: "Who championed alternating current over Thomas Edison's direct current and enlisted Nikola Tesla to develop ac motors and high-tension transmission?",
        options: [
          "Michael Faraday",
          "George Westinghouse",
          "Gustav Kirchhoff",
          "Heinrich Lenz",
        ],
        correct: "B",
        topic: "RMS Values, Phasors & Pure R, L, C",
        explanation:
          "George Westinghouse (1846–1914) championed ac power and worked with Tesla to pioneer ac transmission (NCERT p. 179).",
      },
      {
        text: "In a series LCR circuit, the power rating of an element used in ac circuits refers to its:",
        options: [
          "Peak instantaneous power",
          "Average power rating",
          "Wattless power",
          "Reactive power",
        ],
        correct: "B",
        topic: "AC Power & Power Factor",
        explanation:
          "Points to Ponder #2 (NCERT Ch 7): Power rating of an ac element refers to its average power rating.",
      },
      {
        text: "If an ac voltage v = 141.4 sin(100π t) V is applied across a pure 50 Ω resistor, what is the rms current and frequency?",
        options: [
          "2 A; 50 Hz",
          "2.83 A; 100 Hz",
          "2 A; 100 Hz",
          "1.41 A; 50 Hz",
        ],
        correct: "A",
        topic: "RMS Values, Phasors & Pure R, L, C",
        explanation:
          "V_rms = 141.4 / √2 = 100 V => I_rms = 100 / 50 = 2 A. ω = 100π = 2πν => ν = 50 Hz.",
      },
      {
        text: "In a series LCR circuit, R = 10 Ω, X_L = 20 Ω, X_C = 20 Ω. What is the impedance Z and phase angle φ?",
        options: [
          "Z = 50 Ω; φ = 45°",
          "Z = 10 Ω; φ = 0° (at resonance)",
          "Z = 30 Ω; φ = 90°",
          "Z = 10 Ω; φ = -90°",
        ],
        correct: "B",
        topic: "Series LCR & Resonance",
        explanation:
          "Since X_L = X_C, Z = √(10^2 + 0^2) = 10 Ω and tanφ = 0 => φ = 0°.",
      },
      {
        text: "Why is a capacitor of appropriate value connected in parallel with an inductive load in power distribution?",
        options: [
          "To reduce voltage to zero",
          "To supply leading wattless current that cancels the lagging wattless current, raising power factor towards 1 and reducing I^2 R line losses",
          "To convert ac to dc",
          "To increase impedance Z",
        ],
        correct: "B",
        topic: "AC Power & Power Factor",
        explanation:
          "Power factor correction uses a parallel capacitor to cancel reactive/wattless current (NCERT Example 7.7b).",
      },
      {
        text: "In a transformer, the three assumptions used to derive V_s / V_p = N_s / N_p are: (i) negligible primary resistance and current, (ii) same flux links both coils, and (iii):",
        options: [
          "Secondary current is small (open/light load)",
          "Primary and secondary have equal turns",
          "Core is made of plastic",
          "Input is dc",
        ],
        correct: "A",
        topic: "Transformers & Transmission",
        explanation:
          "NCERT Section 7.8 lists: (i) small primary resistance/current, (ii) negligible flux leakage, and (iii) small secondary current.",
      },
    ]
  ),
];
