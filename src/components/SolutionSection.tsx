import { motion } from "framer-motion";
import SectionWrapper from "./SectionWrapper";
import { Zap, Wifi, Shield } from "lucide-react";

const SolutionSection = () => (
  <SectionWrapper
    id="solution"
    title="The Solution"
    subtitle="RouteX transforms emergency transit through intelligent IoT orchestration."
  >
    <div className="grid md:grid-cols-2 gap-12 items-center">
      <motion.div
        initial={{ opacity: 0, x: -30 }}
        whileInView={{ opacity: 1, x: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.6 }}
        className="space-y-6"
      >
        {[
          { icon: Wifi, title: "Interconnected IoT Mesh", text: "ESP32 microcontrollers and LoRa transceivers form a low-power, long-range communication network between ambulance units and traffic controllers." },
          { icon: Zap, title: "Real-Time Signal Preemption", text: "Upon detecting an approaching emergency vehicle, the system automatically switches relevant traffic signals to green, creating a clear corridor." },
          { icon: Shield, title: "Centralized Cloud Intelligence", text: "A cloud-based dashboard monitors all connected units, processes GPS data, identifies nearest intersections, and coordinates signal changes across the network." },
        ].map((item, i) => (
          <div key={item.title} className="flex gap-4">
            <div className="flex-shrink-0 w-10 h-10 rounded-lg bg-primary/10 flex items-center justify-center">
              <item.icon className="text-primary" size={20} />
            </div>
            <div>
              <h3 className="font-mono font-semibold mb-1">{item.title}</h3>
              <p className="text-muted-foreground text-sm leading-relaxed">{item.text}</p>
            </div>
          </div>
        ))}
      </motion.div>

      <motion.div
        initial={{ opacity: 0, x: 30 }}
        whileInView={{ opacity: 1, x: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.6 }}
        className="glass rounded-xl p-8 glow-primary"
      >
        <div className="font-mono text-xs text-muted-foreground space-y-2">
          <p className="text-accent">// RouteX Signal Orchestration</p>
          <p><span className="text-primary">const</span> ambulance = <span className="text-accent">await</span> gps.track();</p>
          <p><span className="text-primary">const</span> nearestSignal = findIntersection(ambulance.coords);</p>
          <p className="text-muted-foreground/60">// LoRa transmission: ~2km range</p>
          <p><span className="text-accent">await</span> lora.send(nearestSignal, {"{"} action: <span className="text-green-400">"PREEMPT"</span> {"}"});</p>
          <p><span className="text-accent">await</span> signal.switch(<span className="text-green-400">"GREEN"</span>);</p>
          <p><span className="text-accent">await</span> dashboard.notify({"{"}</p>
          <p className="pl-4">status: <span className="text-green-400">"ACTIVE"</span>,</p>
          <p className="pl-4">eta: calculateETA(ambulance, hospital)</p>
          <p>{"}"});</p>
        </div>
      </motion.div>
    </div>
  </SectionWrapper>
);

export default SolutionSection;
