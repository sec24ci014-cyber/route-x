import { Radio } from "lucide-react";

const Footer = () => (
  <footer className="border-t border-border py-8">
    <div className="container mx-auto px-4 flex flex-col md:flex-row items-center justify-between gap-4">
      <div className="flex items-center gap-2">
        <Radio className="text-primary" size={16} />
        <span className="font-mono text-sm text-muted-foreground">
          RouteX — IoT Based Transit Signal Orchestration
        </span>
      </div>
      <p className="text-xs text-muted-foreground">
        Academic Project Showcase &copy; {new Date().getFullYear()}
      </p>
    </div>
  </footer>
);

export default Footer;
