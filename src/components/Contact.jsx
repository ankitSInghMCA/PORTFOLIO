import { useState } from "react";
import { Mail, MapPin, Phone, Send, CheckCircle2 } from "lucide-react";
import { FaLinkedin } from "react-icons/fa6";
import Reveal from "./Reveal";
import { personalInfo } from "../data/portfolioData";

const initialForm = { name: "", email: "", subject: "", message: "" };

const contactDetails = [
  { icon: Mail, label: "Email", value: personalInfo.email, href: `mailto:${personalInfo.email}` },
  { icon: Phone, label: "Phone", value: personalInfo.phone, href: `tel:${personalInfo.phone.replace(/\s+/g, "")}` },
  { icon: MapPin, label: "Location", value: personalInfo.location, href: null },
  { icon: FaLinkedin, label: "LinkedIn", value: personalInfo.linkedinLabel, href: personalInfo.linkedin },
];

export default function Contact() {
  const [form, setForm] = useState(initialForm);
  const [submitted, setSubmitted] = useState(false);

  const handleChange = (e) => {
    setForm((prev) => ({ ...prev, [e.target.name]: e.target.value }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!form.name || !form.email || !form.message) return;
    setSubmitted(true);
    setForm(initialForm);
  };

  return (
    <section id="contact" className="relative py-28">
      <div className="glow absolute left-1/2 top-0 h-96 w-96 -translate-x-1/2 rounded-full opacity-15" />

      <div className="relative mx-auto max-w-7xl px-6 lg:px-8">
        <Reveal className="mx-auto max-w-2xl text-center">
          <p className="eyebrow">Contact</p>
          <h2 className="mt-3 text-4xl font-extrabold tracking-tight text-white sm:text-5xl">
            Let's build something <span className="text-gradient">great</span>
          </h2>
          <p className="mt-4 text-base text-white/60">
            Have a project in mind or just want to say hello? My inbox is always open.
          </p>
        </Reveal>

        <div className="mt-16 grid grid-cols-1 gap-8 lg:grid-cols-5">
          <Reveal className="lg:col-span-2">
            <div className="glass flex h-full flex-col justify-between rounded-3xl p-8">
              <div className="space-y-6">
                {contactDetails.map((detail) => {
                  const Icon = detail.icon;
                  const content = (
                    <div className="flex items-start gap-4">
                      <span className="flex h-11 w-11 flex-shrink-0 items-center justify-center rounded-xl bg-accent/10 text-accent ring-1 ring-accent/20">
                        <Icon size={18} />
                      </span>
                      <div>
                        <p className="text-xs font-medium uppercase tracking-wide text-white/40">
                          {detail.label}
                        </p>
                        <p className="mt-1 break-all text-sm font-semibold text-white/85">
                          {detail.value}
                        </p>
                      </div>
                    </div>
                  );
                  return detail.href ? (
                    <a
                      key={detail.label}
                      href={detail.href}
                      target={detail.href.startsWith("http") ? "_blank" : undefined}
                      rel={detail.href.startsWith("http") ? "noopener noreferrer" : undefined}
                      className="block transition-transform duration-300 hover:translate-x-1"
                    >
                      {content}
                    </a>
                  ) : (
                    <div key={detail.label}>{content}</div>
                  );
                })}
              </div>

              <p className="mt-10 border-t border-white/10 pt-6 text-sm leading-relaxed text-white/50">
                Based in Noida, Uttar Pradesh — open to remote and on-site opportunities.
              </p>
            </div>
          </Reveal>

          <Reveal delay={100} className="lg:col-span-3">
            <form onSubmit={handleSubmit} className="glass rounded-3xl p-8">
              <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
                <div className="sm:col-span-1">
                  <label htmlFor="name" className="mb-2 block text-sm font-medium text-white/70">
                    Name
                  </label>
                  <input
                    id="name"
                    name="name"
                    type="text"
                    required
                    value={form.name}
                    onChange={handleChange}
                    placeholder="Your name"
                    className="w-full rounded-xl border border-white/10 bg-white/5 px-4 py-3 text-sm text-white placeholder:text-white/30 outline-none transition-colors focus:border-accent/50 focus:ring-2 focus:ring-accent/20"
                  />
                </div>
                <div className="sm:col-span-1">
                  <label htmlFor="email" className="mb-2 block text-sm font-medium text-white/70">
                    Email
                  </label>
                  <input
                    id="email"
                    name="email"
                    type="email"
                    required
                    value={form.email}
                    onChange={handleChange}
                    placeholder="you@example.com"
                    className="w-full rounded-xl border border-white/10 bg-white/5 px-4 py-3 text-sm text-white placeholder:text-white/30 outline-none transition-colors focus:border-accent/50 focus:ring-2 focus:ring-accent/20"
                  />
                </div>
                <div className="sm:col-span-2">
                  <label htmlFor="subject" className="mb-2 block text-sm font-medium text-white/70">
                    Subject
                  </label>
                  <input
                    id="subject"
                    name="subject"
                    type="text"
                    value={form.subject}
                    onChange={handleChange}
                    placeholder="What's this about?"
                    className="w-full rounded-xl border border-white/10 bg-white/5 px-4 py-3 text-sm text-white placeholder:text-white/30 outline-none transition-colors focus:border-accent/50 focus:ring-2 focus:ring-accent/20"
                  />
                </div>
                <div className="sm:col-span-2">
                  <label htmlFor="message" className="mb-2 block text-sm font-medium text-white/70">
                    Message
                  </label>
                  <textarea
                    id="message"
                    name="message"
                    rows={5}
                    required
                    value={form.message}
                    onChange={handleChange}
                    placeholder="Tell me about your project..."
                    className="w-full resize-none rounded-xl border border-white/10 bg-white/5 px-4 py-3 text-sm text-white placeholder:text-white/30 outline-none transition-colors focus:border-accent/50 focus:ring-2 focus:ring-accent/20"
                  />
                </div>
              </div>

              <button
                type="submit"
                className="mt-6 inline-flex w-full items-center justify-center gap-2 rounded-full bg-accent px-6 py-3.5 text-sm font-semibold text-ink transition-all duration-300 hover:bg-accent-2 hover:shadow-[0_0_30px_rgba(34,211,238,0.45)] sm:w-auto"
              >
                Send Message
                <Send size={16} />
              </button>

              {submitted && (
                <p className="mt-4 flex items-center gap-2 text-sm font-medium text-accent">
                  <CheckCircle2 size={16} />
                  Thanks for reaching out! I'll get back to you soon.
                </p>
              )}
            </form>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
