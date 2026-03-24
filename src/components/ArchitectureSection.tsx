import { motion } from "framer-motion";
import SectionWrapper from "./SectionWrapper";
import { Cpu, Satellite, Radio, TrafficCone, Cloud, ArrowRight } from "lucide-react";

const blocks = [
  { icon: Cpu, label: "Ambulance Unit", sub: "ESP32 + NEO-6M GPS", color: "text-primary" },
  { icon: Radio, label: "LoRa Transceiver", sub: "SX1278 Module", color: "text-accent" },
  { icon: Satellite, label: "Gateway Server", sub: "Data Processing", color: "text-primary" },
  { icon: TrafficCone, label: "Signal Controller", sub: "ESP32 + LEDs", color: "text-accent" },
  { icon: Cloud, label: "Cloud Dashboard", sub: "Real-Time Monitoring", color: "text-primary" },
];

const ArchitectureSection = () => (
  <SectionWrapper
    id="architecture"
    title="System Architecture"
    subtitle="End-to-end data flow from ambulance activation to signal preemption."
  >
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.6 }}
      className="glass rounded-xl p-8 overflow-x-auto"
    >
      <div className="flex items-center justify-between min-w-[700px] gap-2">
        {blocks.map((block, i) => (
          <div key={block.label} className="flex items-center gap-2">
            <div className="flex flex-col items-center text-center w-32">
              <div className="w-16 h-16 rounded-xl bg-secondary flex items-center justify-center mb-3 border border-border">
                <block.icon className={block.color} size={28} />
              </div>
              <span className="font-mono text-sm font-semibold">{block.label}</span>
              <span className="text-muted-foreground text-xs mt-1">{block.sub}</span>
            </div>
            {i < blocks.length - 1 && (
              <ArrowRight className="text-primary/50 flex-shrink-0" size={20} />
            )}
          </div>
        ))}
      </div>

      <div className="mt-8 grid grid-cols-1 md:grid-cols-3 gap-4 text-xs text-muted-foreground">
        <div className="glass rounded-lg p-3">
          <span className="text-primary font-mono font-semibold">Stage 1:</span> Ambulance ESP32 reads GPS coordinates and transmits via LoRa to the nearest gateway.
        </div>
        <div className="glass rounded-lg p-3">
          <span className="text-accent font-mono font-semibold">Stage 2:</span> Gateway processes location, identifies approaching intersections, and sends preemption commands.
        </div>
        <div className="glass rounded-lg p-3">
          <span className="text-primary font-mono font-semibold">Stage 3:</span> Signal controller switches to green; dashboard updates in real-time with ETA and status.
        </div>
      </div>
    </motion.div>
  </SectionWrapper>
);

export default ArchitectureSection;
