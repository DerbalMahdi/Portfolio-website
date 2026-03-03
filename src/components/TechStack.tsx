import { motion, useInView } from "framer-motion";
import { useRef } from "react";

const categories = [
  {
    title: "Frontend",
    techs: ["React", "Next.js", "TypeScript", "Tailwind CSS", "Framer Motion"],
  },
  {
    title: "Backend",
    techs: ["Node.js", "Express", "PostgreSQL", "MongoDB", "GraphQL"],
  },
  {
    title: "Mobile & Desktop",
    techs: ["Flutter", "Dart", "React Native", "Electron", "Windows"],
  },
  {
    title: "DevOps & Tools",
    techs: ["Docker", "Git", "CI/CD", "Firebase", "AWS"],
  },
];

const allTechs = categories.flatMap((c) => c.techs);

const TechStack = () => {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: "-100px" });

  return (
    <section id="stack" className="py-32 relative overflow-hidden">
      <div className="container mx-auto px-6" ref={ref}>
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <p className="font-mono text-sm text-primary mb-4 tracking-widest uppercase">Tech Stack</p>
          <h2 className="font-mono text-3xl sm:text-4xl font-bold">
            Tools I <span className="text-gradient">Work With</span>
          </h2>
        </motion.div>

        {/* Marquee */}
        <div className="relative mb-20 overflow-hidden py-4">
          <div className="absolute left-0 top-0 bottom-0 w-32 bg-gradient-to-r from-background to-transparent z-10" />
          <div className="absolute right-0 top-0 bottom-0 w-32 bg-gradient-to-l from-background to-transparent z-10" />
          <div className="flex animate-marquee whitespace-nowrap">
            {[...allTechs, ...allTechs].map((tech, i) => (
              <span
                key={i}
                className="mx-6 font-mono text-lg text-muted-foreground/40 hover:text-primary transition-colors duration-300 cursor-default"
              >
                {tech}
              </span>
            ))}
          </div>
        </div>

        {/* Category Cards */}
        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {categories.map((cat, ci) => (
            <motion.div
              key={cat.title}
              initial={{ opacity: 0, y: 40 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.6, delay: 0.2 + ci * 0.1 }}
              className="glass rounded-2xl p-6 border-glow group hover:scale-[1.02] transition-transform duration-300"
            >
              <h3 className="font-mono text-sm font-bold text-primary mb-4">{cat.title}</h3>
              <div className="space-y-3">
                {cat.techs.map((tech) => (
                  <p key={tech} className="text-sm text-muted-foreground group-hover:text-foreground transition-colors">
                    {tech}
                  </p>
                ))}
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default TechStack;
