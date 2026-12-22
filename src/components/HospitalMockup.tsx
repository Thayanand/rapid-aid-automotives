import { useState, useEffect, useCallback } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { AlertTriangle, MapPin, Clock, Users, Heart, Volume2, VolumeX, Navigation } from "lucide-react";

interface AccidentAlert {
  id: string;
  timestamp: Date;
  location: { lat: number; lng: number; address: string };
  vehicleCount: number;
  severity: "critical" | "non-critical" | "unknown";
  eta: number; // minutes
  confidence: number;
  details: string;
}

const mockAlerts: AccidentAlert[] = [
  {
    id: "CG-2026-00847",
    timestamp: new Date(),
    location: { lat: 34.0522, lng: -118.2437, address: "I-405 S at Wilshire Blvd, Los Angeles, CA" },
    vehicleCount: 3,
    severity: "critical",
    eta: 7,
    confidence: 98.2,
    details: "Multi-vehicle collision. High-speed impact detected. Airbag deployment confirmed in 2 vehicles. 1 occupant unresponsive.",
  },
  {
    id: "CG-2026-00846",
    timestamp: new Date(Date.now() - 180000),
    location: { lat: 34.0195, lng: -118.4912, address: "Santa Monica Blvd & 26th St, Santa Monica, CA" },
    vehicleCount: 2,
    severity: "non-critical",
    eta: 12,
    confidence: 95.7,
    details: "Two-vehicle fender bender at intersection. Low-speed impact. Both occupants responsive and alert.",
  },
];

const severityConfig = {
  critical: { label: "CRITICAL", color: "text-emergency-red", bg: "bg-emergency-red/10", border: "border-emergency-red/30", dot: "bg-emergency-red" },
  "non-critical": { label: "NON-CRITICAL", color: "text-emergency-amber", bg: "bg-emergency-amber/10", border: "border-emergency-amber/30", dot: "bg-emergency-amber" },
  unknown: { label: "UNKNOWN", color: "text-muted-foreground", bg: "bg-muted", border: "border-border", dot: "bg-muted-foreground" },
};

