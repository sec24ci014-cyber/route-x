import { motion } from "framer-motion";
import SectionWrapper from "./SectionWrapper";
import { Cpu, Satellite, Radio, Lightbulb, Code, Database } from "lucide-react";

const hardware = [
  { icon: Cpu, name: "ESP32 Microcontroller", desc: "Dual-core processor with built-in Wi-Fi and Bluetooth, serving as the central processing unit for both ambulance and signal modules." },
  { icon: Satellite, name: "NEO-6M GPS Module", desc: "High-sensitivity GPS receiver providing accurate real-time positioning data for ambulance tracking." },
  { icon: Radio, name: "SX1278 LoRa Transceiver", desc: "Long-range, low-power radio module enabling communication between ambulance units and signal controllers up to 2 km." },
  { icon: Lightbulb, name: "LED Traffic Signal Array", desc: "Tri-color LED indicators simulating real traffic signals, controlled via ESP32 GPIO pins." },
];

const software = [
  { icon: Code, name: "Arduino IDE / PlatformIO", desc: "Embedded firmware development for ESP32 microcontrollers with LoRa and GPS library integration." },
  { icon: Database, name: "Cloud Dashboard Stack", desc: "Web-based monitoring interface built with real-time data visualization and WebSocket communication." },
];

const ComponentsSection = () => (
  <SectionWrapper
    id="components"
    title="System Components"
    subtitle="Hardware and software building blocks powering the RouteX ecosystem."
  >
    <div className="space-y-12">
      <div>
        <h3 className="font-mono text-sm font-semibold text-primary mb-6 tracking-wider uppercase">Hardware</h3>
        <div className="grid sm:grid-cols-2 gap-5">
          {hardware.map((c, i) => (
            <motion.div
              key={c.name}
              initial={{ opacity: 0, y: 15 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.4, delay: i * 0.1 }}
              className="glass rounded-lg p-5 flex gap-4 hover:border-primary/30 transition-colors"
            >
              <c.icon className="text-accent flex-shrink-0 mt-1" size={22} />
              <div>
                <h4 className="font-mono font-semibold text-sm mb-1">{c.name}</h4>
                <p className="text-muted-foreground text-xs leading-relaxed">{c.desc}</p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>

      <div>
        <h3 className="font-mono text-sm font-semibold text-accent mb-6 tracking-wider uppercase">Software</h3>
        <div className="grid sm:grid-cols-2 gap-5">
          {software.map((c, i) => (
            <motion.div
              key={c.name}
              initial={{ opacity: 0, y: 15 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.4, delay: i * 0.1 }}
              className="glass rounded-lg p-5 flex gap-4 hover:border-accent/30 transition-colors"
            >
              <c.icon className="text-primary flex-shrink-0 mt-1" size={22} />
              <div>
                <h4 className="font-mono font-semibold text-sm mb-1">{c.name}</h4>
                <p className="text-muted-foreground text-xs leading-relaxed">{c.desc}</p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </div>
  </SectionWrapper>
);

export default ComponentsSection;
