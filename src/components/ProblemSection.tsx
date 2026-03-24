import { motion } from "framer-motion";
import SectionWrapper from "./SectionWrapper";
import { AlertTriangle, Clock, TrendingDown } from "lucide-react";

const problems = [
  {
    icon: Clock,
    title: "Critical Time Loss",
    description:
      "Emergency vehicles lose an average of 2–4 minutes per trip due to traffic congestion at intersections, directly impacting patient survival rates in cardiac and trauma emergencies.",
  },
  {
    icon: AlertTriangle,
    title: "No Signal Coordination",
    description:
      "Current traffic infrastructure operates on fixed timer cycles with no mechanism for dynamic priority override, forcing ambulances to navigate against red signals manually.",
  },
  {
    icon: TrendingDown,
    title: "Cascading Urban Impact",
    description:
      "Delayed emergency response leads to increased fatality rates, higher healthcare costs, traffic accidents caused by aggressive maneuvering, and reduced public trust in emergency services.",
  },
];

const ProblemSection = () => (
  <SectionWrapper
    id="problem"
    title="The Problem"
    subtitle="Every second counts in an emergency — yet outdated traffic systems remain indifferent."
  >
    <div className="grid md:grid-cols-3 gap-6">
      {problems.map((item, i) => (
        <motion.div
          key={item.title}
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5, delay: i * 0.15 }}
          className="glass rounded-lg p-6 hover:border-destructive/50 transition-colors group"
        >
          <item.icon className="text-destructive mb-4" size={28} />
          <h3 className="font-mono font-semibold text-lg mb-2">{item.title}</h3>
          <p className="text-muted-foreground text-sm leading-relaxed">{item.description}</p>
        </motion.div>
      ))}
    </div>
  </SectionWrapper>
);

export default ProblemSection;
