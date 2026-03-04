import { useState, useEffect, useCallback } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { X, Github, ExternalLink, ChevronLeft, ChevronRight, Tag } from "lucide-react";
import { type Project } from "@/lib/store";

interface ProjectDetailModalProps {
    project: Project | null;
    onClose: () => void;
}

const ProjectDetailModal = ({ project, onClose }: ProjectDetailModalProps) => {
    const [activeImg, setActiveImg] = useState(0);

    // Reset image index when a new project opens
    useEffect(() => { setActiveImg(0); }, [project]);

    // Close on Escape key
    const handleKey = useCallback((e: KeyboardEvent) => {
        if (e.key === "Escape") onClose();
        if (e.key === "ArrowRight" && project?.images) setActiveImg(i => (i + 1) % project.images!.length);
        if (e.key === "ArrowLeft" && project?.images) setActiveImg(i => (i - 1 + project.images!.length) % project.images!.length);
    }, [onClose, project]);

    useEffect(() => {
        window.addEventListener("keydown", handleKey);
        return () => window.removeEventListener("keydown", handleKey);
    }, [handleKey]);

    if (!project) return null;

    const images = project.images ?? [];
    const hasGithub = project.githubUrl && project.githubUrl !== "#";
    const hasLive = project.liveUrl && project.liveUrl !== "#";

    return (
        <AnimatePresence>
            {/* Backdrop */}
            <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                className="fixed inset-0 z-50 bg-black/80 backdrop-blur-sm flex items-center justify-center p-4"
                onClick={onClose}
            >
                {/* Panel */}
                <motion.div
                    initial={{ opacity: 0, scale: 0.94, y: 20 }}
                    animate={{ opacity: 1, scale: 1, y: 0 }}
                    exit={{ opacity: 0, scale: 0.94, y: 20 }}
                    transition={{ duration: 0.3, ease: "easeOut" }}
                    className="relative w-full max-w-3xl max-h-[90vh] overflow-y-auto bg-background border border-border rounded-2xl shadow-2xl"
                    onClick={e => e.stopPropagation()}
                >
                    {/* Close button */}
                    <button
                        onClick={onClose}
                        className="absolute top-4 right-4 z-10 w-9 h-9 glass rounded-xl flex items-center justify-center text-muted-foreground hover:text-foreground hover:border-border/80 transition-all"
                    >
                        <X className="w-4 h-4" />
                    </button>

                    {/* ── Image Gallery ── */}
                    {images.length > 0 ? (
                        <div className="relative">
                            {/* Main image */}
                            <div className="relative overflow-hidden rounded-t-2xl bg-muted" style={{ aspectRatio: "16/9" }}>
                                <AnimatePresence mode="wait">
                                    <motion.img
                                        key={activeImg}
                                        src={images[activeImg]}
                                        alt={`${project.title} screenshot ${activeImg + 1}`}
                                        initial={{ opacity: 0 }}
                                        animate={{ opacity: 1 }}
                                        exit={{ opacity: 0 }}
                                        transition={{ duration: 0.25 }}
                                        className="w-full h-full object-contain bg-black/40"
                                    />
                                </AnimatePresence>

                                {/* Gradient overlay at bottom */}
                                <div className="absolute inset-x-0 bottom-0 h-1/3 bg-gradient-to-t from-background to-transparent" />

                                {/* Prev / Next arrows */}
                                {images.length > 1 && (
                                    <>
                                        <button
                                            onClick={() => setActiveImg(i => (i - 1 + images.length) % images.length)}
                                            className="absolute left-3 top-1/2 -translate-y-1/2 w-9 h-9 glass rounded-xl flex items-center justify-center text-foreground hover:border-border/80 transition-all"
                                        >
                                            <ChevronLeft className="w-5 h-5" />
                                        </button>
                                        <button
                                            onClick={() => setActiveImg(i => (i + 1) % images.length)}
                                            className="absolute right-3 top-1/2 -translate-y-1/2 w-9 h-9 glass rounded-xl flex items-center justify-center text-foreground hover:border-border/80 transition-all"
                                        >
                                            <ChevronRight className="w-5 h-5" />
                                        </button>
                                        {/* Counter */}
                                        <span className="absolute bottom-4 right-4 px-2.5 py-1 glass rounded-lg font-mono text-xs text-muted-foreground">
                                            {activeImg + 1} / {images.length}
                                        </span>
                                    </>
                                )}
                            </div>

                            {/* Thumbnail strip */}
                            {images.length > 1 && (
                                <div className="flex gap-2 px-6 pt-4 overflow-x-auto pb-1 scrollbar-none">
                                    {images.map((src, idx) => (
                                        <button
                                            key={idx}
                                            onClick={() => setActiveImg(idx)}
                                            className={`flex-shrink-0 w-16 h-10 rounded-lg overflow-hidden border-2 transition-all duration-200 ${idx === activeImg ? "border-primary scale-105" : "border-transparent opacity-60 hover:opacity-100"
                                                }`}
                                        >
                                            <img src={src} alt={`thumb-${idx}`} className="w-full h-full object-cover" />
                                        </button>
                                    ))}
                                </div>
                            )}
                        </div>
                    ) : (
                        /* No images — gradient banner */
                        <div className={`h-48 bg-gradient-to-br ${project.color} rounded-t-2xl relative overflow-hidden`}>
                            <div className="absolute inset-0 grid-pattern opacity-30" />
                            <div className="absolute inset-0 flex items-center justify-center">
                                <span className="font-mono text-3xl font-bold text-foreground/20">{project.title}</span>
                            </div>
                        </div>
                    )}

                    {/* ── Content ── */}
                    <div className="px-6 py-6 space-y-5">
                        {/* Title + category */}
                        <div className="flex items-start justify-between gap-4">
                            <div>
                                <h2 className="font-mono text-2xl font-bold mb-1">{project.title}</h2>
                                <span className="inline-block px-3 py-1 bg-muted rounded-lg font-mono text-xs text-muted-foreground">
                                    {project.category}
                                </span>
                            </div>
                            {/* CTA buttons */}
                            <div className="flex gap-2 flex-shrink-0">
                                {hasGithub && (
                                    <a
                                        href={project.githubUrl}
                                        target="_blank"
                                        rel="noopener noreferrer"
                                        className="flex items-center gap-2 px-4 py-2.5 glass rounded-xl font-mono text-sm text-muted-foreground hover:text-foreground hover:border-border/80 transition-all"
                                    >
                                        <Github className="w-4 h-4" /> Code
                                    </a>
                                )}
                                {hasLive && (
                                    <a
                                        href={project.liveUrl}
                                        target="_blank"
                                        rel="noopener noreferrer"
                                        className="flex items-center gap-2 px-4 py-2.5 bg-primary text-primary-foreground rounded-xl font-mono text-sm hover:shadow-lg hover:shadow-primary/25 hover:scale-[1.02] transition-all duration-300"
                                    >
                                        <ExternalLink className="w-4 h-4" /> Live Demo
                                    </a>
                                )}
                            </div>
                        </div>

                        {/* Description */}
                        <p className="text-muted-foreground leading-relaxed">{project.description}</p>

                        {/* Tech stack */}
                        <div>
                            <div className="flex items-center gap-2 mb-3">
                                <Tag className="w-3.5 h-3.5 text-primary" />
                                <span className="font-mono text-xs text-muted-foreground uppercase tracking-wider">Tech Stack</span>
                            </div>
                            <div className="flex flex-wrap gap-2">
                                {project.tech.map(t => (
                                    <span key={t} className="px-3 py-1.5 bg-muted border border-border rounded-lg font-mono text-xs text-muted-foreground hover:text-foreground hover:border-primary/30 transition-colors">
                                        {t}
                                    </span>
                                ))}
                            </div>
                        </div>

                        {/* Links section (if both missing, don't render) */}
                        {(hasGithub || hasLive) && (
                            <div className="border-t border-border pt-4 flex flex-wrap gap-3">
                                {hasGithub && (
                                    <a href={project.githubUrl} target="_blank" rel="noopener noreferrer"
                                        className="flex items-center gap-2 text-sm font-mono text-muted-foreground hover:text-primary transition-colors">
                                        <Github className="w-4 h-4" />
                                        {project.githubUrl}
                                    </a>
                                )}
                                {hasLive && (
                                    <a href={project.liveUrl} target="_blank" rel="noopener noreferrer"
                                        className="flex items-center gap-2 text-sm font-mono text-muted-foreground hover:text-primary transition-colors">
                                        <ExternalLink className="w-4 h-4" />
                                        {project.liveUrl}
                                    </a>
                                )}
                            </div>
                        )}
                    </div>
                </motion.div>
            </motion.div>
        </AnimatePresence>
    );
};

export default ProjectDetailModal;
