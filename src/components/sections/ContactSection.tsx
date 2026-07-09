"use client";
import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Send, Mail, Phone, Github, Linkedin, CheckCircle2 } from "lucide-react";
import { personalInfo } from "@/data/portfolio";
import { SectionHeading } from "@/components/ui/SectionHeading";

type FormData = { name: string; email: string; subject: string; message: string };
type Errors = Partial<FormData>;

const socials = [
  { icon: Github, href: personalInfo.github, label: "GitHub" },
  { icon: Linkedin, href: personalInfo.linkedin, label: "LinkedIn" },
];

const contactInfo = [
  { icon: Mail, label: "Email", value: personalInfo.email, href: `mailto:${personalInfo.email}` },
  { icon: Phone, label: "Phone", value: personalInfo.phone, href: `tel:${personalInfo.phone}` },
  { icon: Github, label: "GitHub", value: "Sameera-20072005", href: personalInfo.github },
  { icon: Linkedin, label: "LinkedIn", value: "sameera-t", href: personalInfo.linkedin },
];

function validate(data: FormData): Errors {
  const errors: Errors = {};
  if (!data.name.trim()) errors.name = "Name is required";
  if (!data.email.trim()) errors.email = "Email is required";
  else if (!/\S+@\S+\.\S+/.test(data.email)) errors.email = "Invalid email";
  if (!data.subject.trim()) errors.subject = "Subject is required";
  if (!data.message.trim()) errors.message = "Message is required";
  return errors;
}

