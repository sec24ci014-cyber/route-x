import { motion } from "framer-motion";
import { ArrowDown, Cpu, Activity } from "lucide-react";
import { Button } from "@/components/ui/button";

const HeroSection = () => {
  return (
    <section id="hero" className="relative min-h-screen flex items-center justify-center overflow-hidden">
      {/* Animated grid background */}
      <div className="absolute inset-0 grid-bg opacity-30" />

      {/* Glowing orbs */}
      <div className="absolute top-1/4 left-1/4 w-96 h-96 rounded-full bg-primary/10 blur-[120px] animate-pulse-glow" />
      <div className="absolute bottom-1/4 right-1/4 w-72 h-72 rounded-full bg-accent/10 blur-[100px] animate-pulse-glow" style={{ animationDelay: "1.5s" }} />

      {/* Scan line */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <div className="w-full h-px bg-gradient-to-r from-transparent via-primary/40 to-transparent animate-scan-line" />
      </div>

      <div className="relative z-10 container mx-auto px-4 text-center">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
        >
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full glass text-sm text-muted-foreground mb-8">
            <Activity size={14} className="text-accent" />
            <span>IoT-Powered Emergency Transit System</span>
          </div>
        </motion.div>

        <motion.h1
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.15 }}
          className="font-mono font-bold text-4xl sm:text-5xl md:text-7xl leading-tight mb-6"
        >
          <span className="text-gradient">RouteX</span>
          <br />
          <span className="text-foreground text-2xl sm:text-3xl md:text-4xl font-sans font-light">
            IoT Based Transit Signal Orchestration
          </span>
        </motion.h1>

        <motion.p
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.3 }}
          className="max-w-2xl mx-auto text-muted-foreground text-base md:text-lg mb-10 leading-relaxed"
        >
          Intelligent emergency vehicle prioritization through interconnected IoT devices,
          real-time GPS tracking, and automated traffic signal preemption — saving critical minutes when every second counts.
        </motion.p>

        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.45 }}
          className="flex flex-col sm:flex-row items-center justify-center gap-4"
        >
          <Button asChild size="lg" className="glow-primary font-mono">
            <a href="#solution">
              <Cpu size={18} className="mr-2" />
              Explore System
            </a>
          </Button>
          <Button asChild variant="outline" size="lg" className="font-mono border-border hover:border-primary">
            <a href="#architecture">View Architecture</a>
          </Button>
          <Button asChild variant="ghost" size="lg" className="font-mono text-accent hover:text-accent">
            <a href="#dashboard">Live Demo</a>
          </Button>
        </motion.div>

        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1.2, duration: 1 }}
          className="mt-20"
        >
          <a href="#problem" className="inline-block animate-float">
            <ArrowDown size={24} className="text-muted-foreground" />
          </a>
        </motion.div>
      </div>
    </section>
  );
};

export default HeroSection;