const HospitalMockup = () => {
  const [alerts, setAlerts] = useState<AccidentAlert[]>(mockAlerts);
  const [activeAlert, setActiveAlert] = useState<AccidentAlert>(mockAlerts[0]);
  const [alarmActive, setAlarmActive] = useState(true);
  const [countdown, setCountdown] = useState(10);
  const [currentTime, setCurrentTime] = useState(new Date());

  useEffect(() => {
    const t = setInterval(() => setCurrentTime(new Date()), 1000);
    return () => clearInterval(t);
  }, []);

  useEffect(() => {
    if (alarmActive && countdown > 0) {
      const t = setTimeout(() => setCountdown(c => c - 1), 1000);
      return () => clearTimeout(t);
    }
    if (countdown === 0) setAlarmActive(false);
  }, [alarmActive, countdown]);

  const dismissAlarm = useCallback(() => {
    setAlarmActive(false);
    setCountdown(0);
  }, []);

  const sev = severityConfig[activeAlert.severity];

  return (
    <section className="py-24 px-6">
      <div className="max-w-6xl mx-auto">
        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          className="mb-12"
        >
          <span className="text-sm font-mono text-emergency-red tracking-wider uppercase">
            Hospital Interface
          </span>
          <h2 className="text-4xl md:text-5xl font-display mt-3 text-foreground">
            Reception Monitor
          </h2>
          <p className="text-muted-foreground mt-4 max-w-xl">
            Interactive mockup of the hospital reception display. This is what staff see when an alert arrives.
          </p>
        </motion.div>

        {/* Monitor Frame */}
        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true }}
          className="rounded-2xl border-2 border-monitor-grid bg-monitor overflow-hidden shadow-2xl"
        >
          {/* Top bar */}
          <div className="flex items-center justify-between px-6 py-3 border-b border-monitor-grid">
            <div className="flex items-center gap-3">
              <div className="flex gap-1.5">
                <span className="h-3 w-3 rounded-full bg-emergency-red" />
                <span className="h-3 w-3 rounded-full bg-emergency-amber" />
                <span className="h-3 w-3 rounded-full bg-emergency-green" />
              </div>
              <span className="font-mono text-xs text-monitor-text/50">
                CRASHGUARDIAN — Hospital Reception Terminal
              </span>
            </div>
            <span className="font-mono text-xs text-monitor-text/50">
              {currentTime.toLocaleTimeString()} — {currentTime.toLocaleDateString()}
            </span>
          </div>

          {/* Alarm Banner */}
          <AnimatePresence>
            {alarmActive && (
              <motion.div
                initial={{ height: 0 }}
                animate={{ height: "auto" }}
                exit={{ height: 0 }}
                className="overflow-hidden"
              >
                <div className="bg-emergency-red/20 border-b border-emergency-red/30 px-6 py-4 flex items-center justify-between animate-pulse-emergency">
                  <div className="flex items-center gap-3">
                    <AlertTriangle className="h-6 w-6 text-emergency-red" />
                    <div>
                      <p className="text-emergency-red font-bold text-lg">INCOMING ACCIDENT ALERT</p>
                      <p className="text-emergency-red/70 text-sm font-mono">
                        Audio alarm: {countdown}s remaining
                      </p>
                    </div>
                  </div>
                  <button
                    onClick={dismissAlarm}
                    className="px-4 py-2 rounded-lg bg-emergency-red text-primary-foreground font-semibold text-sm hover:bg-emergency-red/90 transition-colors flex items-center gap-2"
                  >
                    <VolumeX className="h-4 w-4" />
                    Acknowledge
                  </button>
                </div>
              </motion.div>
            )}
          </AnimatePresence>

          <div className="grid md:grid-cols-[280px_1fr] min-h-[500px]">
            {/* Sidebar — Alert List */}
            <div className="border-r border-monitor-grid p-4 space-y-2">
              <p className="text-xs font-mono text-monitor-text/40 uppercase tracking-wider mb-3">
                Active Alerts ({alerts.length})
              </p>
              {alerts.map(alert => {
                const s = severityConfig[alert.severity];
                const isActive = alert.id === activeAlert.id;
                return (
                  <button
                    key={alert.id}
                    onClick={() => setActiveAlert(alert)}
                    className={`w-full text-left p-3 rounded-lg border transition-all ${
                      isActive
                        ? `${s.border} ${s.bg} ring-1 ring-inset ${s.border}`
                        : "border-monitor-grid hover:border-monitor-text/20"
                    }`}
                  >
                    <div className="flex items-center gap-2 mb-1">
                      <span className={`h-2 w-2 rounded-full ${s.dot} ${alert.severity === 'critical' ? 'animate-pulse-emergency' : ''}`} />
                      <span className={`text-xs font-mono ${s.color}`}>{s.label}</span>
                    </div>
                    <p className="text-sm text-monitor-text font-medium truncate">{alert.id}</p>
                    <p className="text-xs text-monitor-text/40 truncate mt-1">{alert.location.address}</p>
                  </button>
                );
              })}
            </div>

            {/* Main Content */}
            <div className="p-6 grid-monitor">
              {/* Header Stats */}
              <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-6">
                <StatCard
                  icon={Users}
                  label="Vehicles"
                  value={String(activeAlert.vehicleCount)}
                  color="text-emergency-blue"
                />
                <StatCard
                  icon={Heart}
                  label="Severity"
                  value={sev.label}
                  color={sev.color}
                />
                <StatCard
                  icon={Clock}
                  label="ETA"
                  value={`${activeAlert.eta} min`}
                  color="text-emergency-amber"
                />
                <StatCard
                  icon={Navigation}
                  label="Confidence"
                  value={`${activeAlert.confidence}%`}
                  color="text-emergency-green"
                />
              </div>

              {/* Alert Details */}
              <div className="rounded-lg border border-monitor-grid bg-monitor-bg/80 p-5 mb-6">
                <div className="flex items-start justify-between mb-4">
                  <div>
                    <p className="text-monitor-text font-bold text-xl">{activeAlert.id}</p>
                    <p className="text-monitor-text/40 text-sm font-mono">
                      {activeAlert.timestamp.toLocaleString()}
                    </p>
                  </div>
                  <div className={`px-3 py-1 rounded-full ${sev.bg} ${sev.border} border`}>
                    <span className={`text-sm font-bold ${sev.color}`}>{sev.label}</span>
                  </div>
                </div>
                <p className="text-monitor-text/70 text-sm leading-relaxed">{activeAlert.details}</p>
              </div>

              {/* Location */}
              <div className="rounded-lg border border-monitor-grid bg-monitor-bg/80 p-5">
                <div className="flex items-center gap-2 mb-3">
                  <MapPin className="h-4 w-4 text-emergency-red" />
                  <p className="text-sm font-semibold text-monitor-text">Accident Location</p>
                </div>
                <p className="text-sm text-monitor-text/70 mb-2">{activeAlert.location.address}</p>
                <div className="flex gap-4 font-mono text-xs text-monitor-text/40">
                  <span>LAT: {activeAlert.location.lat.toFixed(4)}</span>
                  <span>LNG: {activeAlert.location.lng.toFixed(4)}</span>
                </div>
                {/* Map placeholder */}
                <div className="mt-4 h-40 rounded-lg border border-monitor-grid bg-monitor-bg flex items-center justify-center">
                  <div className="text-center">
                    <MapPin className="h-8 w-8 text-emergency-red mx-auto mb-2 animate-pulse-emergency" />
                    <p className="text-xs text-monitor-text/30 font-mono">
                      GPS: {activeAlert.location.lat.toFixed(4)}, {activeAlert.location.lng.toFixed(4)}
                    </p>
                    <p className="text-xs text-monitor-text/20 font-mono mt-1">
                      Map integration via Google Maps / Mapbox API
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
};

const StatCard = ({ icon: Icon, label, value, color }: { icon: any; label: string; value: string; color: string }) => (
  <div className="rounded-lg border border-monitor-grid bg-monitor-bg/80 p-4">
    <Icon className={`h-4 w-4 ${color} mb-2`} />
    <p className={`text-2xl font-display ${color}`}>{value}</p>
    <p className="text-xs text-monitor-text/40 uppercase tracking-wider">{label}</p>
  </div>
);

export default HospitalMockup;
