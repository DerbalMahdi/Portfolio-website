import { motion, useInView } from "framer-motion";
import { useRef } from "react";
import { Globe, Smartphone, Monitor, Palette, Server, Cloud } from "lucide-react";

const services = [
  { icon: Globe, title: "Full Stack Web Development", description: "End-to-end web applications with modern frameworks, scalable architecture, and stunning interfaces." },
  { icon: Smartphone, title: "Flutter Mobile Apps", description: "Beautiful, high-performance cross-platform mobile apps for iOS and Android with a single codebase." },
  { icon: Monitor, title: "Cross-Platform Desktop Apps", description: "Native-feeling desktop applications for Windows, macOS, and Linux using Flutter and Electron." },
  { icon: Palette, title: "UI/UX Design", description: "User-centered design with a focus on accessibility, aesthetics, and seamless user experiences." },
  { icon: Server, title: "API Development", description: "RESTful and GraphQL APIs built for performance, security, and developer-friendly documentation." },
  { icon: Cloud, title: "Firebase & Cloud Integration", description: "Serverless architecture, real-time databases, authentication, and cloud infrastructure setup." },
];

const Services = () => {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: "-100px" });

  return (
    <section id="services" className="py-32 relative dot-pattern">
      <div className="container mx-auto px-6" ref={ref}>
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <p className="font-mono text-sm text-primary mb-4 tracking-widest uppercase">Services</p>
          <h2 className="font-mono text-3xl sm:text-4xl font-bold">
            What I <span className="text-gradient">Do</span>
          </h2>
        </motion.div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {services.map((service, i) => (
            <motion.div
              key={service.title}
              initial={{ opacity: 0, y: 40 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.6, delay: 0.1 + i * 0.1 }}
              className="glass rounded-2xl p-8 border-glow group hover:scale-[1.03] transition-transform duration-300"
            >
              <service.icon className="w-8 h-8 text-primary mb-4 group-hover:scale-110 transition-transform" />
              <h3 className="font-mono text-lg font-bold mb-3 group-hover:text-primary transition-colors">
                {service.title}
              </h3>
              <p className="text-sm text-muted-foreground leading-relaxed">
                {service.description}
              </p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Services;
