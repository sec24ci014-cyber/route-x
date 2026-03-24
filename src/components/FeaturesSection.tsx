import { motion } from "framer-motion";
import SectionWrapper from "./SectionWrapper";
import {
  MapPin, Radio, TrafficCone, Route, Monitor, Zap, Blocks,
} from "lucide-react";

const features = [
  { icon: MapPin, title: "Real-Time GPS Tracking", desc: "Continuous ambulance position tracking with sub-meter accuracy using NEO-6M GPS modules." },
  { icon: Radio, title: "LoRa Communication", desc: "Long-range, low-power wireless communication between system nodes spanning up to 2 km." },
  { icon: TrafficCone, title: "Signal Preemption", desc: "Automated green-light corridor creation by overriding traffic signal controllers." },
  { icon: Route, title: "Dynamic Route Priority", desc: "Intelligent route selection factoring real-time traffic density and intersection states." },
  { icon: Monitor, title: "Cloud Dashboard", desc: "Centralized monitoring interface displaying live ambulance positions, signal states, and ETAs." },
  { icon: Zap, title: "Low-Latency Comms", desc: "End-to-end signal switching achieved within milliseconds of detection trigger." },
  { icon: Blocks, title: "Scalable Architecture", desc: "Modular design supporting multi-ambulance, multi-intersection, and city-wide deployment." },
];

const FeaturesSection = () => (
  <SectionWrapper
    id="features"
    title="Key Features"
    subtitle="Purpose-built capabilities for seamless emergency transit orchestration."
  >
    <div className="grid sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-5">
      {features.map((f, i) => (
        <motion.div
          key={f.title}
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.4, delay: i * 0.08 }}
          className="glass rounded-lg p-5 group hover:border-primary/50 transition-all duration-300 hover:glow-primary"
        >
          <div className="w-10 h-10 rounded-lg bg-primary/10 flex items-center justify-center mb-4 group-hover:bg-primary/20 transition-colors">
            <f.icon className="text-primary" size={20} />
          </div>
          <h3 className="font-mono font-semibold text-sm mb-2">{f.title}</h3>
          <p className="text-muted-foreground text-xs leading-relaxed">{f.desc}</p>
        </motion.div>
      ))}
    </div>
  </SectionWrapper>
);

export default FeaturesSection;
