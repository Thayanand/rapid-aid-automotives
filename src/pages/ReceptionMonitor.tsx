import { useState, useEffect, useCallback, useRef } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  AlertTriangle,
  MapPin,
  Clock,
  Users,
  Heart,
  VolumeX,
  Navigation,
  Hospital,
  Car,
  Phone,
  Activity,
} from "lucide-react";

interface AccidentAlert {
  id: string;
  timestamp: Date;
  location: { lat: number; lng: number; address: string };
  hospital: { lat: number; lng: number; name: string; address: string };
  vehicleCount: number;
  severity: "critical" | "non-critical" | "unknown";
  eta: number;
  confidence: number;
  details: string;
  distance: string;
}

const mockAlerts: AccidentAlert[] = [
  {
    id: "CG-2026-00847",
    timestamp: new Date(),
    location: {
      lat: 34.0522,
      lng: -118.2437,
      address: "I-405 S at Wilshire Blvd, Los Angeles, CA",
    },
    hospital: {
      lat: 34.0653,
      lng: -118.2578,
      name: "Cedars-Sinai Medical Center",
      address: "8700 Beverly Blvd, Los Angeles, CA 90048",
    },
    vehicleCount: 3,
    severity: "critical",
    eta: 7,
    confidence: 98.2,
    details:
      "Multi-vehicle collision. High-speed impact detected. Airbag deployment confirmed in 2 vehicles. 1 occupant unresponsive.",
    distance: "4.2 km",
  },
  {
    id: "CG-2026-00846",
    timestamp: new Date(Date.now() - 180000),
    location: {
      lat: 34.0195,
      lng: -118.4912,
      address: "Santa Monica Blvd & 26th St, Santa Monica, CA",
    },
    hospital: {
      lat: 34.0253,
      lng: -118.4935,
      name: "Santa Monica UCLA Medical Center",
      address: "1250 16th St, Santa Monica, CA 90404",
    },
    vehicleCount: 2,
    severity: "non-critical",
    eta: 12,
    confidence: 95.7,
    details:
      "Two-vehicle fender bender at intersection. Low-speed impact. Both occupants responsive and alert.",
    distance: "1.8 km",
  },
];

const severityConfig = {
  critical: {
    label: "CRITICAL",
    color: "text-emergency-red",
    bg: "bg-emergency-red/10",
    border: "border-emergency-red/30",
    dot: "bg-emergency-red",
  },
  "non-critical": {
    label: "NON-CRITICAL",
    color: "text-emergency-amber",
    bg: "bg-emergency-amber/10",
    border: "border-emergency-amber/30",
    dot: "bg-emergency-amber",
  },
  unknown: {
    label: "UNKNOWN",
    color: "text-monitor-text/60",
    bg: "bg-monitor-grid",
    border: "border-monitor-grid",
    dot: "bg-monitor-text/40",
  },
};

