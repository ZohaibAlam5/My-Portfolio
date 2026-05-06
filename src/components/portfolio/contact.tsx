"use client";

import { motion, useScroll, useTransform } from "framer-motion";
import { useRef, useState } from "react";
import {
  IconMail,
  IconBrandGithub,
  IconBrandLinkedin,
  IconBrandFacebook,
  IconMapPin,
  IconPhone,
  IconSend,
  IconArrowUp,
  IconHeart,
} from "@tabler/icons-react";
import { useSmoothScroll } from "@/components/smooth-scroll-provider";

/* ───────── 3D Rotating Cube ───────── */
const FloatingCube = ({
  size,
  delay,
  x,
  y,
  color,
}: {
  size: number;
  delay: number;
  x: string;
  y: string;
  color: string;
}) => (
  <motion.div
    className="absolute pointer-events-none"
    style={{ left: x, top: y, perspective: "600px" }}
    animate={{ y: [0, -20, 0] }}
    transition={{ duration: 4, delay, repeat: Infinity, ease: "easeInOut" }}
  >
    <motion.div
      animate={{ rotateX: 360, rotateY: 360 }}
      transition={{ duration: 12, delay, repeat: Infinity, ease: "linear" }}
      style={{
        width: size,
        height: size,
        transformStyle: "preserve-3d",
        position: "relative",
      }}
    >
      {/* 6 faces of the cube */}
      {[
        { transform: `translateZ(${size / 2}px)` },
        { transform: `rotateY(180deg) translateZ(${size / 2}px)` },
        { transform: `rotateY(90deg) translateZ(${size / 2}px)` },
        { transform: `rotateY(-90deg) translateZ(${size / 2}px)` },
        { transform: `rotateX(90deg) translateZ(${size / 2}px)` },
        { transform: `rotateX(-90deg) translateZ(${size / 2}px)` },
      ].map((face, i) => (
        <div
          key={i}
          className="absolute inset-0 border rounded-sm"
          style={{
            ...face,
            borderColor: color,
            backgroundColor: `${color}10`,
            backfaceVisibility: "visible",
          }}
        />
      ))}
    </motion.div>
  </motion.div>
);

/* ───────── 3D Tilt Card ───────── */
const TiltCard = ({
  children,
  className = "",
}: {
  children: React.ReactNode;
  className?: string;
}) => {
  const [rotateX, setRotateX] = useState(0);
  const [rotateY, setRotateY] = useState(0);
  const ref = useRef<HTMLDivElement>(null);

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    if (!ref.current) return;
    const rect = ref.current.getBoundingClientRect();
    const x = (e.clientX - rect.left) / rect.width - 0.5;
    const y = (e.clientY - rect.top) / rect.height - 0.5;
    setRotateX(-y * 20);
    setRotateY(x * 20);
  };

  const handleMouseLeave = () => {
    setRotateX(0);
    setRotateY(0);
  };

  return (
    <motion.div
      ref={ref}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      animate={{ rotateX, rotateY }}
      transition={{ type: "spring", stiffness: 200, damping: 20 }}
      style={{ perspective: "1000px", transformStyle: "preserve-3d" }}
      className={className}
    >
      {children}
    </motion.div>
  );
};

