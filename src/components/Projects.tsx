import { motion, useInView } from "framer-motion";
import { useRef, useState, useEffect } from "react";
import { ExternalLink, Github, Images } from "lucide-react";
import { getProjects, type Project } from "@/lib/store";
import ProjectDetailModal from "@/components/ProjectDetailModal";

const filters = ["All", "Web", "Mobile", "Windows", "Desktop", "Other"];

const Projects = () => {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: "-100px" });
  const [activeFilter, setActiveFilter] = useState("All");
  const [projects, setProjects] = useState<Project[]>([]);
  const [selected, setSelected] = useState<Project | null>(null);

  useEffect(() => {
    const fetchProjects = async () => {
      const data = await getProjects();
      setProjects(data);
    };
    fetchProjects();
  }, []);

  const filtered =
    activeFilter === "All"
      ? projects
      : projects.filter((p) => p.category === activeFilter);

  return (
    <>
      <section id="projects" className="py-32 relative grain">
        <div className="container mx-auto px-6" ref={ref}>
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={inView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.6 }}
            className="text-center mb-12"
          >
            <p className="font-mono text-sm text-primary mb-4 tracking-widest uppercase">Portfolio</p>
            <h2 className="font-mono text-3xl sm:text-4xl font-bold">
              Featured <span className="text-gradient">Projects</span>
            </h2>
          </motion.div>

          {/* Filters */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={inView ? { opacity: 1 } : {}}
            transition={{ delay: 0.3 }}
            className="flex flex-wrap justify-center gap-3 mb-16"
          >
            {filters.map((f) => (
              <button
                key={f}
                onClick={() => setActiveFilter(f)}
                data-hover
                className={`px-5 py-2 rounded-lg font-mono text-sm transition-all duration-300 ${activeFilter === f
                  ? "bg-primary text-primary-foreground"
                  : "glass text-muted-foreground hover:text-foreground hover:border-primary/30"
                  }`}
              >
                {f}
              </button>
            ))}
          </motion.div>

          {/* Project Cards */}
          <div className="grid md:grid-cols-2 gap-8">
            {filtered.map((project, i) => {
              const coverImage = project.images?.[0];
              const hasGithub = project.githubUrl && project.githubUrl !== "#";
              const hasLive = project.liveUrl && project.liveUrl !== "#";

              return (
                <motion.div
                  key={project.id}
                  initial={{ opacity: 0, y: 50 }}
                  animate={inView ? { opacity: 1, y: 0 } : {}}
                  transition={{ duration: 0.6, delay: 0.2 + i * 0.15 }}
                  className="glass rounded-2xl overflow-hidden group hover:scale-[1.02] transition-transform duration-500 border-glow cursor-pointer"
                  onClick={() => setSelected(project)}
                >
                  {/* Preview Area */}
                  {coverImage ? (
                    <div className="h-48 relative overflow-hidden">
                      <img
                        src={coverImage}
                        alt={project.title}
                        className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
                      />
                      <div className="absolute inset-0 bg-gradient-to-t from-background/60 to-transparent" />
                      {/* Image count badge */}
                      {(project.images?.length ?? 0) > 1 && (
                        <div className="absolute top-3 right-3 flex items-center gap-1 px-2.5 py-1 glass rounded-lg font-mono text-xs text-foreground">
                          <Images className="w-3 h-3" />
                          {project.images!.length}
                        </div>
                      )}
                    </div>
                  ) : (
                    <div className={`h-48 bg-gradient-to-br ${project.color} relative overflow-hidden`}>
                      <div className="absolute inset-0 grid-pattern opacity-50" />
                      <div className="absolute inset-0 flex items-center justify-center">
                        <span className="font-mono text-2xl font-bold text-foreground/20 group-hover:text-foreground/40 transition-colors">
                          {project.title}
                        </span>
                      </div>
                    </div>
                  )}

                  <div className="p-6">
                    <h3 className="font-mono text-xl font-bold mb-2 group-hover:text-primary transition-colors">
                      {project.title}
                    </h3>
                    <p className="text-muted-foreground text-sm mb-4 leading-relaxed line-clamp-2">
                      {project.description}
                    </p>
                    <div className="flex flex-wrap gap-2 mb-6">
                      {project.tech.map((t) => (
                        <span key={t} className="px-3 py-1 bg-muted rounded-md text-xs font-mono text-muted-foreground">
                          {t}
                        </span>
                      ))}
                    </div>
                    <div className="flex gap-4">
                      {hasGithub && (
                        <a
                          href={project.githubUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          data-hover
                          onClick={(e) => e.stopPropagation()}
                          className="flex items-center gap-2 text-sm text-muted-foreground hover:text-primary transition-colors font-mono"
                        >
                          <Github className="w-4 h-4" /> Code
                        </a>
                      )}
                      {hasLive && (
                        <a
                          href={project.liveUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          data-hover
                          onClick={(e) => e.stopPropagation()}
                          className="flex items-center gap-2 text-sm text-muted-foreground hover:text-primary transition-colors font-mono"
                        >
                          <ExternalLink className="w-4 h-4" /> Live Demo
                        </a>
                      )}
                      <span className="ml-auto font-mono text-xs text-muted-foreground/50 group-hover:text-primary/50 transition-colors">
                        View details →
                      </span>
                    </div>
                  </div>
                </motion.div>
              );
            })}

            {filtered.length === 0 && (
              <div className="col-span-2 text-center py-12 text-muted-foreground font-mono text-sm">
                No projects in this category yet.
              </div>
            )}
          </div>
        </div>
      </section>

      {/* Detail Modal */}
      {selected && (
        <ProjectDetailModal project={selected} onClose={() => setSelected(null)} />
      )}
    </>
  );
};

export default Projects;
