import { motion } from "framer-motion";
import { Cpu, Camera, Wifi, Battery, Server, Lock } from "lucide-react";

const layers = [
  {
    title: "Edge Layer — Dashcam Unit",
    icon: Camera,
    color: "text-emergency-red",
    border: "border-emergency-red/20",
    items: [
      { icon: Cpu, text: "NVIDIA Jetson Orin Nano — 40 TOPS AI inference" },
      { text: "6-axis IMU (accelerometer + gyroscope) — ±200g range" },
      { text: "Wide-angle camera — 170° FOV, 1080p60 HDR" },
      { text: "Cabin-facing IR camera — occupant monitoring" },
      { text: "GNSS module — GPS/GLONASS/Galileo, 2.5m accuracy" },
      { text: "OBD-II interface — vehicle telemetry (speed, ABS, airbag)" },
    ],
  },
  {
    title: "Communication Layer",
    icon: Wifi,
    color: "text-emergency-blue",
    border: "border-emergency-blue/20",
    items: [
      { text: "4G/5G cellular modem — primary uplink" },
      { text: "C-V2X (Cellular Vehicle-to-Everything) — direct vehicle comms" },
      { text: "LoRa fallback — 15km range for rural dead zones" },
      { text: "Protocol: MQTT over TLS 1.3 — QoS Level 2 (exactly-once)" },
      { text: "Message payload: Protocol Buffers — <500 bytes per alert" },
    ],
  },
  {
    title: "Cloud Orchestration",
    icon: Server,
    color: "text-emergency-amber",
    border: "border-emergency-amber/20",
    items: [
      { text: "Regional edge nodes — <50ms latency to hospitals" },
      { text: "Hospital registry API — real-time bed/trauma capacity" },
      { text: "Ambulance dispatch integration — CAD systems" },
      { text: "Routing engine — ETA calculation with traffic data" },
      { text: "Redundant failover — 99.999% uptime SLA" },
    ],
  },
  {
    title: "Security & Compliance",
    icon: Lock,
    color: "text-emergency-green",
    border: "border-emergency-green/20",
    items: [
      { text: "End-to-end encryption — AES-256-GCM" },
      { text: "HIPAA / GDPR compliant data handling" },
      { text: "Digital signatures — tamper-proof incident logs" },
      { text: "Automatic data purge — 72h unless flagged" },
    ],
  },
];

const ArchitectureSection = () => (
  <section className="py-24 px-6">
    <div className="max-w-5xl mx-auto">
      <motion.div
        initial={{ opacity: 0 }}
        whileInView={{ opacity: 1 }}
        viewport={{ once: true }}
        className="mb-16"
      >
        <span className="text-sm font-mono text-emergency-red tracking-wider uppercase">
          System Architecture
        </span>
        <h2 className="text-4xl md:text-5xl font-display mt-3 text-foreground">
          Four-Layer Stack
        </h2>
        <p className="text-muted-foreground mt-4 max-w-xl">
          From edge detection to hospital display — every millisecond is engineered for reliability.
        </p>
      </motion.div>

      <div className="space-y-6">
        {layers.map((layer, i) => (
          <motion.div
            key={layer.title}
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ delay: i * 0.1 }}
            className={`rounded-xl border ${layer.border} bg-card p-6`}
          >
            <div className="flex items-center gap-3 mb-4">
              <div className={`p-2 rounded-lg bg-card border ${layer.border}`}>
                <layer.icon className={`h-5 w-5 ${layer.color}`} />
              </div>
              <h3 className="text-lg font-semibold text-foreground">{layer.title}</h3>
            </div>
            <ul className="grid md:grid-cols-2 gap-2">
              {layer.items.map((item, j) => (
                <li key={j} className="flex items-start gap-2 text-sm text-muted-foreground">
                  <span className={`mt-1.5 h-1.5 w-1.5 rounded-full shrink-0 ${layer.color.replace('text-', 'bg-')}`} />
                  <span className="font-mono-custom text-xs">{item.text}</span>
                </li>
              ))}
            </ul>
          </motion.div>
        ))}
      </div>

      {/* Connection arrows */}
      <div className="flex justify-center my-2">
        <div className="flex flex-col items-center gap-0">
          {[0, 1, 2].map(i => (
            <div key={i} className="w-px h-6 bg-border" />
          ))}
        </div>
      </div>
    </div>
  </section>
);

export default ArchitectureSection;