/* ───────── Animated Input (UPDATED) ───────── */
const AnimatedInput = ({
  label,
  name,
  value,
  onChange,
  type = "text",
  textarea = false,
  delay = 0,
  required = true,
}: {
  label: string;
  name: string;
  value: string;
  onChange: (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => void;
  type?: string;
  textarea?: boolean;
  delay?: number;
  required?: boolean;
}) => {
  const [focused, setFocused] = useState(false);

  const baseClass =
    "w-full bg-background/50 border border-white/[0.08] rounded-lg px-4 py-3 text-foreground placeholder-muted-foreground/50 outline-none transition-all duration-300";
  const focusClass = focused
    ? "border-primary/60 shadow-[0_0_15px_hsl(var(--primary)/0.15)]"
    : "hover:border-white/[0.15]";

  return (
    <motion.div
      initial={{ opacity: 0, x: -30 }}
      whileInView={{ opacity: 1, x: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.5, delay }}
    >
      <label className="block text-sm text-muted-foreground mb-2">{label}</label>
      {textarea ? (
        <textarea
          name={name}
          value={value}
          onChange={onChange}
          required={required}
          rows={4}
          placeholder={`Your ${label.toLowerCase()}...`}
          className={`${baseClass} ${focusClass} resize-none`}
          onFocus={() => setFocused(true)}
          onBlur={() => setFocused(false)}
        />
      ) : (
        <input
          type={type}
          name={name}
          value={value}
          onChange={onChange}
          required={required}
          placeholder={`Your ${label.toLowerCase()}...`}
          className={`${baseClass} ${focusClass}`}
          onFocus={() => setFocused(true)}
          onBlur={() => setFocused(false)}
        />
      )}
    </motion.div>
  );
};

/* ───────── Social Link with 3D flip ───────── */
const SocialLink3D = ({
  icon: Icon,
  label,
  href,
  delay,
  color,
}: {
  icon: React.ElementType;
  label: string;
  href: string;
  delay: number;
  color: string;
}) => (
  <motion.a
    href={href}
    target="_blank"
    rel="noopener noreferrer"
    initial={{ opacity: 0, rotateY: 90 }}
    whileInView={{ opacity: 1, rotateY: 0 }}
    viewport={{ once: true }}
    transition={{ duration: 0.6, delay }}
    whileHover={{ scale: 1.1, rotateY: 15, z: 30 }}
    style={{ perspective: "600px", transformStyle: "preserve-3d" }}
    className="flex flex-col items-center gap-2 p-4 rounded-xl border border-white/[0.08] bg-card/50 backdrop-blur-sm hover:border-primary/40 transition-colors cursor-pointer group"
  >
    <div
      className="p-3 rounded-lg transition-all duration-300 group-hover:shadow-lg"
      style={{
        backgroundColor: `${color}15`,
        boxShadow: `0 0 0px ${color}`,
      }}
    >
      <Icon className="h-6 w-6 transition-colors duration-300" style={{ color }} />
    </div>
    <span className="text-xs text-muted-foreground group-hover:text-foreground transition-colors">
      {label}
    </span>
  </motion.a>
);

/* ───────── Contact Info Item ───────── */
const ContactInfo = ({
  icon: Icon,
  label,
  value,
  delay,
}: {
  icon: React.ElementType;
  label: string;
  value: string;
  delay: number;
}) => (
  <motion.div
    initial={{ opacity: 0, y: 20 }}
    whileInView={{ opacity: 1, y: 0 }}
    viewport={{ once: true }}
    transition={{ duration: 0.5, delay }}
    className="flex items-center gap-4"
  >
    <motion.div
      whileHover={{ rotate: 360, scale: 1.2 }}
      transition={{ duration: 0.5 }}
      className="p-2.5 rounded-lg bg-primary/10 border border-primary/20"
    >
      <Icon className="h-5 w-5 text-primary" />
    </motion.div>
    <div>
      <p className="text-xs text-muted-foreground">{label}</p>
      <p className="text-sm text-foreground">{value}</p>
    </div>
  </motion.div>
);

/* ═══════════ MAIN COMPONENT (UPDATED) ═══════════ */
export const ContactSection = () => {
  const sectionRef = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ["start end", "end start"],
  });
  const bgY = useTransform(scrollYProgress, [0, 1], [100, -100]);

  const { scrollTo } = useSmoothScroll();
  const scrollToTop = () => scrollTo(0);

  // ── Form State Management ──
  const [formData, setFormData] = useState({ name: "", email: "", subject: "", message: "" });
  const [status, setStatus] = useState<"idle" | "loading" | "success" | "error">("idle");

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setStatus("loading");

    try {
      const response = await fetch("https://api.web3forms.com/submit", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Accept: "application/json",
        },
        body: JSON.stringify({
          // PASTE YOUR WEB3FORMS ACCESS KEY HERE
          access_key: "2de14ff9-1571-4e82-bf0f-3608262ba239", 
          ...formData,
        }),
      });

      const result = await response.json();
      if (result.success) {
        setStatus("success");
        setFormData({ name: "", email: "", subject: "", message: "" }); // Clear form
        setTimeout(() => setStatus("idle"), 3000); // Reset button after 3 seconds
      } else {
        setStatus("error");
        setTimeout(() => setStatus("idle"), 3000);
      }
    } catch (error) {
      console.error(error);
      setStatus("error");
      setTimeout(() => setStatus("idle"), 3000);
    }
  };

  const socials = [
    { icon: IconBrandGithub, label: "GitHub", href: "https://github.com/ZohaibAlam5", color: "#c9d1d9" },
    { icon: IconBrandLinkedin, label: "LinkedIn", href: "https://www.linkedin.com/in/zohaib-alam-0231592b5?utm_source=share_via&utm_content=profile&utm_medium=member_android", color: "#0a66c2" },
    { icon: IconBrandFacebook, label: "Facebook", href: "https://facebook.com", color: "#1877f2" },
    { icon: IconMail, label: "Email", href: "mailto:zohaibdeveloper555@gmail.com", color: "#ea4335" },
  ];

  return (
    <section
      id="contact"
      ref={sectionRef}
      className="relative overflow-hidden bg-background scroll-isolate"
    >
      {/* ── Floating 3D Cubes Background ── */}
      <FloatingCube size={30} delay={0} x="8%" y="15%" color="hsl(var(--primary))" />
      <FloatingCube size={20} delay={1.5} x="85%" y="10%" color="hsl(var(--secondary))" />
      <FloatingCube size={25} delay={3} x="75%" y="70%" color="hsl(var(--accent))" />
      <FloatingCube size={18} delay={2} x="15%" y="75%" color="hsl(var(--primary))" />
      <FloatingCube size={22} delay={4} x="50%" y="5%" color="hsl(var(--secondary))" />
      <FloatingCube size={16} delay={1} x="92%" y="50%" color="hsl(var(--accent))" />

      {/* ── Parallax grid lines ── */}
      <motion.div
        style={{ y: bgY }}
        className="absolute inset-0 pointer-events-none opacity-[0.03]"
      >
        <div
          className="w-full h-full"
          style={{
            backgroundImage:
              "linear-gradient(hsl(var(--primary)) 1px, transparent 1px), linear-gradient(90deg, hsl(var(--primary)) 1px, transparent 1px)",
            backgroundSize: "60px 60px",
          }}
        />
      </motion.div>

      {/* ── Content ── */}
      <div className="relative z-10 container mx-auto px-4 pt-16 md:pt-20 pb-0">
        {/* Section Title */}
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7 }}
          className="text-center mb-16"
        >
          <motion.h2
            className="text-4xl md:text-6xl font-bold gradient-text mb-4"
            initial={{ opacity: 0, scale: 0.8 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            Get In Touch
          </motion.h2>
          <motion.p
            className="text-muted-foreground max-w-md mx-auto"
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.2 }}
          >
            Have a project in mind or just want to say hello? I&apos;d love to hear from you.
          </motion.p>
        </motion.div>

        {/* Main Grid: Form + Info */}
        <div className="grid grid-cols-1 lg:grid-cols-5 gap-8 max-w-5xl mx-auto mb-10">
          {/* ── Contact Form (3 cols) ── */}
          <TiltCard className="lg:col-span-3">
            <div className="p-6 md:p-8 rounded-2xl border border-white/[0.08] bg-card/85 gpu-layer">
              <motion.h3
                initial={{ opacity: 0 }}
                whileInView={{ opacity: 1 }}
                viewport={{ once: true }}
                className="text-xl font-bold text-foreground mb-6"
              >
                Send a Message
              </motion.h3>

              <form className="space-y-5" onSubmit={handleSubmit}>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                  <AnimatedInput label="Name" name="name" value={formData.name} onChange={handleChange} delay={0.1} />
                  <AnimatedInput label="Email" name="email" type="email" value={formData.email} onChange={handleChange} delay={0.2} />
                </div>
                <AnimatedInput label="Subject" name="subject" value={formData.subject} onChange={handleChange} delay={0.3} />
                <AnimatedInput label="Message" name="message" textarea value={formData.message} onChange={handleChange} delay={0.4} />

                <motion.button
                  type="submit"
                  disabled={status === "loading" || status === "success"}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.5, delay: 0.5 }}
                  whileHover={{
                    scale: status === "idle" ? 1.03 : 1,
                    boxShadow: status === "idle" ? "0 0 25px hsl(var(--primary) / 0.5)" : "none",
                  }}
                  whileTap={{ scale: status === "idle" ? 0.97 : 1 }}
                  className={`w-full py-3.5 rounded-lg font-semibold flex items-center justify-center gap-2 transition-all duration-300 ${
                    status === "success" 
                      ? "bg-green-500 text-white" 
                      : status === "error" 
                      ? "bg-red-500 text-white" 
                      : "bg-primary text-primary-foreground disabled:opacity-70"
                  }`}
                >
                  {status === "idle" && <><IconSend className="h-5 w-5" /> Send Message</>}
                  {status === "loading" && "Sending..."}
                  {status === "success" && "Message Sent!"}
                  {status === "error" && "Error Sending. Try Again."}
                </motion.button>
              </form>
            </div>
          </TiltCard>

          {/* ── Info Panel (2 cols) ── */}
          <div className="lg:col-span-2 flex flex-col gap-6">
            {/* Contact details card */}
            <TiltCard>
              <div className="p-6 rounded-2xl border border-white/[0.08] bg-card/85 gpu-layer space-y-5">
                <motion.h3
                  initial={{ opacity: 0 }}
                  whileInView={{ opacity: 1 }}
                  viewport={{ once: true }}
                  className="text-xl font-bold text-foreground mb-2"
                >
                  Contact Info
                </motion.h3>
                <ContactInfo icon={IconMail} label="Email" value="zohaibdeveloper555@gmail.com" delay={0.1} />
                <ContactInfo icon={IconPhone} label="Phone" value="+92 307 1234567" delay={0.2} />
                <ContactInfo icon={IconMapPin} label="Location" value="Pakistan, Karachi" delay={0.3} />
              </div>
            </TiltCard>

            {/* Social links grid */}
            <div className="grid grid-cols-2 gap-3">
              {socials.map((s, i) => (
                <SocialLink3D key={s.label} icon={s.icon} label={s.label} href={s.href} color={s.color} delay={0.1 + i * 0.1} />
              ))}
            </div>
          </div>
        </div>

        {/* ═══ Footer ═══ */}
        <motion.footer
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="border-t border-white/[0.06] pt-6 pb-4 flex flex-col items-center gap-4"
        >
          <motion.button
            onClick={scrollToTop}
            whileHover={{
              scale: 1.1,
              boxShadow: "0 0 20px hsl(var(--primary) / 0.4)",
            }}
            whileTap={{ scale: 0.9 }}
            className="p-2.5 rounded-full border border-primary/30 bg-primary/10 text-primary transition-all duration-300"
          >
            <IconArrowUp className="h-5 w-5" />
          </motion.button>

          <p className="text-xs text-muted-foreground/60 text-center leading-relaxed">
            &copy; {new Date().getFullYear()} Zohaib Developer. Built with{" "}
            <IconHeart className="h-3 w-3 text-red-500 inline align-middle" />{" "}
            and lots of coffee.
          </p>
        </motion.footer>
      </div>
    </section>
  );
};