import { motion } from "framer-motion";
import { CheckCircle } from "lucide-react";

const phases = [
  {
    phase: "Phase 1",
    title: "Research & Prototyping",
    duration: "Months 1-4",
    tasks: [
      "IMU crash detection model training (NHTSA dataset)",
      "Camera-based scene analysis prototype",
      "Hospital communication protocol design",
      "Privacy impact assessment & legal review",
    ],
  },
  {
    phase: "Phase 2",
    title: "Hardware Integration",
    duration: "Months 5-8",
    tasks: [
      "Custom PCB design for dashcam unit",
      "Jetson Orin Nano integration & thermal testing",
      "Multi-band communication module (4G/5G/LoRa)",
      "Supercapacitor backup power system",
    ],
  },
  {
    phase: "Phase 3",
    title: "Cloud & Hospital Systems",
    duration: "Months 9-12",
    tasks: [
      "Edge node deployment (AWS Wavelength / Azure Edge)",
      "Hospital reception terminal software",
      "Emergency services CAD integration",
      "End-to-end encryption & compliance audit",
    ],
  },
  {
    phase: "Phase 4",
    title: "Testing & Certification",
    duration: "Months 13-16",
    tasks: [
      "Controlled crash testing (IIHS partnership)",
      "False positive / negative analysis at scale",
      "FCC / CE certification for hardware",
      "Pilot program with 3 hospital networks",
    ],
  },
  {
    phase: "Phase 5",
    title: "Launch & Scale",
    duration: "Months 17-20",
    tasks: [
      "OEM partnerships for factory installation",
      "Aftermarket retail launch",
      "National hospital network onboarding",
      "Continuous model retraining pipeline",
    ],
  },
];

const TimelineSection = () => (
  <section className="py-24 px-6 bg-card">
    <div className="max-w-5xl mx-auto">
      <motion.div
        initial={{ opacity: 0 }}
        whileInView={{ opacity: 1 }}
        viewport={{ once: true }}
        className="mb-16"
      >
        <span className="text-sm font-mono text-emergency-green tracking-wider uppercase">
          Implementation Plan
        </span>
        <h2 className="text-4xl md:text-5xl font-display mt-3 text-foreground">
          20-Month Timeline
        </h2>
      </motion.div>

      <div className="relative">
        {/* Vertical line */}
        <div className="absolute left-[19px] top-0 bottom-0 w-px bg-border hidden md:block" />

        <div className="space-y-8">
          {phases.map((phase, i) => (
            <motion.div
              key={phase.phase}
              initial={{ opacity: 0, x: -20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.1 }}
              className="flex gap-6"
            >
              <div className="hidden md:flex flex-col items-center">
                <div className="h-10 w-10 rounded-full border-2 border-emergency-green bg-card flex items-center justify-center shrink-0">
                  <span className="text-xs font-bold text-emergency-green">{i + 1}</span>
                </div>
              </div>
              <div className="flex-1 rounded-xl border border-border bg-background p-6">
                <div className="flex flex-col md:flex-row md:items-center gap-2 mb-3">
                  <span className="text-xs font-mono px-2 py-1 rounded bg-emergency-green/10 text-emergency-green border border-emergency-green/20 w-fit">
                    {phase.duration}
                  </span>
                  <h3 className="text-lg font-semibold text-foreground">
                    {phase.phase}: {phase.title}
                  </h3>
                </div>
                <ul className="space-y-2">
                  {phase.tasks.map((task, j) => (
                    <li key={j} className="flex items-start gap-2 text-sm text-muted-foreground">
                      <CheckCircle className="h-4 w-4 text-emergency-green/50 shrink-0 mt-0.5" />
                      <span>{task}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </div>
  </section>
);

export default TimelineSection;
