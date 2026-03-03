import { motion, useInView } from "framer-motion";
import { useRef, useState } from "react";
import { Github, Linkedin, Twitter, MessageCircle, Copy, Check, Send } from "lucide-react";
import { addMessage } from "@/lib/store";

const Contact = () => {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: "-100px" });
  const [copied, setCopied] = useState(false);
  const [submitted, setSubmitted] = useState(false);
  const [form, setForm] = useState({ name: "", email: "", message: "" });

  const copyEmail = () => {
    navigator.clipboard.writeText("hello@developer.com");
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    await addMessage({ name: form.name, email: form.email, message: form.message });
    setSubmitted(true);
    setForm({ name: "", email: "", message: "" });
    setTimeout(() => setSubmitted(false), 4000);
  };

  const socials = [
    { icon: Github, href: "#", label: "GitHub" },
    { icon: Linkedin, href: "#", label: "LinkedIn" },
    { icon: Twitter, href: "#", label: "Twitter/X" },
    { icon: MessageCircle, href: "#", label: "WhatsApp" },
  ];

  return (
    <section id="contact" className="py-32 relative grain">
      <div className="container mx-auto px-6 max-w-2xl" ref={ref}>
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="text-center mb-12"
        >
          <p className="font-mono text-sm text-primary mb-4 tracking-widest uppercase">Contact</p>
          <h2 className="font-mono text-3xl sm:text-4xl font-bold mb-4">
            Let's Build Something{" "}
            <span className="text-gradient relative">
              Great Together
              <motion.div
                initial={{ scaleX: 0 }}
                animate={inView ? { scaleX: 1 } : {}}
                transition={{ duration: 0.8, delay: 0.6 }}
                className="absolute bottom-0 left-0 right-0 h-0.5 bg-gradient-to-r from-primary to-accent origin-left"
              />
            </span>
          </h2>
        </motion.div>

        {/* Copy Email */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={inView ? { opacity: 1 } : {}}
          transition={{ delay: 0.3 }}
          className="flex justify-center mb-12"
        >
          <button
            onClick={copyEmail}
            data-hover
            className="flex items-center gap-3 px-6 py-3 glass rounded-xl hover:border-primary/50 transition-all group"
          >
            <span className="font-mono text-sm text-muted-foreground group-hover:text-foreground transition-colors">
              hello@developer.com
            </span>
            {copied ? (
              <Check className="w-4 h-4 text-primary" />
            ) : (
              <Copy className="w-4 h-4 text-muted-foreground group-hover:text-primary transition-colors" />
            )}
          </button>
        </motion.div>

        {/* Contact Form */}
        <motion.form
          initial={{ opacity: 0, y: 30 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6, delay: 0.4 }}
          className="glass rounded-2xl p-8 space-y-6 mb-12"
          onSubmit={handleSubmit}
        >
          <div className="grid sm:grid-cols-2 gap-6">
            <div>
              <label className="block font-mono text-xs text-muted-foreground mb-2 uppercase tracking-wider">Name</label>
              <input
                required
                type="text"
                value={form.name}
                onChange={(e) => setForm({ ...form, name: e.target.value })}
                className="w-full px-4 py-3 bg-muted/50 border border-border rounded-lg font-sans text-sm text-foreground placeholder:text-muted-foreground/50 focus:outline-none focus:border-primary/50 transition-colors"
                placeholder="John Doe"
              />
            </div>
            <div>
              <label className="block font-mono text-xs text-muted-foreground mb-2 uppercase tracking-wider">Email</label>
              <input
                required
                type="email"
                value={form.email}
                onChange={(e) => setForm({ ...form, email: e.target.value })}
                className="w-full px-4 py-3 bg-muted/50 border border-border rounded-lg font-sans text-sm text-foreground placeholder:text-muted-foreground/50 focus:outline-none focus:border-primary/50 transition-colors"
                placeholder="john@example.com"
              />
            </div>
          </div>
          <div>
            <label className="block font-mono text-xs text-muted-foreground mb-2 uppercase tracking-wider">Message</label>
            <textarea
              required
              rows={5}
              value={form.message}
              onChange={(e) => setForm({ ...form, message: e.target.value })}
              className="w-full px-4 py-3 bg-muted/50 border border-border rounded-lg font-sans text-sm text-foreground placeholder:text-muted-foreground/50 focus:outline-none focus:border-primary/50 transition-colors resize-none"
              placeholder="Tell me about your project..."
            />
          </div>

          {submitted && (
            <div className="flex items-center gap-2 px-4 py-3 bg-green-500/10 border border-green-500/20 rounded-lg text-green-400 font-mono text-sm">
              <Check className="w-4 h-4" /> Message sent! I'll get back to you soon.
            </div>
          )}

          <button
            type="submit"
            data-hover
            className="w-full flex items-center justify-center gap-2 px-8 py-4 bg-primary text-primary-foreground font-mono font-semibold text-sm rounded-lg hover:shadow-lg hover:shadow-primary/25 hover:scale-[1.02] transition-all duration-300"
          >
            <Send className="w-4 h-4" /> Send Message
          </button>
        </motion.form>

        {/* Social Links */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={inView ? { opacity: 1 } : {}}
          transition={{ delay: 0.6 }}
          className="flex justify-center gap-4"
        >
          {socials.map((social) => (
            <a
              key={social.label}
              href={social.href}
              data-hover
              aria-label={social.label}
              className="p-3 glass rounded-xl text-muted-foreground hover:text-primary hover:border-primary/30 hover:neon-glow-green transition-all duration-300 hover:scale-110"
            >
              <social.icon className="w-5 h-5" />
            </a>
          ))}
        </motion.div>
      </div>
    </section>
  );
};

export default Contact;
