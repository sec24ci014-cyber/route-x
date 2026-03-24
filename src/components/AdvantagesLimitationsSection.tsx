import { motion } from "framer-motion";
import SectionWrapper from "./SectionWrapper";
import { CheckCircle2, XCircle, Rocket } from "lucide-react";

const advantages = [
  "Reduces emergency response time by automating signal preemption",
  "Eliminates manual siren-based traffic negotiation",
  "Low-cost, low-power hardware suitable for developing regions",
  "Real-time cloud monitoring improves inter-agency coordination",
  "Modular design enables incremental city-wide deployment",
];

const limitations = [
  "Prototype stage — not integrated with live traffic systems",
  "No mobile application interface for paramedics",
  "Single-ambulance tracking in current implementation",
  "Range limited by LoRa transceiver line-of-sight conditions",
  "No multi-intersection cascade coordination yet",
];

const futureWork = [
  "AI-powered intelligent routing based on real-time traffic analysis",
  "Mobile companion app for dispatchers and paramedics",
  "Integration with existing smart city infrastructure and SCADA systems",
  "Predictive traffic modeling for proactive signal management",
  "Multi-vehicle coordination for convoy and disaster scenarios",
];

const AdvantagesLimitationsSection = () => (
  <SectionWrapper id="advantages" title="Impact & Roadmap" subtitle="Current capabilities, known constraints, and the path forward.">
    <div className="grid md:grid-cols-3 gap-6">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.5 }}
        className="glass rounded-lg p-6"
      >
        <h3 className="font-mono font-semibold text-primary mb-4 flex items-center gap-2">
          <CheckCircle2 size={18} /> Advantages
        </h3>
        <ul className="space-y-3">
          {advantages.map((a) => (
            <li key={a} className="text-sm text-muted-foreground flex gap-2">
              <span className="text-primary mt-0.5">•</span> {a}
            </li>
          ))}
        </ul>
      </motion.div>

      <motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.5, delay: 0.15 }}
        className="glass rounded-lg p-6"
      >
        <h3 className="font-mono font-semibold text-destructive mb-4 flex items-center gap-2">
          <XCircle size={18} /> Limitations
        </h3>
        <ul className="space-y-3">
          {limitations.map((l) => (
            <li key={l} className="text-sm text-muted-foreground flex gap-2">
              <span className="text-destructive mt-0.5">•</span> {l}
            </li>
          ))}
        </ul>
      </motion.div>

      <motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.5, delay: 0.3 }}
        className="glass rounded-lg p-6"
      >
        <h3 className="font-mono font-semibold text-accent mb-4 flex items-center gap-2">
          <Rocket size={18} /> Future Enhancements
        </h3>
        <ul className="space-y-3">
          {futureWork.map((f) => (
            <li key={f} className="text-sm text-muted-foreground flex gap-2">
              <span className="text-accent mt-0.5">•</span> {f}
            </li>
          ))}
        </ul>
      </motion.div>
    </div>
  </SectionWrapper>
);

export default AdvantagesLimitationsSection;
