import { useState, useEffect } from "react";
import { getMessages, deleteMessage, markAsRead, type Message } from "@/lib/store";
import { Trash2, MailOpen, Mail, Clock, User, AtSign, RefreshCw } from "lucide-react";

const MessagesInbox = () => {
    const [messages, setMessages] = useState<Message[]>([]);
    const [expanded, setExpanded] = useState<string | null>(null);

    const reload = async () => {
        const data = await getMessages();
        setMessages(data);
    };
    useEffect(() => { reload(); }, []);

    const handleDelete = async (id: string) => {
        if (confirm("Delete this message?")) {
            await deleteMessage(id);
            await reload();
        }
    };

    const handleExpand = async (id: string) => {
        if (expanded !== id) {
            await markAsRead(id);
            await reload();
        }
        setExpanded(expanded === id ? null : id);
    };

    const unread = messages.filter((m) => !m.read).length;

    const formatDate = (iso: string) => {
        const d = new Date(iso);
        return d.toLocaleDateString("en-GB", { day: "2-digit", month: "short", year: "numeric" }) +
            " · " + d.toLocaleTimeString("en-GB", { hour: "2-digit", minute: "2-digit" });
    };

    return (
        <div className="space-y-6">
            {/* Header row */}
            <div className="flex items-center justify-between">
                <div className="flex items-center gap-3">
                    <p className="font-mono text-sm text-muted-foreground">
                        {messages.length} message{messages.length !== 1 ? "s" : ""}
                    </p>
                    {unread > 0 && (
                        <span className="px-2 py-0.5 bg-primary/20 border border-primary/30 rounded-full text-xs font-mono text-primary">
                            {unread} unread
                        </span>
                    )}
                </div>
                <button
                    onClick={reload}
                    className="flex items-center gap-1.5 px-3 py-2 glass rounded-lg text-muted-foreground hover:text-foreground font-mono text-xs transition-colors"
                >
                    <RefreshCw className="w-3.5 h-3.5" /> Refresh
                </button>
            </div>

            {messages.length === 0 && (
                <div className="text-center py-16 text-muted-foreground font-mono text-sm space-y-2">
                    <MailOpen className="w-10 h-10 mx-auto opacity-20 mb-4" />
                    <p>No messages yet.</p>
                    <p className="text-xs opacity-60">Messages sent via the contact form will appear here.</p>
                </div>
            )}

            <div className="space-y-3">
                {messages.map((msg) => (
                    <div
                        key={msg.id}
                        className={`glass rounded-xl overflow-hidden transition-all duration-300 cursor-pointer ${!msg.read ? "border-primary/30" : "border-border"
                            }`}
                    >
                        {/* Collapsed row */}
                        <div
                            className="flex items-center gap-4 p-4 hover:bg-muted/20 transition-colors"
                            onClick={() => handleExpand(msg.id)}
                        >
                            {/* Unread indicator */}
                            <div className={`w-2 h-2 rounded-full flex-shrink-0 ${!msg.read ? "bg-primary" : "bg-transparent border border-border"}`} />

                            <div className={`${!msg.read ? "text-foreground" : "text-muted-foreground"} flex items-center gap-2 flex-shrink-0 min-w-0`}>
                                {!msg.read ? <Mail className="w-4 h-4 text-primary flex-shrink-0" /> : <MailOpen className="w-4 h-4 flex-shrink-0" />}
                                <span className="font-mono text-sm font-semibold truncate max-w-[120px]">{msg.name}</span>
                            </div>

                            <p className="text-sm text-muted-foreground truncate flex-1 hidden sm:block">
                                {msg.message}
                            </p>

                            <div className="flex items-center gap-1.5 text-muted-foreground flex-shrink-0">
                                <Clock className="w-3.5 h-3.5" />
                                <span className="font-mono text-xs">{formatDate(msg.timestamp)}</span>
                            </div>

                            <button
                                onClick={(e) => { e.stopPropagation(); handleDelete(msg.id); }}
                                className="p-1.5 text-muted-foreground hover:text-red-400 transition-colors flex-shrink-0"
                            >
                                <Trash2 className="w-4 h-4" />
                            </button>
                        </div>

                        {/* Expanded content */}
                        {expanded === msg.id && (
                            <div className="px-6 pb-5 pt-0 border-t border-border/50">
                                <div className="pt-4 space-y-3">
                                    <div className="flex flex-wrap gap-4">
                                        <div className="flex items-center gap-1.5 text-muted-foreground">
                                            <User className="w-3.5 h-3.5" />
                                            <span className="font-mono text-xs">{msg.name}</span>
                                        </div>
                                        <div className="flex items-center gap-1.5 text-muted-foreground">
                                            <AtSign className="w-3.5 h-3.5" />
                                            <a
                                                href={`mailto:${msg.email}`}
                                                className="font-mono text-xs text-primary hover:underline"
                                                onClick={(e) => e.stopPropagation()}
                                            >
                                                {msg.email}
                                            </a>
                                        </div>
                                    </div>
                                    <div className="bg-muted/30 rounded-lg p-4">
                                        <p className="text-sm text-foreground leading-relaxed whitespace-pre-wrap">{msg.message}</p>
                                    </div>
                                    <div className="flex justify-end gap-2">
                                        <a
                                            href={`mailto:${msg.email}?subject=Re: your message`}
                                            onClick={(e) => e.stopPropagation()}
                                            className="flex items-center gap-1.5 px-4 py-2 bg-primary text-primary-foreground font-mono text-xs rounded-lg hover:shadow-lg hover:shadow-primary/25 transition-all duration-300"
                                        >
                                            <Mail className="w-3.5 h-3.5" /> Reply
                                        </a>
                                        <button
                                            onClick={(e) => { e.stopPropagation(); handleDelete(msg.id); }}
                                            className="flex items-center gap-1.5 px-4 py-2 glass font-mono text-xs rounded-lg text-red-400 hover:border-red-400/30 transition-colors"
                                        >
                                            <Trash2 className="w-3.5 h-3.5" /> Delete
                                        </button>
                                    </div>
                                </div>
                            </div>
                        )}
                    </div>
                ))}
            </div>
        </div>
    );
};

export default MessagesInbox;
