import { motion, useInView } from "framer-motion";
import { useRef } from "react";

const timeline = [
  {
    role: "Senior Full Stack Developer",
    company: "TechCorp Solutions",
    date: "2023 — Present",
    description: "Leading development of enterprise SaaS products with React, Node.js, and cloud infrastructure.",
  },
  {
    role: "Flutter Developer",
    company: "MobileFirst Agency",
    date: "2021 — 2023",
    description: "Built cross-platform mobile and desktop applications for clients across fintech and healthtech.",
  },
  {
    role: "Frontend Developer",
    company: "Creative Studio",
    date: "2020 — 2021",
    description: "Developed pixel-perfect responsive web applications with React and TypeScript.",
  },
  {
    role: "Freelance Developer",
    company: "Self-Employed",
    date: "2018 — 2020",
    description: "Delivered web and mobile projects for startups and small businesses worldwide.",
  },
];

const Experience = () => {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: "-100px" });

  return (
    <section id="experience" className="py-32 relative">
      <div className="container mx-auto px-6 max-w-3xl" ref={ref}>
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <p className="font-mono text-sm text-primary mb-4 tracking-widest uppercase">Experience</p>
          <h2 className="font-mono text-3xl sm:text-4xl font-bold">
            My <span className="text-gradient">Journey</span>
          </h2>
        </motion.div>

        <div className="relative">
          {/* Timeline line */}
          <motion.div
            initial={{ height: 0 }}
            animate={inView ? { height: "100%" } : {}}
            transition={{ duration: 1.5, delay: 0.3 }}
            className="absolute left-4 md:left-1/2 md:-translate-x-px top-0 w-0.5 bg-gradient-to-b from-primary via-accent to-transparent"
          />

          {timeline.map((item, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, x: i % 2 === 0 ? -40 : 40 }}
              animate={inView ? { opacity: 1, x: 0 } : {}}
              transition={{ duration: 0.6, delay: 0.4 + i * 0.2 }}
              className={`relative flex items-start mb-12 last:mb-0 ${
                i % 2 === 0 ? "md:flex-row" : "md:flex-row-reverse"
              }`}
            >
              {/* Dot */}
              <div className="absolute left-4 md:left-1/2 -translate-x-1/2 w-3 h-3 rounded-full bg-primary neon-glow-green z-10 mt-2" />

              {/* Content */}
              <div className={`ml-12 md:ml-0 md:w-1/2 ${i % 2 === 0 ? "md:pr-12 md:text-right" : "md:pl-12"}`}>
                <span className="font-mono text-xs text-primary">{item.date}</span>
                <h3 className="font-mono text-lg font-bold mt-1">{item.role}</h3>
                <p className="text-sm text-accent font-medium">{item.company}</p>
                <p className="text-sm text-muted-foreground mt-2 leading-relaxed">{item.description}</p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Experience;
