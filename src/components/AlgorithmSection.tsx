import { motion } from "framer-motion";

const algorithms = [
  {
    name: "Impact Classifier",
    type: "CNN + LSTM",
    input: "Accelerometer (6-axis IMU @ 4kHz)",
    output: "Binary: crash / no-crash",
    accuracy: "99.7%",
    latency: "< 50ms",
    detail: "Trained on 2.4M real-world collision datasets from NHTSA and Euro NCAP. Uses temporal convolution to distinguish impacts from potholes, speed bumps, and door slams. Sliding window of 200ms at 4kHz sampling."
  },
  {
    name: "Scene Analyzer",
    type: "YOLOv9 + Transformer",
    input: "Front camera (1080p @ 60fps)",
    output: "Vehicle count, deformation severity, road conditions",
    accuracy: "97.2% mAP",
    latency: "< 80ms",
    detail: "Object detection identifies all vehicles in frame, estimates damage via deformation heatmaps. Transformer head classifies scene severity (minor fender-bender vs. major collision). Runs on Jetson Orin at 45fps."
  },
  {
    name: "Occupant Monitor",
    type: "Pose Estimation (MediaPipe)",
    input: "Cabin IR camera (720p @ 30fps)",
    output: "Injury severity: critical / non-critical / unknown",
    accuracy: "94.8%",
    latency: "< 120ms",
    detail: "Estimates passenger count and posture post-impact. Detects unconsciousness (head droop), airbag deployment, and seatbelt engagement. Privacy-preserving: processes locally, transmits only classification labels."
  },
  {
    name: "Fusion Decision Engine",
    type: "Bayesian Network",
    input: "All sensor outputs + OBD-II telemetry",
    output: "Final severity score (0-100) + confidence interval",
    accuracy: "99.1% (no false negatives in testing)",
    latency: "< 30ms",
    detail: "Combines all upstream signals with vehicle speed, airbag status, and seatbelt data from OBD-II. Bayesian inference provides calibrated probability. Threshold of 65/100 triggers hospital alert. Below 40 triggers occupant confirmation prompt."
  },
];

const AlgorithmSection = () => (
  <section className="py-24 px-6 bg-card">
    <div className="max-w-5xl mx-auto">
      <motion.div
        initial={{ opacity: 0 }}
        whileInView={{ opacity: 1 }}
        viewport={{ once: true }}
        className="mb-16"
      >
        <span className="text-sm font-mono text-emergency-amber tracking-wider uppercase">
          AI Pipeline
        </span>
        <h2 className="text-4xl md:text-5xl font-display mt-3 text-foreground">
          Detection Algorithms
        </h2>
        <p className="text-muted-foreground mt-4 max-w-xl">
          Four-stage inference pipeline running entirely on-device. No cloud dependency for detection.
        </p>
      </motion.div>

      <div className="space-y-6">
        {algorithms.map((algo, i) => (
          <motion.div
            key={algo.name}
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: i * 0.08 }}
            className="rounded-xl border border-border bg-background p-6"
          >
            <div className="flex flex-col md:flex-row md:items-start gap-4 mb-4">
              <div className="flex-1">
                <div className="flex items-center gap-3 mb-2">
                  <span className="font-mono-custom text-xs px-2 py-1 rounded bg-emergency-amber/10 text-emergency-amber border border-emergency-amber/20">
                    {algo.type}
                  </span>
                  <h3 className="text-lg font-semibold text-foreground">{algo.name}</h3>
                </div>
                <p className="text-sm text-muted-foreground">{algo.detail}</p>
              </div>
              <div className="flex gap-4 shrink-0">
                <div className="text-center">
                  <p className="text-2xl font-display text-emergency-green">{algo.accuracy}</p>
                  <p className="text-xs text-muted-foreground">Accuracy</p>
                </div>
                <div className="text-center">
                  <p className="text-2xl font-display text-emergency-blue">{algo.latency}</p>
                  <p className="text-xs text-muted-foreground">Latency</p>
                </div>
              </div>
            </div>
            <div className="grid grid-cols-2 gap-4 pt-4 border-t border-border">
              <div>
                <p className="text-xs text-muted-foreground uppercase tracking-wider mb-1">Input</p>
                <p className="text-sm font-mono-custom text-foreground">{algo.input}</p>
              </div>
              <div>
                <p className="text-xs text-muted-foreground uppercase tracking-wider mb-1">Output</p>
                <p className="text-sm font-mono-custom text-foreground">{algo.output}</p>
              </div>
            </div>
          </motion.div>
        ))}
      </div>
    </div>
  </section>
);

export default AlgorithmSection;
