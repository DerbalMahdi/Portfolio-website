import { supabase } from "./supabase";

// ─── Types ───────────────────────────────────────────────────────────────────

export interface Project {
    id: string;
    title: string;
    description: string;
    tech: string[];
    category: string;
    color: string;
    githubUrl?: string;
    liveUrl?: string;
    images?: string[];   // base64 array, multiple images
}

export interface Message {
    id: string;
    name: string;
    email: string;
    message: string;
    timestamp: string;
    read: boolean;
}

// ─── Projects ─────────────────────────────────────────────────────────────────

export async function getProjects(): Promise<Project[]> {
    const { data, error } = await supabase
        .from('projects')
        .select('*')
        .order('created_at', { ascending: true });

    if (error) {
        console.error("Error fetching projects:", error);
        return [];
    }

    // Adapt database snake_case to frontend camelCase if needed
    return (data || []).map(p => ({
        id: p.id,
        title: p.title,
        description: p.description,
        tech: p.tech,
        category: p.category,
        color: p.color,
        githubUrl: p.github_url,
        liveUrl: p.live_url,
        images: p.images
    }));
}

export async function addProject(project: Omit<Project, "id" | "color">): Promise<Project | null> {
    const { data, error } = await supabase
        .from('projects')
        .insert([{
            title: project.title,
            description: project.description,
            tech: project.tech,
            category: project.category,
            color: "from-primary/20 to-accent/20", // Default color
            github_url: project.githubUrl,
            live_url: project.liveUrl,
            images: project.images
        }])
        .select()
        .single();

    if (error) {
        console.error("Error adding project:", error);
        return null;
    }

    return {
        id: data.id,
        title: data.title,
        description: data.description,
        tech: data.tech,
        category: data.category,
        color: data.color,
        githubUrl: data.github_url,
        liveUrl: data.live_url,
        images: data.images
    };
}

export async function updateProject(id: string, data: Partial<Omit<Project, "id">>): Promise<void> {
    const updateData: any = {};
    if (data.title) updateData.title = data.title;
    if (data.description) updateData.description = data.description;
    if (data.tech) updateData.tech = data.tech;
    if (data.category) updateData.category = data.category;
    if (data.githubUrl) updateData.github_url = data.githubUrl;
    if (data.liveUrl) updateData.live_url = data.liveUrl;
    if (data.images) updateData.images = data.images;

    const { error } = await supabase
        .from('projects')
        .update(updateData)
        .eq('id', id);

    if (error) console.error("Error updating project:", error);
}

export async function deleteProject(id: string): Promise<void> {
    const { error } = await supabase
        .from('projects')
        .delete()
        .eq('id', id);

    if (error) console.error("Error deleting project:", error);
}

// ─── Messages ─────────────────────────────────────────────────────────────────

export async function getMessages(): Promise<Message[]> {
    const { data, error } = await supabase
        .from('messages')
        .select('*')
        .order('timestamp', { ascending: false });

    if (error) {
        console.error("Error fetching messages:", error);
        return [];
    }

    return (data || []).map(m => ({
        id: m.id,
        name: m.name,
        email: m.email,
        message: m.message,
        timestamp: m.timestamp,
        read: m.read
    }));
}

export async function addMessage(msg: Omit<Message, "id" | "timestamp" | "read">): Promise<void> {
    const { error } = await supabase
        .from('messages')
        .insert([{
            name: msg.name,
            email: msg.email,
            message: msg.message
        }]);

    if (error) console.error("Error adding message:", error);
}

export async function markAsRead(id: string): Promise<void> {
    const { error } = await supabase
        .from('messages')
        .update({ read: true })
        .eq('id', id);

    if (error) console.error("Error marking message as read:", error);
}

export async function deleteMessage(id: string): Promise<void> {
    const { error } = await supabase
        .from('messages')
        .delete()
        .eq('id', id);

    if (error) console.error("Error deleting message:", error);
}
