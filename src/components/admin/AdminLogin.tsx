import { useState } from "react";
import { Lock, Eye, EyeOff, Shield } from "lucide-react";

// Password now managed via .env (VITE_ADMIN_PASSWORD)

interface AdminLoginProps {
    onLogin: () => void;
}

const AdminLogin = ({ onLogin }: AdminLoginProps) => {
    const [password, setPassword] = useState("");
    const [showPw, setShowPw] = useState(false);
    const [error, setError] = useState("");
    const [shake, setShake] = useState(false);

    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault();
        const adminPassword = import.meta.env.VITE_ADMIN_PASSWORD || "admin123";
        if (password === adminPassword) {
            sessionStorage.setItem("admin_auth", "true");
            onLogin();
        } else {
            setError("Incorrect password. Try again.");
            setShake(true);
            setTimeout(() => setShake(false), 500);
        }
    };

    return (
        <div className="min-h-screen bg-background flex items-center justify-center px-4">
            {/* Subtle background glow */}
            <div className="absolute inset-0 overflow-hidden pointer-events-none">
                <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[500px] h-[500px] bg-primary/5 rounded-full blur-3xl" />
            </div>

            <div
                className={`w-full max-w-sm glass rounded-2xl p-8 border border-border relative transition-all duration-300 ${shake ? "animate-pulse border-red-500/50" : ""
                    }`}
            >
                {/* Icon */}
                <div className="flex justify-center mb-6">
                    <div className="w-14 h-14 rounded-2xl bg-primary/10 border border-primary/20 flex items-center justify-center">
                        <Shield className="w-7 h-7 text-primary" />
                    </div>
                </div>

                <h1 className="font-mono text-2xl font-bold text-center mb-1">Admin Panel</h1>
                <p className="font-mono text-xs text-muted-foreground text-center mb-8 tracking-wider uppercase">
                    Enter password to continue
                </p>

                <form onSubmit={handleSubmit} className="space-y-5">
                    <div className="relative">
                        <Lock className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
                        <input
                            type={showPw ? "text" : "password"}
                            value={password}
                            onChange={(e) => { setPassword(e.target.value); setError(""); }}
                            placeholder="Password"
                            className="w-full pl-10 pr-10 py-3 bg-muted/50 border border-border rounded-lg font-mono text-sm text-foreground placeholder:text-muted-foreground/50 focus:outline-none focus:border-primary/50 transition-colors"
                            autoFocus
                        />
                        <button
                            type="button"
                            onClick={() => setShowPw(!showPw)}
                            className="absolute right-3 top-1/2 -translate-y-1/2 text-muted-foreground hover:text-foreground transition-colors"
                        >
                            {showPw ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
                        </button>
                    </div>

                    {error && (
                        <p className="text-xs font-mono text-red-400 text-center">{error}</p>
                    )}

                    <button
                        type="submit"
                        className="w-full py-3 bg-primary text-primary-foreground font-mono font-semibold text-sm rounded-lg hover:shadow-lg hover:shadow-primary/25 hover:scale-[1.02] transition-all duration-300"
                    >
                        Access Panel
                    </button>
                </form>
            </div>
        </div>
    );
};

export default AdminLogin;
