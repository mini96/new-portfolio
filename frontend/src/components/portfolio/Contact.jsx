import { useState } from "react";
import { motion } from "framer-motion";
import axios from "axios";
import { toast } from "sonner";
import { ArrowUpRight, Loader2 } from "lucide-react";
import { PROFILE, SOCIALS, CHAPTERS, IMAGES } from "../../data";
import { ChapterHeading, Plate } from "./Shared";

const API = `${process.env.REACT_APP_BACKEND_URL}/api`;

const Field = ({ label, id, type = "text", value, onChange, textarea }) => (
  <div className="relative">
    <label
      htmlFor={id}
      className="block font-mono text-[10px] uppercase tracking-[0.25em] text-[var(--text-secondary)] mb-3"
    >
      {label}
    </label>
    {textarea ? (
      <textarea
        id={id}
        data-testid={`contact-${id}`}
        rows={4}
        value={value}
        onChange={onChange}
        required
        className="w-full bg-transparent py-3 font-body text-lg outline-none transition-colors resize-none text-[var(--text-primary)] placeholder:text-[var(--text-secondary)] placeholder:opacity-60"
        style={{ borderBottom: "1px solid var(--border-strong)" }}
        onFocus={(e) => (e.currentTarget.style.borderBottom = "1px solid var(--accent)")}
        onBlur={(e) => (e.currentTarget.style.borderBottom = "1px solid var(--border-strong)")}
        placeholder="Say hello…"
      />
    ) : (
      <input
        id={id}
        type={type}
        data-testid={`contact-${id}`}
        value={value}
        onChange={onChange}
        required
        className="w-full bg-transparent py-3 font-body text-lg outline-none transition-colors text-[var(--text-primary)] placeholder:text-[var(--text-secondary)] placeholder:opacity-60"
        style={{ borderBottom: "1px solid var(--border-strong)" }}
        onFocus={(e) => (e.currentTarget.style.borderBottom = "1px solid var(--accent)")}
        onBlur={(e) => (e.currentTarget.style.borderBottom = "1px solid var(--border-strong)")}
        placeholder={type === "email" ? "you@email.com" : "Your name"}
      />
    )}
  </div>
);

export default function Contact() {
  const [form, setForm] = useState({ name: "", email: "", message: "" });
  const [loading, setLoading] = useState(false);

  const openMailClient = () => {
    const subject = encodeURIComponent(`Portfolio enquiry — ${form.name || "hello"}`);
    const body = encodeURIComponent(`${form.message}\n\n— ${form.name} (${form.email})`);
    window.location.href = `mailto:${PROFILE.email}?subject=${subject}&body=${body}`;
  };

  const submit = async (e) => {
    e.preventDefault();
    if (!form.name || !form.email || !form.message) return;
    setLoading(true);
    try {
      const { data } = await axios.post(`${API}/contact`, form);
      toast.success(data.message || "Message sent!");
      setForm({ name: "", email: "", message: "" });
    } catch (err) {
      toast.message("Opening your email client instead…");
      openMailClient();
    } finally {
      setLoading(false);
    }
  };

  return (
    <section
      id="contact"
      className="relative py-24 md:py-36 px-6 md:px-12"
      style={{ borderTop: "1px solid var(--border)" }}
      data-testid="contact-section"
    >
      <div className="mx-auto max-w-[1600px]">
        <ChapterHeading number={CHAPTERS.contact} title="Say Hello" kicker="Letters to the editor" testid="contact-heading" />

        <div className="grid grid-cols-1 md:grid-cols-12 gap-14">
          <div className="md:col-span-5">
            <p className="font-display text-3xl md:text-4xl leading-[1.1] text-[var(--text-primary)]">
              Let&apos;s build something
              <span className="italic" style={{ color: "var(--accent)" }}>
                {" "}
                data-driven.
              </span>
            </p>
            <p className="font-body text-base text-[var(--text-secondary)] mt-6 max-w-md leading-relaxed">
              Even though I&apos;m somewhat introverted, I always reply. Coding, work, movies or even anime — I&apos;m up
              for it.
            </p>

            <a
              href={`mailto:${PROFILE.email}`}
              data-testid="contact-email-link"
              data-cursor
              className="inline-flex items-center gap-2 mt-9 font-display text-xl md:text-2xl text-[var(--text-primary)] hover:text-[var(--accent)] transition-colors group"
            >
              <span className="link-underline">{PROFILE.email}</span>
              <ArrowUpRight
                size={20}
                className="group-hover:translate-x-1 group-hover:-translate-y-1 transition-transform"
              />
            </a>

            <div className="mt-10 flex flex-wrap gap-x-6 gap-y-3">
              {SOCIALS.map((s) => (
                <a
                  key={s.label}
                  href={s.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  data-testid={`social-${s.label.toLowerCase()}`}
                  data-cursor
                  className="font-mono text-xs uppercase tracking-[0.2em] text-[var(--text-secondary)] hover:text-[var(--accent)] transition-colors"
                >
                  {s.label}
                </a>
              ))}
            </div>

            <Plate
              src={IMAGES.contact.src}
              fig={IMAGES.contact.fig}
              tag={IMAGES.contact.tag}
              alt="Light through a window"
              className="mt-12 h-[240px] md:h-[280px]"
              testid="contact-plate"
            />
          </div>

          <div className="md:col-span-7">
            <form onSubmit={submit} className="flex flex-col gap-10" data-testid="contact-form">
              <Field label="Name" id="name" value={form.name} onChange={(e) => setForm({ ...form, name: e.target.value })} />
              <Field
                label="Email"
                id="email"
                type="email"
                value={form.email}
                onChange={(e) => setForm({ ...form, email: e.target.value })}
              />
              <Field
                label="Message"
                id="message"
                textarea
                value={form.message}
                onChange={(e) => setForm({ ...form, message: e.target.value })}
              />

              <motion.button
                type="submit"
                disabled={loading}
                data-testid="contact-submit"
                whileHover={{ scale: 1.01 }}
                whileTap={{ scale: 0.99 }}
                className="mt-2 inline-flex items-center justify-center gap-3 font-mono text-xs uppercase tracking-[0.25em] py-5 px-8 transition-colors disabled:opacity-60"
                style={{ backgroundColor: "var(--accent)", color: "var(--on-accent)" }}
              >
                {loading ? <Loader2 size={16} className="animate-spin" /> : null}
                {loading ? "Sending" : "Send Message"}
              </motion.button>
            </form>
          </div>
        </div>
      </div>
    </section>
  );
}
