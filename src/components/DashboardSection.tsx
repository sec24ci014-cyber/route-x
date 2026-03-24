import { motion } from "framer-motion";
import SectionWrapper from "./SectionWrapper";
import { Activity, MapPin, Clock, Radio, Circle } from "lucide-react";
import { useEffect, useState } from "react";

const DashboardSection = () => {
  const [eta, setEta] = useState(4.2);

  useEffect(() => {
    const interval = setInterval(() => {
      setEta((prev) => {
        const next = prev - 0.1;
        return next <= 0 ? 4.2 : parseFloat(next.toFixed(1));
      });
    }, 800);
    return () => clearInterval(interval);
  }, []);

  return (
    <SectionWrapper
      id="dashboard"
      title="Dashboard Simulation"
      subtitle="A glimpse into the real-time operational control interface."
    >
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.6 }}
        className="glass rounded-xl overflow-hidden glow-primary"
      >
        {/* Dashboard header */}
        <div className="flex items-center justify-between px-6 py-3 border-b border-border bg-secondary/50">
          <div className="flex items-center gap-2">
            <Activity className="text-accent" size={16} />
            <span className="font-mono text-sm font-semibold">RouteX Control Center</span>
          </div>
          <div className="flex items-center gap-2">
            <Circle className="text-green-400 fill-green-400" size={8} />
            <span className="text-xs text-muted-foreground">System Online</span>
          </div>
        </div>

        <div className="grid md:grid-cols-3 gap-0">
          {/* Map area */}
          <div className="md:col-span-2 p-6 border-r border-border">
            <div className="rounded-lg bg-background/50 border border-border h-64 md:h-80 relative overflow-hidden grid-bg">
              {/* Road lines */}
              <div className="absolute top-1/2 left-0 right-0 h-px bg-muted-foreground/20" />
              <div className="absolute top-0 bottom-0 left-1/2 w-px bg-muted-foreground/20" />

              {/* Intersection */}
              <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-4 h-4 rounded-full bg-green-400 shadow-[0_0_20px_rgba(74,222,128,0.6)] animate-pulse" />
              <div className="absolute top-1/2 left-1/2 -translate-x-6 -translate-y-6 text-xs font-mono text-green-400">INT-07</div>

              {/* Ambulance dot */}
              <motion.div
                animate={{ left: ["20%", "45%"] }}
                transition={{ duration: 4, repeat: Infinity, ease: "linear" }}
                className="absolute top-[48%] w-3 h-3 rounded-full bg-primary shadow-[0_0_15px_rgba(56,152,255,0.8)]"
              />
              <div className="absolute top-[42%] left-[18%] text-xs font-mono text-primary">AMB-042</div>

              {/* Signal indicators */}
              <div className="absolute top-4 right-4 flex flex-col gap-2">
                {["INT-05", "INT-06", "INT-07"].map((id, i) => (
                  <div key={id} className="flex items-center gap-2 text-xs font-mono">
                    <Circle
                      className={i === 2 ? "text-green-400 fill-green-400" : "text-yellow-400 fill-yellow-400"}
                      size={8}
                    />
                    <span className="text-muted-foreground">{id}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Side panels */}
          <div className="p-6 space-y-4">
            <div className="glass rounded-lg p-4">
              <div className="flex items-center gap-2 mb-2">
                <MapPin className="text-primary" size={14} />
                <span className="font-mono text-xs font-semibold">Active Unit</span>
              </div>
              <p className="text-sm font-mono text-accent">AMB-042</p>
              <p className="text-xs text-muted-foreground mt-1">Lat: 12.9716° N, Lng: 77.5946° E</p>
            </div>

            <div className="glass rounded-lg p-4">
              <div className="flex items-center gap-2 mb-2">
                <Clock className="text-primary" size={14} />
                <span className="font-mono text-xs font-semibold">ETA to Hospital</span>
              </div>
              <p className="text-2xl font-mono font-bold text-gradient">{eta} min</p>
            </div>

            <div className="glass rounded-lg p-4">
              <div className="flex items-center gap-2 mb-2">
                <Radio className="text-primary" size={14} />
                <span className="font-mono text-xs font-semibold">Signal Status</span>
              </div>
              <div className="space-y-2 mt-2">
                {[
                  { id: "INT-05", status: "STANDBY", color: "text-yellow-400" },
                  { id: "INT-06", status: "STANDBY", color: "text-yellow-400" },
                  { id: "INT-07", status: "PREEMPT", color: "text-green-400" },
                ].map((s) => (
                  <div key={s.id} className="flex justify-between text-xs font-mono">
                    <span className="text-muted-foreground">{s.id}</span>
                    <span className={s.color}>{s.status}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </motion.div>
    </SectionWrapper>
  );
};

export default DashboardSection;
