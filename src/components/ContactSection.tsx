import { motion } from "framer-motion";
import SectionWrapper from "./SectionWrapper";
import { Github, Linkedin, Mail, Radio } from "lucide-react";

const ContactSection = () => (
  <SectionWrapper id="contact" title="About the Team" subtitle="Built with precision by engineering students passionate about IoT and urban technology.">
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.5 }}
      className="max-w-xl mx-auto glass rounded-xl p-8 text-center"
    >
      <div className="w-16 h-16 rounded-full bg-primary/10 flex items-center justify-center mx-auto mb-6">
        <Radio className="text-primary" size={28} />
      </div>
      <h3 className="font-mono font-bold text-xl text-gradient mb-2">RouteX Development Team</h3>
      <p className="text-muted-foreground text-sm mb-6">
        Department of Electronics & Communication Engineering
      </p>

      <div className="flex justify-center gap-4">
        {[
          { icon: Mail, href: "mailto:team@routex.dev", label: "Email" },
          { icon: Github, href: "#", label: "GitHub" },
          { icon: Linkedin, href: "#", label: "LinkedIn" },
        ].map((link) => (
          <a
            key={link.label}
            href={link.href}
            className="w-10 h-10 rounded-lg bg-secondary flex items-center justify-center text-muted-foreground hover:text-primary hover:bg-primary/10 transition-all"
            aria-label={link.label}
          >
            <link.icon size={18} />
          </a>
        ))}
      </div>
    </motion.div>
  </SectionWrapper>
);

export default ContactSection;
