import { useState, useEffect, useRef } from "react";
import {
    getProjects, addProject, updateProject, deleteProject, type Project,
} from "@/lib/store";
import { Plus, Pencil, Trash2, X, Check, ExternalLink, Github, ImagePlus, ImageOff } from "lucide-react";

const CATEGORIES = ["Web", "Mobile", "Windows", "Desktop", "Other"];
const emptyForm = { title: "", description: "", tech: "", category: "Web", githubUrl: "", liveUrl: "" };

const ProjectsManager = () => {
    const [projects, setProjects] = useState<Project[]>([]);
    const [showForm, setShowForm] = useState(false);
    const [editingId, setEditingId] = useState<string | null>(null);
    const [form, setForm] = useState(emptyForm);
    const [images, setImages] = useState<string[]>([]);
    const [saved, setSaved] = useState(false);
    const fileInputRef = useRef<HTMLInputElement>(null);

    const reload = async () => {
        const data = await getProjects();
        setProjects(data);
    };
    useEffect(() => { reload(); }, []);

    const handleImageChange = (e: React.ChangeEvent<HTMLInputElement>) => {
        const files = Array.from(e.target.files ?? []);
        if (!files.length) return;

        const oversized = files.filter(f => f.size > 10 * 1024 * 1024);
        if (oversized.length) { alert(`${oversized.length} file(s) exceed 10 MB and were skipped.`); }

        const valid = files.filter(f => f.size <= 10 * 1024 * 1024);
        valid.forEach(file => {
            const reader = new FileReader();
            reader.onload = () => {
                setImages(prev => [...prev, reader.result as string]);
            };
            reader.readAsDataURL(file);
        });
        // reset so same files can be re-added
        if (fileInputRef.current) fileInputRef.current.value = "";
    };

    const removeImage = (idx: number) => setImages(prev => prev.filter((_, i) => i !== idx));

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();
        const techArray = form.tech.split(",").map(t => t.trim()).filter(Boolean);
        const payload = { ...form, tech: techArray, images: images.length ? images : undefined };
        if (editingId) {
            await updateProject(editingId, payload);
        } else {
            await addProject(payload);
        }
        await reload();
        setForm(emptyForm);
        setImages([]);
        setShowForm(false);
        setEditingId(null);
        setSaved(true);
        setTimeout(() => setSaved(false), 2000);
    };

    const startEdit = (p: Project) => {
        setEditingId(p.id);
        setForm({ title: p.title, description: p.description, tech: p.tech.join(", "), category: p.category, githubUrl: p.githubUrl ?? "", liveUrl: p.liveUrl ?? "" });
        setImages(p.images ?? []);
        setShowForm(true);
        window.scrollTo({ top: 0, behavior: "smooth" });
    };

    const handleDelete = async (id: string) => { if (confirm("Delete this project?")) { await deleteProject(id); await reload(); } };
    const cancelForm = () => { setShowForm(false); setEditingId(null); setForm(emptyForm); setImages([]); };

    return (
        <div className="space-y-6">
            {/* Header */}
            <div className="flex items-center justify-between">
                <p className="font-mono text-sm text-muted-foreground">{projects.length} project{projects.length !== 1 ? "s" : ""}</p>
                <button onClick={() => { setShowForm(!showForm); setEditingId(null); setForm(emptyForm); setImages([]); }}
                    className="flex items-center gap-2 px-4 py-2 bg-primary text-primary-foreground font-mono text-sm rounded-lg hover:shadow-lg hover:shadow-primary/25 hover:scale-[1.02] transition-all duration-300">
                    <Plus className="w-4 h-4" /> Add Project
                </button>
            </div>

            {saved && (
                <div className="flex items-center gap-2 px-4 py-3 bg-green-500/10 border border-green-500/20 rounded-lg text-green-400 font-mono text-sm">
                    <Check className="w-4 h-4" /> Saved successfully
                </div>
            )}

            {/* Form */}
            {showForm && (
                <form onSubmit={handleSubmit} className="glass rounded-2xl p-6 border border-primary/20 space-y-4">
                    <div className="flex items-center justify-between mb-2">
                        <h3 className="font-mono font-bold text-sm uppercase tracking-wider text-primary">
                            {editingId ? "Edit Project" : "New Project"}
                        </h3>
                        <button type="button" onClick={cancelForm} className="text-muted-foreground hover:text-foreground transition-colors">
                            <X className="w-4 h-4" />
                        </button>
                    </div>

                    {/* ── Multi-Image Upload ── */}
                    <div>
                        <label className="block font-mono text-xs text-muted-foreground mb-1.5 uppercase tracking-wider">
                            Project Images ({images.length} added)
                        </label>

                        {/* Upload button */}
                        <button type="button" onClick={() => fileInputRef.current?.click()}
                            className="w-full h-28 rounded-xl border-2 border-dashed border-border hover:border-primary/50 bg-muted/30 hover:bg-muted/50 flex flex-col items-center justify-center gap-2 transition-all duration-300 group mb-3">
                            <ImagePlus className="w-7 h-7 text-muted-foreground group-hover:text-primary transition-colors" />
                            <p className="font-mono text-xs text-muted-foreground group-hover:text-foreground transition-colors">
                                Click to add images <span className="text-muted-foreground/60">(multiple supported)</span>
                            </p>
                            <p className="font-mono text-[10px] text-muted-foreground/50">PNG · JPG · WebP — max 10 MB each</p>
                        </button>
                        <input ref={fileInputRef} type="file" accept="image/png,image/jpeg,image/webp,image/gif" multiple className="hidden" onChange={handleImageChange} />

                        {/* Preview grid */}
                        {images.length > 0 && (
                            <div className="grid grid-cols-3 sm:grid-cols-4 gap-2">
                                {images.map((src, idx) => (
                                    <div key={idx} className="relative group aspect-video rounded-lg overflow-hidden border border-border">
                                        <img src={src} alt={`img-${idx}`} className="w-full h-full object-cover" />
                                        {/* Overlay on hover */}
                                        <div className="absolute inset-0 bg-black/60 opacity-0 group-hover:opacity-100 transition-opacity flex flex-col items-center justify-center gap-1">
                                            <span className="font-mono text-[10px] text-white/70">
                                                {idx === 0 ? "Cover" : `#${idx + 1}`}
                                            </span>
                                            <button type="button" onClick={() => removeImage(idx)}
                                                className="p-1.5 bg-red-500/80 rounded-lg text-white hover:bg-red-500 transition-colors">
                                                <ImageOff className="w-3.5 h-3.5" />
                                            </button>
                                        </div>
                                        {idx === 0 && (
                                            <span className="absolute top-1 left-1 px-1.5 py-0.5 bg-primary text-primary-foreground font-mono text-[9px] rounded">COVER</span>
                                        )}
                                    </div>
                                ))}
                            </div>
                        )}
                    </div>

                    <div className="grid sm:grid-cols-2 gap-4">
                        <div>
                            <label className="block font-mono text-xs text-muted-foreground mb-1.5 uppercase tracking-wider">Title *</label>
                            <input required value={form.title} onChange={e => setForm({ ...form, title: e.target.value })}
                                className="w-full px-3 py-2.5 bg-muted/50 border border-border rounded-lg font-sans text-sm text-foreground focus:outline-none focus:border-primary/50 transition-colors" placeholder="Project name" />
                        </div>
                        <div>
                            <label className="block font-mono text-xs text-muted-foreground mb-1.5 uppercase tracking-wider">Category</label>
                            <select value={form.category} onChange={e => setForm({ ...form, category: e.target.value })}
                                className="w-full px-3 py-2.5 bg-muted/50 border border-border rounded-lg font-sans text-sm text-foreground focus:outline-none focus:border-primary/50 transition-colors">
                                {CATEGORIES.map(c => <option key={c} value={c}>{c}</option>)}
                            </select>
                        </div>
                    </div>

                    <div>
                        <label className="block font-mono text-xs text-muted-foreground mb-1.5 uppercase tracking-wider">Description *</label>
                        <textarea required rows={3} value={form.description} onChange={e => setForm({ ...form, description: e.target.value })}
                            className="w-full px-3 py-2.5 bg-muted/50 border border-border rounded-lg font-sans text-sm text-foreground resize-none focus:outline-none focus:border-primary/50 transition-colors" placeholder="Brief project description..." />
                    </div>

                    <div>
                        <label className="block font-mono text-xs text-muted-foreground mb-1.5 uppercase tracking-wider">Tech Stack (comma-separated)</label>
                        <input value={form.tech} onChange={e => setForm({ ...form, tech: e.target.value })}
                            className="w-full px-3 py-2.5 bg-muted/50 border border-border rounded-lg font-sans text-sm text-foreground focus:outline-none focus:border-primary/50 transition-colors" placeholder="React, TypeScript, Node.js" />
                    </div>

                    <div className="grid sm:grid-cols-2 gap-4">
                        <div>
                            <label className="block font-mono text-xs text-muted-foreground mb-1.5 uppercase tracking-wider">GitHub URL</label>
                            <input value={form.githubUrl} onChange={e => setForm({ ...form, githubUrl: e.target.value })}
                                className="w-full px-3 py-2.5 bg-muted/50 border border-border rounded-lg font-sans text-sm text-foreground focus:outline-none focus:border-primary/50 transition-colors" placeholder="https://github.com/..." />
                        </div>
                        <div>
                            <label className="block font-mono text-xs text-muted-foreground mb-1.5 uppercase tracking-wider">Live Demo URL</label>
                            <input value={form.liveUrl} onChange={e => setForm({ ...form, liveUrl: e.target.value })}
                                className="w-full px-3 py-2.5 bg-muted/50 border border-border rounded-lg font-sans text-sm text-foreground focus:outline-none focus:border-primary/50 transition-colors" placeholder="https://..." />
                        </div>
                    </div>

                    <div className="flex gap-3 pt-2">
                        <button type="submit"
                            className="flex-1 py-2.5 bg-primary text-primary-foreground font-mono text-sm font-semibold rounded-lg hover:shadow-lg hover:shadow-primary/25 transition-all duration-300">
                            {editingId ? "Save Changes" : "Add Project"}
                        </button>
                        <button type="button" onClick={cancelForm}
                            className="px-5 py-2.5 glass font-mono text-sm rounded-lg text-muted-foreground hover:text-foreground transition-colors">
                            Cancel
                        </button>
                    </div>
                </form>
            )}

            {/* Project List */}
            <div className="space-y-3">
                {projects.length === 0 && <div className="text-center py-12 text-muted-foreground font-mono text-sm">No projects yet. Add your first one!</div>}
                {projects.map(project => (
                    <div key={project.id} className="glass rounded-xl p-4 flex items-start gap-4 group hover:border-primary/20 transition-all duration-300">
                        {project.images?.[0] ? (
                            <img src={project.images[0]} alt={project.title} className="w-14 h-14 rounded-lg object-cover flex-shrink-0 border border-border" />
                        ) : (
                            <div className={`w-14 h-14 rounded-lg bg-gradient-to-br ${project.color} flex-shrink-0 border border-border`} />
                        )}
                        <div className="flex-1 min-w-0">
                            <div className="flex items-center gap-2 mb-1">
                                <h3 className="font-mono font-bold text-sm truncate">{project.title}</h3>
                                <span className="px-2 py-0.5 bg-muted rounded text-xs font-mono text-muted-foreground flex-shrink-0">{project.category}</span>
                                {project.images && project.images.length > 0 && (
                                    <span className="px-2 py-0.5 bg-primary/10 border border-primary/20 rounded text-[10px] font-mono text-primary flex-shrink-0">
                                        {project.images.length} img{project.images.length > 1 ? "s" : ""}
                                    </span>
                                )}
                            </div>
                            <p className="text-muted-foreground text-xs leading-relaxed line-clamp-2 mb-2">{project.description}</p>
                            <div className="flex flex-wrap gap-1.5">
                                {project.tech.slice(0, 4).map(t => (
                                    <span key={t} className="px-2 py-0.5 bg-muted rounded text-xs font-mono text-muted-foreground">{t}</span>
                                ))}
                            </div>
                        </div>
                        <div className="flex items-center gap-1 flex-shrink-0">
                            {project.githubUrl && project.githubUrl !== "#" && (
                                <a href={project.githubUrl} target="_blank" rel="noopener noreferrer" className="p-2 text-muted-foreground hover:text-foreground transition-colors"><Github className="w-4 h-4" /></a>
                            )}
                            {project.liveUrl && project.liveUrl !== "#" && (
                                <a href={project.liveUrl} target="_blank" rel="noopener noreferrer" className="p-2 text-muted-foreground hover:text-foreground transition-colors"><ExternalLink className="w-4 h-4" /></a>
                            )}
                            <button onClick={() => startEdit(project)} className="p-2 text-muted-foreground hover:text-primary transition-colors"><Pencil className="w-4 h-4" /></button>
                            <button onClick={() => handleDelete(project.id)} className="p-2 text-muted-foreground hover:text-red-400 transition-colors"><Trash2 className="w-4 h-4" /></button>
                        </div>
                    </div>
                ))}
            </div>
        </div>
    );
};

export default ProjectsManager;
