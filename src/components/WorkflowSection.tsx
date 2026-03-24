import { motion } from "framer-motion";
import SectionWrapper from "./SectionWrapper";

const steps = [
  { num: "01", title: "Ambulance Activated", desc: "Emergency dispatch triggers the onboard ESP32 unit, initiating GPS tracking mode." },
  { num: "02", title: "GPS Data Acquisition", desc: "NEO-6M module acquires real-time latitude/longitude coordinates with continuous refresh." },
  { num: "03", title: "LoRa Transmission", desc: "Encoded GPS data is broadcast via SX1278 LoRa transceiver to the gateway receiver." },
  { num: "04", title: "Server Processing", desc: "Gateway server decodes the signal, identifies the ambulance, and calculates trajectory." },
  { num: "05", title: "Intersection Matching", desc: "Nearest traffic intersections along the route are identified using geofence algorithms." },
  { num: "06", title: "Signal Preemption", desc: "Preemption command transmitted to traffic signal controller; lights switch to green." },
  { num: "07", title: "Hospital Notification", desc: "Destination hospital receives ETA alert and ambulance status via the cloud dashboard." },
];

const WorkflowSection = () => (
  <SectionWrapper
    id="workflow"
    title="How It Works"
    subtitle="Complete operational workflow from emergency dispatch to hospital arrival."
  >
    <div className="max-w-3xl mx-auto space-y-0">
      {steps.map((step, i) => (
        <motion.div
          key={step.num}
          initial={{ opacity: 0, x: i % 2 === 0 ? -20 : 20 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5, delay: i * 0.1 }}
          className="flex gap-6 group"
        >
          <div className="flex flex-col items-center">
            <div className="w-10 h-10 rounded-full bg-primary/10 border border-primary/30 flex items-center justify-center font-mono text-sm text-primary font-bold group-hover:bg-primary group-hover:text-primary-foreground transition-all">
              {step.num}
            </div>
            {i < steps.length - 1 && <div className="w-px flex-1 bg-border my-1" />}
          </div>
          <div className="pb-8">
            <h3 className="font-mono font-semibold mb-1">{step.title}</h3>
            <p className="text-muted-foreground text-sm">{step.desc}</p>
          </div>
        </motion.div>
      ))}
    </div>
  </SectionWrapper>
);

export default WorkflowSection;
