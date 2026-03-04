import { motion } from "framer-motion";
import { useInView } from "framer-motion";
import { useRef } from "react";

const skills = [
  "React", "Next.js", "TypeScript", "Node.js", "Flutter", "Dart",
  "Firebase", "PostgreSQL", "Docker", "Tailwind CSS", "GraphQL", "REST APIs",
];

const About = () => {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: "-100px" });

  return (
    <section id="about" className="py-32 relative dot-pattern">
      <div className="container mx-auto px-6">
        <div className="grid lg:grid-cols-2 gap-16 items-center" ref={ref}>
          {/* Left - Code Avatar */}
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            animate={inView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.8 }}
            className="relative"
          >
            <div className="glass rounded-2xl p-8 font-mono text-sm leading-relaxed neon-glow-green">
              <div className="flex gap-2 mb-6">
                <div className="w-3 h-3 rounded-full bg-destructive/60" />
                <div className="w-3 h-3 rounded-full bg-yellow-500/60" />
                <div className="w-3 h-3 rounded-full bg-primary/60" />
              </div>
              <p className="text-muted-foreground">
                <span className="text-accent">const</span>{" "}
                <span className="text-primary">developer</span> = {"{"}
              </p>
              <p className="pl-4 text-muted-foreground">
                <span className="text-foreground">name</span>:{" "}
                <span className="text-primary">"DERBAL MEHDI"</span>,
              </p>
              <p className="pl-4 text-muted-foreground">
                <span className="text-foreground">role</span>:{" "}
                <span className="text-primary">"Full Stack Developer"</span>,
              </p>
              <p className="pl-4 text-muted-foreground">
                <span className="text-foreground">passions</span>: [
                <span className="text-primary">"Clean Code"</span>,{" "}
                <span className="text-primary">"Bold Design"</span>],
              </p>
              <p className="pl-4 text-muted-foreground">
                <span className="text-foreground">available</span>:{" "}
                <span className="text-primary">true</span>,
              </p>
              <p className="text-muted-foreground">{"};"}</p>
            </div>
          </motion.div>

          {/* Right - Bio */}
          <motion.div
            initial={{ opacity: 0, x: 50 }}
            animate={inView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.8, delay: 0.2 }}
          >
            <p className="font-mono text-sm text-primary mb-4 tracking-widest uppercase">About Me</p>
            <h2 className="font-mono text-3xl sm:text-4xl font-bold mb-6">
              Crafting Digital
              <br />
              <span className="text-gradient">Experiences</span>
            </h2>
            <p className="text-muted-foreground text-lg leading-relaxed mb-8">
              I'm a Full Stack Developer specializing in React, Node.js, and Flutter.
              I craft high-performance web and cross-platform applications with clean code
              and bold design. Every project is an opportunity to push boundaries and
              deliver something extraordinary.
            </p>

            {/* Skill Tags */}
            <div className="flex flex-wrap gap-3">
              {skills.map((skill, i) => (
                <motion.span
                  key={skill}
                  initial={{ opacity: 0, scale: 0.8 }}
                  animate={inView ? { opacity: 1, scale: 1 } : {}}
                  transition={{ duration: 0.4, delay: 0.4 + i * 0.05 }}
                  className="px-4 py-2 glass rounded-lg text-sm font-mono text-foreground hover:border-primary/50 hover:text-primary transition-all duration-300 hover:scale-105 cursor-default"
                >
                  {skill}
                </motion.span>
              ))}
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default About;
