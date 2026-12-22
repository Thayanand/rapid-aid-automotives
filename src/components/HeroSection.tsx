import { motion } from "framer-motion";
import { Shield, Radio, Activity, Clock } from "lucide-react";

const features = [
  { icon: Shield, label: "AI Detection", desc: "Multi-sensor fusion accident detection in <100ms" },
  { icon: Radio, label: "Instant Alert", desc: "Hospital notification within 3 seconds of impact" },
  { icon: Activity, label: "Injury Assessment", desc: "Severity classification via cabin camera AI" },
  { icon: Clock, label: "ETA Routing", desc: "Real-time ambulance dispatch & arrival estimation" },
];

const HeroSection = () => (
  <section className="relative min-h-screen flex items-center justify-center overflow-hidden bg-monitor grid-monitor">
    {/* Scan line effect */}
    <div className="absolute inset-0 pointer-events-none overflow-hidden">
      <div className="absolute left-0 right-0 h-px bg-emergency-red/20 animate-pulse-emergency" style={{ top: '30%' }} />
    </div>

    <div className="relative z-10 max-w-5xl mx-auto px-6 text-center">
      <motion.div
        initial={{ opacity: 0, y: 30 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8 }}
      >
        <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full border border-emergency-red/30 bg-emergency-red/10 mb-8">
          <span className="h-2 w-2 rounded-full bg-emergency-red animate-pulse-emergency" />
          <span className="text-sm font-mono text-emergency-red tracking-wider uppercase">
            Technical Specification v2.0
          </span>
        </div>

        <h1 className="text-5xl md:text-7xl lg:text-8xl font-display leading-[0.9] mb-6">
          <span className="text-monitor-text">CRASH</span>
          <br />
          <span className="text-gradient-emergency">GUARDIAN</span>
        </h1>

        <p className="text-lg md:text-xl text-monitor-text/60 max-w-2xl mx-auto mb-12 font-light">
          AI-powered dashcam accident detection & autonomous hospital notification system.
          From impact to emergency response in under 10 seconds.
        </p>

        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 max-w-3xl mx-auto">
          {features.map((f, i) => (
            <motion.div
              key={f.label}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.3 + i * 0.1, duration: 0.5 }}
              className="p-4 rounded-lg border border-monitor-grid bg-monitor-bg/80 backdrop-blur text-left"
            >
              <f.icon className="h-5 w-5 text-emergency-red mb-2" />
              <p className="text-sm font-semibold text-monitor-text">{f.label}</p>
              <p className="text-xs text-monitor-text/50 mt-1">{f.desc}</p>
            </motion.div>
          ))}
        </div>
      </motion.div>
    </div>

    {/* Bottom gradient fade */}
    <div className="absolute bottom-0 left-0 right-0 h-32 bg-gradient-to-t from-background to-transparent" />
  </section>
);

export default HeroSection;