export function ContactSection() {
  const [form, setForm] = useState<FormData>({ name: "", email: "", subject: "", message: "" });
  const [errors, setErrors] = useState<Errors>({});
  const [loading, setLoading] = useState(false);
  const [success, setSuccess] = useState(false);

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target;
    setForm((f) => ({ ...f, [name]: value }));
    setErrors((err) => ({ ...err, [name]: undefined }));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    const errs = validate(form);
    if (Object.keys(errs).length) { setErrors(errs); return; }
    setLoading(true);
    await new Promise(r => setTimeout(r, 1500));
    setLoading(false);
    setSuccess(true);
    setForm({ name: "", email: "", subject: "", message: "" });
  };

  const inputClass = (field: keyof Errors) =>
    `w-full px-4 py-3 rounded-xl glass border ${
      errors[field]
        ? "border-red-500/50 focus:border-red-500"
        : "border-[rgba(151,165,238,0.2)] focus:border-[rgba(151,165,238,0.5)]"
    } text-foreground placeholder:text-muted-foreground focus:outline-none bg-transparent text-sm transition-colors`;

  return (
    <section id="contact" className="section-padding relative" aria-labelledby="contact-heading">
      <div className="container-max">
        <SectionHeading eyebrow="Contact" title="Let's Work" highlight="Together" subtitle="Have a project in mind? Let's chat and build something amazing." />

        <div className="grid lg:grid-cols-5 gap-12 max-w-5xl mx-auto">
          {/* Contact info */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="lg:col-span-2 space-y-6"
          >
            <div className="glass-card p-6">
              <h3 className="font-bold text-foreground mb-6">Get in Touch</h3>
              <div className="space-y-4">
                {contactInfo.map(({ icon: Icon, label, value, href }) => (
                  <a key={label} href={href} className="flex items-center gap-4 group">
                    <div className="w-10 h-10 rounded-xl flex items-center justify-center shrink-0 group-hover:scale-110 transition-transform"
                      style={{ background: "rgba(151,165,238,0.1)", border: "1px solid rgba(151,165,238,0.25)" }}>
                      <Icon className="w-4 h-4 text-[#97A5EE]" aria-hidden="true" />
                    </div>
                    <div>
                      <p className="text-xs text-muted-foreground">{label}</p>
                      <p className="text-sm text-foreground group-hover:text-[#97A5EE] transition-colors">{value}</p>
                    </div>
                  </a>
                ))}
              </div>
            </div>

            <div className="glass-card p-6">
              <h3 className="font-semibold text-foreground mb-4">Follow Me</h3>
              <div className="flex gap-3">
                {socials.map(({ icon: Icon, href, label }) => (
                  <a key={label} href={href} target="_blank" rel="noopener noreferrer" aria-label={label}
                    className="w-10 h-10 rounded-xl glass flex items-center justify-center text-muted-foreground hover:text-[#97A5EE] hover:scale-110 transition-all duration-300">
                    <Icon className="w-4 h-4" aria-hidden="true" />
                  </a>
                ))}
              </div>
            </div>
          </motion.div>

          {/* Form */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="lg:col-span-3"
          >
            <div className="glass-card p-8">
              <AnimatePresence mode="wait">
                {success ? (
                  <motion.div
                    key="success"
                    initial={{ opacity: 0, scale: 0.9 }}
                    animate={{ opacity: 1, scale: 1 }}
                    className="text-center py-12"
                  >
                    <motion.div
                      initial={{ scale: 0 }}
                      animate={{ scale: 1 }}
                      transition={{ type: "spring", stiffness: 200, delay: 0.1 }}
                      className="w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4"
                      style={{ background: "linear-gradient(135deg, #97A5EE, #B795E4)" }}
                    >
                      <CheckCircle2 className="w-8 h-8 text-white" aria-hidden="true" />
                    </motion.div>
                    <h3 className="text-xl font-bold text-foreground mb-2">Message Sent!</h3>
                    <p className="text-muted-foreground mb-6">Thanks for reaching out. I&apos;ll get back to you within 24 hours.</p>
                    <button onClick={() => setSuccess(false)} className="btn-primary">
                      Send Another
                    </button>
                  </motion.div>
                ) : (
                  <motion.form key="form" onSubmit={handleSubmit} className="space-y-5" noValidate>
                    <div className="grid sm:grid-cols-2 gap-4">
                      <div>
                        <label htmlFor="contact-name" className="sr-only">Your Name</label>
                        <input id="contact-name" name="name" value={form.name} onChange={handleChange} placeholder="Your Name" className={inputClass("name")} />
                        {errors.name && <p className="text-xs text-red-400 mt-1" role="alert">{errors.name}</p>}
                      </div>
                      <div>
                        <label htmlFor="contact-email" className="sr-only">Email</label>
                        <input id="contact-email" name="email" type="email" value={form.email} onChange={handleChange} placeholder="your@email.com" className={inputClass("email")} />
                        {errors.email && <p className="text-xs text-red-400 mt-1" role="alert">{errors.email}</p>}
                      </div>
                    </div>
                    <div>
                      <label htmlFor="contact-subject" className="sr-only">Subject</label>
                      <input id="contact-subject" name="subject" value={form.subject} onChange={handleChange} placeholder="Subject" className={inputClass("subject")} />
                      {errors.subject && <p className="text-xs text-red-400 mt-1" role="alert">{errors.subject}</p>}
                    </div>
                    <div>
                      <label htmlFor="contact-message" className="sr-only">Message</label>
                      <textarea id="contact-message" name="message" value={form.message} onChange={handleChange} placeholder="Tell me about your project..." rows={5} className={`${inputClass("message")} resize-none`} />
                      {errors.message && <p className="text-xs text-red-400 mt-1" role="alert">{errors.message}</p>}
                    </div>
                    <button
                      type="submit"
                      disabled={loading}
                      className="btn-primary w-full justify-center disabled:opacity-50 disabled:cursor-not-allowed"
                    >
                      {loading ? (
                        <motion.div
                          className="w-4 h-4 border-2 border-white/30 border-t-white rounded-full"
                          animate={{ rotate: 360 }}
                          transition={{ duration: 0.8, repeat: Infinity, ease: "linear" }}
                          aria-label="Sending..."
                        />
                      ) : (
                        <><Send className="w-4 h-4" aria-hidden="true" /> Send Message</>
                      )}
                    </button>
                  </motion.form>
                )}
              </AnimatePresence>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