const ReceptionMonitor = () => {
  const [activeAlert, setActiveAlert] = useState<AccidentAlert>(mockAlerts[0]);
  const [alarmActive, setAlarmActive] = useState(true);
  const [countdown, setCountdown] = useState(10);
  const [currentTime, setCurrentTime] = useState(new Date());
  const audioContextRef = useRef<AudioContext | null>(null);
  const alarmIntervalRef = useRef<number | null>(null);

  useEffect(() => {
    const t = setInterval(() => setCurrentTime(new Date()), 1000);
    return () => clearInterval(t);
  }, []);

  // Alarm sound using Web Audio API
  useEffect(() => {
    if (alarmActive) {
      const playBeep = () => {
        try {
          if (!audioContextRef.current) {
            audioContextRef.current = new AudioContext();
          }
          const ctx = audioContextRef.current;
          const osc = ctx.createOscillator();
          const gain = ctx.createGain();
          osc.connect(gain);
          gain.connect(ctx.destination);
          osc.type = "square";
          osc.frequency.setValueAtTime(880, ctx.currentTime);
          osc.frequency.setValueAtTime(660, ctx.currentTime + 0.15);
          gain.gain.setValueAtTime(0.3, ctx.currentTime);
          gain.gain.exponentialRampToValueAtTime(0.01, ctx.currentTime + 0.3);
          osc.start(ctx.currentTime);
          osc.stop(ctx.currentTime + 0.3);
        } catch (e) {
          // Audio may be blocked by browser autoplay policy
        }
      };
      playBeep();
      alarmIntervalRef.current = window.setInterval(playBeep, 1000);
      return () => {
        if (alarmIntervalRef.current) clearInterval(alarmIntervalRef.current);
      };
    } else {
      if (alarmIntervalRef.current) clearInterval(alarmIntervalRef.current);
    }
  }, [alarmActive]);

  useEffect(() => {
    if (alarmActive && countdown > 0) {
      const t = setTimeout(() => setCountdown((c) => c - 1), 1000);
      return () => clearTimeout(t);
    }
    if (countdown === 0) setAlarmActive(false);
  }, [alarmActive, countdown]);

  const dismissAlarm = useCallback(() => {
    setAlarmActive(false);
    setCountdown(0);
    if (alarmIntervalRef.current) clearInterval(alarmIntervalRef.current);
    if (audioContextRef.current) {
      audioContextRef.current.close();
      audioContextRef.current = null;
    }
  }, []);

  const sev = severityConfig[activeAlert.severity];

  return (
    <div className="min-h-screen bg-monitor text-monitor-text font-mono">
      {/* Top Status Bar */}
      <header className="flex items-center justify-between px-6 py-3 border-b border-monitor-grid bg-monitor-bg/80">
        <div className="flex items-center gap-4">
          <div className="flex items-center gap-2">
            <Activity className="h-5 w-5 text-emergency-green animate-pulse" />
            <span className="text-sm font-bold tracking-wider text-monitor-text">
              CRASHGUARDIAN
            </span>
          </div>
          <span className="text-xs text-monitor-text/30">|</span>
          <span className="text-xs text-monitor-text/50">
            Hospital Reception Terminal
          </span>
        </div>
        <div className="flex items-center gap-6">
          <div className="flex items-center gap-2">
            <span className="h-2 w-2 rounded-full bg-emergency-green animate-pulse" />
            <span className="text-xs text-monitor-text/50">SYSTEM ONLINE</span>
          </div>
          <span className="text-sm text-monitor-text/70 tabular-nums">
            {currentTime.toLocaleTimeString()} —{" "}
            {currentTime.toLocaleDateString()}
          </span>
        </div>
      </header>

      {/* Alarm Banner */}
      <AnimatePresence>
        {alarmActive && (
          <motion.div
            initial={{ height: 0 }}
            animate={{ height: "auto" }}
            exit={{ height: 0 }}
            className="overflow-hidden"
          >
            <div className="bg-emergency-red/15 border-b border-emergency-red/30 px-6 py-4 flex items-center justify-between animate-pulse-emergency">
              <div className="flex items-center gap-4">
                <AlertTriangle className="h-7 w-7 text-emergency-red" />
                <div>
                  <p className="text-emergency-red font-bold text-lg tracking-wide">
                    ⚠ INCOMING ACCIDENT ALERT
                  </p>
                  <p className="text-emergency-red/60 text-sm">
                    Audio alarm auto-dismiss in{" "}
                    <span className="font-bold">{countdown}s</span>
                  </p>
                </div>
              </div>
              <button
                onClick={dismissAlarm}
                className="px-5 py-2.5 rounded-lg bg-emergency-red text-white font-bold text-sm hover:bg-emergency-red/90 transition-colors flex items-center gap-2"
              >
                <VolumeX className="h-4 w-4" />
                Acknowledge
              </button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      <div className="flex h-[calc(100vh-53px)]">
        {/* Sidebar — Alert List */}
        <aside className="w-72 border-r border-monitor-grid p-4 space-y-2 overflow-auto flex-shrink-0">
          <p className="text-xs text-monitor-text/30 uppercase tracking-widest mb-4">
            Active Alerts ({mockAlerts.length})
          </p>
          {mockAlerts.map((alert) => {
            const s = severityConfig[alert.severity];
            const isActive = alert.id === activeAlert.id;
            return (
              <button
                key={alert.id}
                onClick={() => {
                  setActiveAlert(alert);
                  setAlarmActive(true);
                  setCountdown(10);
                }}
                className={`w-full text-left p-3 rounded-lg border transition-all ${
                  isActive
                    ? `${s.border} ${s.bg} ring-1 ring-inset ${s.border}`
                    : "border-monitor-grid hover:border-monitor-text/20"
                }`}
              >
                <div className="flex items-center gap-2 mb-1">
                  <span
                    className={`h-2 w-2 rounded-full ${s.dot} ${
                      alert.severity === "critical"
                        ? "animate-pulse-emergency"
                        : ""
                    }`}
                  />
                  <span className={`text-xs font-bold ${s.color}`}>
                    {s.label}
                  </span>
                </div>
                <p className="text-sm text-monitor-text font-medium">
                  {alert.id}
                </p>
                <p className="text-xs text-monitor-text/30 truncate mt-1">
                  {alert.location.address}
                </p>
                <p className="text-xs text-monitor-text/20 mt-1">
                  ETA: {alert.eta} min • {alert.distance}
                </p>
              </button>
            );
          })}
        </aside>

        {/* Main Content */}
        <main className="flex-1 overflow-auto p-6 grid-monitor">
          {/* Stats Row */}
          <div className="grid grid-cols-2 lg:grid-cols-5 gap-3 mb-6">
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
            <StatCard
              icon={Car}
              label="Distance"
              value={activeAlert.distance}
              color="text-emergency-blue"
            />
          </div>

          {/* Alert Detail Card */}
          <div className="rounded-lg border border-monitor-grid bg-monitor-bg/80 p-5 mb-6">
            <div className="flex items-start justify-between mb-3">
              <div>
                <p className="text-monitor-text font-bold text-xl">
                  {activeAlert.id}
                </p>
                <p className="text-monitor-text/30 text-sm">
                  {activeAlert.timestamp.toLocaleString()}
                </p>
              </div>
              <div
                className={`px-3 py-1 rounded-full ${sev.bg} ${sev.border} border`}
              >
                <span className={`text-sm font-bold ${sev.color}`}>
                  {sev.label}
                </span>
              </div>
            </div>
            <p className="text-monitor-text/60 text-sm leading-relaxed">
              {activeAlert.details}
            </p>
          </div>

          {/* Map — Accident & Hospital Locations */}
          <div className="grid lg:grid-cols-2 gap-6 mb-6">
            {/* Accident Location */}
            <LocationCard
              icon={AlertTriangle}
              iconColor="text-emergency-red"
              title="Accident Location"
              name={activeAlert.location.address}
              lat={activeAlert.location.lat}
              lng={activeAlert.location.lng}
              markerColor="emergency-red"
              type="accident"
            />

            {/* Hospital Location */}
            <LocationCard
              icon={Hospital}
              iconColor="text-emergency-green"
              title="Receiving Hospital"
              name={activeAlert.hospital.name}
              subtitle={activeAlert.hospital.address}
              lat={activeAlert.hospital.lat}
              lng={activeAlert.hospital.lng}
              markerColor="emergency-green"
              type="hospital"
            />
          </div>

          {/* Route Map Visual */}
          <div className="rounded-lg border border-monitor-grid bg-monitor-bg/80 p-5">
            <div className="flex items-center gap-2 mb-4">
              <Navigation className="h-4 w-4 text-emergency-blue" />
              <p className="text-sm font-bold text-monitor-text">
                Route Overview
              </p>
              <span className="text-xs text-monitor-text/30 ml-auto">
                Distance: {activeAlert.distance} • ETA: {activeAlert.eta} min
              </span>
            </div>
            <div className="relative h-52 rounded-lg border border-monitor-grid bg-monitor-bg overflow-hidden">
              {/* Grid background */}
              <div className="absolute inset-0 grid-monitor opacity-30" />

              {/* Route visualization */}
              <svg
                className="absolute inset-0 w-full h-full"
                viewBox="0 0 600 200"
                preserveAspectRatio="xMidYMid meet"
              >
                {/* Route path */}
                <path
                  d="M 100 150 C 200 150, 250 60, 350 80 S 450 50, 500 60"
                  stroke="hsl(210 100% 50%)"
                  strokeWidth="2"
                  fill="none"
                  strokeDasharray="8 4"
                  className="animate-pulse"
                />
                {/* Accident marker */}
                <circle
                  cx="100"
                  cy="150"
                  r="8"
                  fill="hsl(0 84% 52%)"
                  className="animate-pulse-emergency"
                />
                <circle
                  cx="100"
                  cy="150"
                  r="16"
                  fill="none"
                  stroke="hsl(0 84% 52%)"
                  strokeWidth="1.5"
                  opacity="0.3"
                  className="animate-pulse-emergency"
                />
                <text
                  x="100"
                  y="180"
                  textAnchor="middle"
                  fill="hsl(0 84% 52%)"
                  fontSize="10"
                  fontFamily="monospace"
                >
                  ACCIDENT
                </text>

                {/* Hospital marker */}
                <rect
                  x="492"
                  y="52"
                  width="16"
                  height="16"
                  rx="3"
                  fill="hsl(142 72% 40%)"
                />
                <text
                  x="500"
                  y="64"
                  textAnchor="middle"
                  fill="white"
                  fontSize="10"
                  fontWeight="bold"
                >
                  H
                </text>
                <text
                  x="500"
                  y="85"
                  textAnchor="middle"
                  fill="hsl(142 72% 40%)"
                  fontSize="10"
                  fontFamily="monospace"
                >
                  HOSPITAL
                </text>

                {/* Distance label */}
                <text
                  x="300"
                  y="45"
                  textAnchor="middle"
                  fill="hsl(210 100% 50%)"
                  fontSize="11"
                  fontFamily="monospace"
                  fontWeight="bold"
                >
                  {activeAlert.distance} — ETA {activeAlert.eta} min
                </text>
              </svg>
            </div>

            {/* Route details */}
            <div className="mt-4 flex items-center gap-4 text-xs text-monitor-text/40">
              <div className="flex items-center gap-2">
                <span className="h-3 w-3 rounded-full bg-emergency-red" />
                <span>Accident Site</span>
              </div>
              <span className="text-monitor-text/20">→</span>
              <div className="flex items-center gap-2">
                <span className="h-3 w-3 rounded bg-emergency-green" />
                <span>{activeAlert.hospital.name}</span>
              </div>
              <span className="ml-auto flex items-center gap-1">
                <Phone className="h-3 w-3" />
                Emergency services dispatched
              </span>
            </div>
          </div>
        </main>
      </div>
    </div>
  );
};

const StatCard = ({
  icon: Icon,
  label,
  value,
  color,
}: {
  icon: any;
  label: string;
  value: string;
  color: string;
}) => (
  <div className="rounded-lg border border-monitor-grid bg-monitor-bg/80 p-4">
    <Icon className={`h-4 w-4 ${color} mb-2`} />
    <p className={`text-xl font-bold ${color}`}>{value}</p>
    <p className="text-xs text-monitor-text/30 uppercase tracking-wider">
      {label}
    </p>
  </div>
);

const LocationCard = ({
  icon: Icon,
  iconColor,
  title,
  name,
  subtitle,
  lat,
  lng,
  markerColor,
  type,
}: {
  icon: any;
  iconColor: string;
  title: string;
  name: string;
  subtitle?: string;
  lat: number;
  lng: number;
  markerColor: string;
  type: "accident" | "hospital";
}) => (
  <div className="rounded-lg border border-monitor-grid bg-monitor-bg/80 p-5">
    <div className="flex items-center gap-2 mb-3">
      <Icon className={`h-5 w-5 ${iconColor}`} />
      <p className="text-sm font-bold text-monitor-text">{title}</p>
    </div>
    <p className="text-sm text-monitor-text/70 mb-1">{name}</p>
    {subtitle && (
      <p className="text-xs text-monitor-text/40 mb-2">{subtitle}</p>
    )}
    <div className="flex gap-4 text-xs text-monitor-text/30 mb-3">
      <span>LAT: {lat.toFixed(4)}</span>
      <span>LNG: {lng.toFixed(4)}</span>
    </div>
    {/* Mini map placeholder */}
    <div className="h-28 rounded-lg border border-monitor-grid bg-monitor-bg flex items-center justify-center relative overflow-hidden">
      <div className="absolute inset-0 grid-monitor opacity-20" />
      <div className="text-center relative z-10">
        {type === "accident" ? (
          <MapPin
            className={`h-8 w-8 ${iconColor} mx-auto mb-1 animate-pulse-emergency`}
          />
        ) : (
          <div className="mx-auto mb-1 h-8 w-8 rounded bg-emergency-green flex items-center justify-center">
            <span className="text-white font-bold text-sm">H</span>
          </div>
        )}
        <p className="text-[10px] text-monitor-text/30">
          {lat.toFixed(4)}, {lng.toFixed(4)}
        </p>
      </div>
    </div>
  </div>
);

export default ReceptionMonitor;
