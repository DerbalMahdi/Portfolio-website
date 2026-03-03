import { useState, useEffect } from "react";
import { LayoutGrid, MessageSquare, LogOut, Shield } from "lucide-react";
import AdminLogin from "@/components/admin/AdminLogin";
import ProjectsManager from "@/components/admin/ProjectsManager";
import MessagesInbox from "@/components/admin/MessagesInbox";
import { getMessages } from "@/lib/store";

type Tab = "projects" | "messages";

const Admin = () => {
    const [isAuth, setIsAuth] = useState(
        () => sessionStorage.getItem("admin_auth") === "true"
    );
    const [activeTab, setActiveTab] = useState<Tab>("projects");
    const [unreadCount, setUnreadCount] = useState(0);

    const reloadUnread = async () => {
        const msgs = await getMessages();
        setUnreadCount(msgs.filter(m => !m.read).length);
    };

    useEffect(() => {
        if (isAuth) reloadUnread();
    }, [isAuth]);

    const handleLogout = () => {
        sessionStorage.removeItem("admin_auth");
        setIsAuth(false);
    };

    if (!isAuth) {
        return <AdminLogin onLogin={() => setIsAuth(true)} />;
    }

    return (
        <div className="min-h-screen bg-background text-foreground">
            {/* Subtle background glow */}
            <div className="fixed inset-0 overflow-hidden pointer-events-none">
                <div className="absolute top-0 left-1/4 w-[600px] h-[400px] bg-primary/3 rounded-full blur-3xl" />
            </div>

            {/* Top Bar */}
            <header className="sticky top-0 z-50 border-b border-border bg-background/80 backdrop-blur-xl">
                <div className="container mx-auto px-6 h-16 flex items-center justify-between">
                    <div className="flex items-center gap-3">
                        <div className="w-8 h-8 rounded-lg bg-primary/10 border border-primary/20 flex items-center justify-center">
                            <Shield className="w-4 h-4 text-primary" />
                        </div>
                        <div>
                            <span className="font-mono font-bold text-sm">Admin Panel</span>
                            <span className="font-mono text-xs text-muted-foreground ml-2">Portfolio Manager</span>
                        </div>
                    </div>

                    <button
                        onClick={handleLogout}
                        className="flex items-center gap-2 px-4 py-2 glass rounded-lg font-mono text-xs text-muted-foreground hover:text-foreground hover:border-border/80 transition-all"
                    >
                        <LogOut className="w-3.5 h-3.5" /> Logout
                    </button>
                </div>
            </header>

            <div className="container mx-auto px-6 py-8 max-w-4xl">
                {/* Tab Navigation */}
                <div className="flex gap-2 mb-8 p-1 glass rounded-xl border border-border w-fit">
                    <button
                        onClick={() => setActiveTab("projects")}
                        className={`flex items-center gap-2 px-5 py-2.5 rounded-lg font-mono text-sm transition-all duration-300 ${activeTab === "projects"
                            ? "bg-primary text-primary-foreground shadow-lg shadow-primary/20"
                            : "text-muted-foreground hover:text-foreground"
                            }`}
                    >
                        <LayoutGrid className="w-4 h-4" />
                        Projects
                    </button>
                    <button
                        onClick={() => setActiveTab("messages")}
                        className={`flex items-center gap-2 px-5 py-2.5 rounded-lg font-mono text-sm transition-all duration-300 relative ${activeTab === "messages"
                            ? "bg-primary text-primary-foreground shadow-lg shadow-primary/20"
                            : "text-muted-foreground hover:text-foreground"
                            }`}
                    >
                        <MessageSquare className="w-4 h-4" />
                        Messages
                        {unreadCount > 0 && (
                            <span className="absolute -top-1.5 -right-1.5 w-5 h-5 bg-primary text-primary-foreground text-[10px] font-mono rounded-full flex items-center justify-center leading-none">
                                {unreadCount}
                            </span>
                        )}
                    </button>
                </div>

                {/* Tab Content */}
                <div>
                    {activeTab === "projects" && <ProjectsManager />}
                    {activeTab === "messages" && <MessagesInbox />}
                </div>
            </div>
        </div>
    );
};

export default Admin;
