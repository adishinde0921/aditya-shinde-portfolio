
import { useRef, useState } from "react";
import { EMPTY_CONTACT, isConfigured, isValidContact, normalizeContact, sendContact } from "../lib/contact.js";
import { motion } from "motion/react";
import {
  ArrowUpRight,
  Mail,
  Send,
  User,
  MessageSquare,
} from "lucide-react";

function Contact() {
  const [formData, setFormData] = useState(EMPTY_CONTACT);

  const EMAIL = "adishinde0921@gmail.com";
  const formId = (import.meta.env.VITE_FORMSPREE_FORM_ID || "").trim();
  const configured = isConfigured(formId);
  const [status, setStatus] = useState({ kind: "idle", message: "" });
  const submitting = useRef(false);
  const directEmailLink = `mailto:${EMAIL}?subject=${encodeURIComponent(formData.subject)}&body=${encodeURIComponent(
    `${formData.message}\n\nRegards,\n${formData.name}\n${formData.email}`
  )}`;

  const handleChange = (e) => {
    const { name, value } = e.target;

    if (!submitting.current) setStatus({ kind: "idle", message: "" });
    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (submitting.current) return;
    const data = normalizeContact(formData);
    const honeypot = new FormData(e.currentTarget).get("_gotcha");
    if (honeypot) {
      setStatus({ kind: "error", message: "Unable to submit. Please try again." });
      return;
    }
    if (!isValidContact(data)) {
      setStatus({ kind: "error", message: "Please enter a valid name, email, subject and message (at least 5 characters)." });
      return;
    }
    if (!configured) {
      setStatus({ kind: "error", message: "Direct message delivery is not configured yet. Use the email link below to send your message." });
      return;
    }
    submitting.current = true;
    setStatus({ kind: "sending", message: "Sending your message…" });
    try {
      const result = await sendContact(formId, data);
      if (result === "accepted") {
        setFormData(EMPTY_CONTACT);
        setStatus({ kind: "success", message: "Thank you! Your message has been submitted successfully." });
      } else {
        const message = result === "rate-limited"
          ? "Too many messages. Please wait before trying again."
          : result === "unconfirmed"
            ? "Unable to confirm delivery. Please check your connection or use the email link below."
            : "Your message couldn't be sent. Please try again or use the email link below.";
        setStatus({ kind: "error", message });
      }
    } finally {
      submitting.current = false;
    }
  };

  return (
    <section
      id="contact"
      className="relative w-full overflow-hidden bg-night px-5 py-12 sm:px-6 sm:py-16 md:px-12 lg:py-24"
    >
      <div className="mx-auto max-w-[1200px]">

        {/* SECTION HEADING */}
        <motion.div
          initial={{ opacity: 1, y: 12 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7 }}
          className="mb-8 md:mb-12"
        >
          <p className="mb-4 text-xs uppercase tracking-[0.3em] text-bronze">
            04 — GET IN TOUCH
          </p>

          <h2 className="font-heading text-4xl font-bold text-ivory sm:text-5xl md:text-6xl">
            Let's Work
            <span className="block font-display font-normal italic text-bronze">
              Together.
            </span>
          </h2>

          <p className="mt-6 max-w-xl text-sm leading-7 text-muted md:text-base">
            Have an opportunity, project idea, or just want to connect?
            I'd love to hear from you. Feel free to send me a message.
          </p>
        </motion.div>

        {/* CONTACT CONTENT */}
        <div className="grid grid-cols-1 gap-8 lg:grid-cols-2 lg:gap-16">

          {/* LEFT SIDE */}
          <motion.div
            initial={{ opacity: 1, y: 8 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7 }}
            className="flex flex-col justify-start"
          >
            <div>
              <p className="mb-6 text-xs uppercase tracking-[0.25em] text-muted">
                Have a conversation
              </p>

              <a
                href={`mailto:${EMAIL}`}
                className="group inline-flex max-w-full flex-wrap items-center gap-2 break-all text-base text-ivory transition-colors hover:text-bronze sm:text-xl"
              >
                <Mail size={22} className="text-bronze" />
                {EMAIL}
                <ArrowUpRight
                  size={18}
                  className="transition-transform group-hover:-translate-y-1 group-hover:translate-x-1"
                />
              </a>
            </div>

            <div className="mt-8 border-t border-white/10 pt-6">
              <p className="text-xs uppercase tracking-[0.25em] text-muted">
                Current Status
              </p>

              <div className="mt-4 flex items-center gap-3">
                <span className="h-2.5 w-2.5 rounded-full bg-green-500 shadow-[0_0_12px_rgba(34,197,94,0.6)]" />
                <p className="text-sm text-ivory">
                  Open to opportunities
                </p>
              </div>

              <p className="mt-3 max-w-sm text-sm leading-6 text-muted">
                Looking for opportunities to grow, contribute, and build
                meaningful digital experiences.
              </p>
            </div>
          </motion.div>

          {/* RIGHT SIDE - CONTACT FORM */}
          <motion.form
            onSubmit={handleSubmit}
            initial={{ opacity: 1, y: 8 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7 }}
            className="min-w-0 rounded-3xl border border-bronze/20 bg-surface p-5 sm:p-8"
            aria-busy={status.kind === "sending"}
          >
            <h3 className="mb-8 font-heading text-2xl font-semibold text-ivory">
              Send a Message
            </h3>

            {/* NAME */}
            <div className="mb-5">
              <label
                htmlFor="name"
                className="mb-2 block text-xs uppercase tracking-widest text-muted"
              >
                Your Name
              </label>

              <div className="flex items-center gap-3 border-b border-white/15 pb-3 transition-colors focus-within:border-bronze">
                <User size={17} className="text-bronze" />
                <input
                  id="name"
                  type="text"
                  name="name"
                  minLength={2}
                  maxLength={100}
                  autoComplete="name"
                  readOnly={status.kind === "sending"}
                  value={formData.name}
                  onChange={handleChange}
                  placeholder="Enter your name"
                  required
                  className="min-w-0 w-full bg-transparent text-base sm:text-sm text-ivory outline-none placeholder:text-muted/60"
                />
              </div>
            </div>

            {/* EMAIL */}
            <div className="mb-5">
              <label
                htmlFor="email"
                className="mb-2 block text-xs uppercase tracking-widest text-muted"
              >
                Your Email
              </label>

              <div className="flex items-center gap-3 border-b border-white/15 pb-3 transition-colors focus-within:border-bronze">
                <Mail size={17} className="text-bronze" />
                <input
                  id="email"
                  type="email"
                  name="email"
                  minLength={3}
                  maxLength={254}
                  autoComplete="email"
                  readOnly={status.kind === "sending"}
                  value={formData.email}
                  onChange={handleChange}
                  placeholder="Enter your email"
                  required
                  className="min-w-0 w-full bg-transparent text-base sm:text-sm text-ivory outline-none placeholder:text-muted/60"
                />
              </div>
            </div>

            {/* SUBJECT */}
            <div className="mb-5">
              <label
                htmlFor="subject"
                className="mb-2 block text-xs uppercase tracking-widest text-muted"
              >
                Subject
              </label>

              <div className="flex items-center gap-3 border-b border-white/15 pb-3 transition-colors focus-within:border-bronze">
                <MessageSquare size={17} className="text-bronze" />
                <input
                  id="subject"
                  type="text"
                  name="subject"
                  minLength={2}
                  maxLength={150}
                  autoComplete="off"
                  readOnly={status.kind === "sending"}
                  value={formData.subject}
                  onChange={handleChange}
                  placeholder="What is this about?"
                  required
                  className="min-w-0 w-full bg-transparent text-base sm:text-sm text-ivory outline-none placeholder:text-muted/60"
                />
              </div>
            </div>

            {/* MESSAGE */}
            <div className="mb-8">
              <label
                htmlFor="message"
                className="mb-2 block text-xs uppercase tracking-widest text-muted"
              >
                Your Message
              </label>

              <textarea
                id="message"
                name="message"
                  minLength={5}
                  maxLength={3000}
                  autoComplete="off"
                  readOnly={status.kind === "sending"}
                rows="4"
                value={formData.message}
                onChange={handleChange}
                placeholder="Write your message here..."
                required
                className="w-full resize-none border-b border-white/15 bg-transparent py-3 text-base sm:text-sm text-ivory outline-none transition-colors placeholder:text-muted/60 focus:border-bronze"
              />
            </div>

            <div hidden aria-hidden="true">
              <label htmlFor="website-check">Leave blank</label>
              <input id="website-check" name="_gotcha" type="text" tabIndex={-1} autoComplete="off" />
            </div>
            {/* SUBMIT BUTTON */}
            <button
              type="submit"
              disabled={status.kind === "sending"}
              className="group inline-flex w-full items-center justify-center gap-3 rounded-full bg-bronze px-6 py-4 text-sm font-semibold uppercase tracking-wider text-night transition-all duration-300 hover:bg-ivory disabled:cursor-wait disabled:opacity-60"
            >
              {status.kind === "sending" ? "Sending…" : "Send Message"}
              <Send
                size={17}
                className="transition-transform group-hover:translate-x-1"
              />
            </button>

            {status.message && (
              <p role={status.kind === "error" ? "alert" : "status"} className={`mt-4 text-center text-sm ${status.kind === "error" ? "text-red-300" : status.kind === "success" ? "text-green-300" : "text-muted"}`}>
                {status.message}
              </p>
            )}
            <p className="mt-4 text-center text-xs leading-relaxed text-muted">
              {configured ? "Your details are submitted via Formspree to contact Aditya." : "Direct delivery is not configured yet."}{" "}
              <a href={directEmailLink} className="text-bronze underline underline-offset-4">Use your email app instead</a>.
            </p>
          </motion.form>
        </div>
      </div>
    </section>
  );
}

export default Contact;
