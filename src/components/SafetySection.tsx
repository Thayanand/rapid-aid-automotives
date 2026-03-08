import { motion } from "framer-motion";
import { ShieldAlert, Eye, Scale, Zap } from "lucide-react";

const considerations = [
  {
    icon: ShieldAlert,
    title: "False Positive Mitigation",
    items: [
      "Two-stage confirmation: sensor detection + visual verification required",
      "Occupant override: 15-second cancellation window before alert transmission",
      "Graduated response: low-confidence events trigger driver check-in, not hospital alert",
      "Continuous learning: false positives feed back into model retraining pipeline",
    ],
  },
  {
    icon: Eye,
    title: "Privacy by Design",
    items: [
      "All AI inference runs on-device — no video ever leaves the dashcam",
      "Only metadata transmitted: severity label, GPS coordinates, vehicle count",
      "Cabin camera images processed locally and immediately discarded",
      "GDPR Article 25 compliant: data minimization by architecture",
      "User-controlled data sharing preferences via companion app",
    ],
  },
  {
    icon: Scale,
    title: "Legal & Regulatory",
    items: [
      "Compliant with EU eCall regulation (2018/858) emergency calling standards",
      "HIPAA-ready data handling for US hospital integration",
      "Digital evidence chain-of-custody for insurance & law enforcement",
      "Liability framework: system is advisory — does not replace 911/112 calls",
    ],
  },
  {
    icon: Zap,
    title: "Reliability Engineering",
    items: [
      "Supercapacitor backup: 60 seconds of operation after total power loss",
      "Redundant communication: automatic failover 4G → LoRa → Bluetooth mesh",
      "Watchdog timer: automatic system restart on software fault",
      "ASIL-B automotive safety integrity level for all critical paths",
    ],
  },
];

const SafetySection = () => (
  <section className="py-24 px-6">
    <div className="max-w-5xl mx-auto">
      <motion.div
        initial={{ opacity: 0 }}
        whileInView={{ opacity: 1 }}
        viewport={{ once: true }}
        className="mb-16"
      >
        <span className="text-sm font-mono text-emergency-blue tracking-wider uppercase">
          Safety & Privacy
        </span>
        <h2 className="text-4xl md:text-5xl font-display mt-3 text-foreground">
          Considerations
        </h2>
        <p className="text-muted-foreground mt-4 max-w-xl">
          A life-saving system demands the highest standards of reliability, privacy, and ethical design.
        </p>
      </motion.div>

      <div className="grid md:grid-cols-2 gap-6">
        {considerations.map((c, i) => (
          <motion.div
            key={c.title}
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: i * 0.1 }}
            className="rounded-xl border border-border bg-card p-6"
          >
            <div className="flex items-center gap-3 mb-4">
              <c.icon className="h-5 w-5 text-emergency-blue" />
              <h3 className="font-semibold text-foreground">{c.title}</h3>
            </div>
            <ul className="space-y-2">
              {c.items.map((item, j) => (
                <li key={j} className="flex items-start gap-2 text-sm text-muted-foreground">
                  <span className="mt-1.5 h-1.5 w-1.5 rounded-full bg-emergency-blue/50 shrink-0" />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </motion.div>
        ))}
      </div>
    </div>
  </section>
);

export default SafetySection;
