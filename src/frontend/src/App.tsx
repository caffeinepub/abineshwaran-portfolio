import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import {
  ChevronDown,
  Code2,
  Cpu,
  ExternalLink,
  Github,
  GraduationCap,
  Languages,
  Linkedin,
  Mail,
  Menu,
  Phone,
  Twitter,
  X,
} from "lucide-react";
import { useEffect, useRef, useState } from "react";

// ---------- Intersection Observer hook ----------
function useFadeIn() {
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          el.classList.add("visible");
          observer.unobserve(el);
        }
      },
      { threshold: 0.15 },
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  return ref;
}

// ---------- Progress bar with animation ----------
function SkillBar({ value, label }: { value: number; label: string }) {
  const ref = useRef<HTMLDivElement>(null);
  const barRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const el = ref.current;
    const bar = barRef.current;
    if (!el || !bar) return;
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          bar.style.width = `${value}%`;
          observer.unobserve(el);
        }
      },
      { threshold: 0.3 },
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, [value]);

  return (
    <div ref={ref} className="mt-3">
      <div className="flex justify-between mb-1.5">
        <span className="text-sm text-muted-foreground">{label}</span>
        <span className="text-sm font-semibold text-primary">{value}%</span>
      </div>
      <div className="h-1.5 rounded-full bg-secondary w-full overflow-hidden">
        <div ref={barRef} className="progress-bar h-full rounded-full" />
      </div>
    </div>
  );
}

// ---------- Skill Card ----------
interface SkillCardProps {
  icon: string;
  name: string;
  level: number;
  category: string;
}

function SkillCard({ icon, name, level, category }: SkillCardProps) {
  const ref = useFadeIn();
  return (
    <div
      ref={ref}
      className="fade-in glass-card rounded-xl p-5 hover:border-primary/50 transition-colors duration-300"
    >
      <div className="flex items-center gap-3 mb-1">
        <span className="text-2xl">{icon}</span>
        <div>
          <p className="font-semibold text-foreground text-sm">{name}</p>
          <p className="text-xs text-muted-foreground">{category}</p>
        </div>
      </div>
      <SkillBar value={level} label="Proficiency" />
    </div>
  );
}

// ---------- Navbar ----------
function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handler = () => setScrolled(window.scrollY > 40);
    window.addEventListener("scroll", handler);
    return () => window.removeEventListener("scroll", handler);
  }, []);

  const links = [
    { label: "Home", href: "#home" },
    { label: "About", href: "#about" },
    { label: "Skills", href: "#skills" },
    { label: "Projects", href: "#projects" },
    { label: "Contact", href: "#contact" },
  ];

  return (
    <nav
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        scrolled ? "glass-card shadow-glow" : "bg-transparent"
      }`}
    >
      <div className="max-w-6xl mx-auto px-6 py-4 flex items-center justify-between">
        {/* Logo */}
        <a
          href="#home"
          data-ocid="nav.link"
          className="flex items-center gap-3 group"
        >
          <div className="w-9 h-9 rounded-lg bg-primary flex items-center justify-center text-primary-foreground font-bold text-sm shadow-glow">
            AD
          </div>
          <span className="font-semibold text-foreground hidden sm:block">
            Abineshwaran D
          </span>
        </a>

        {/* Desktop links */}
        <div className="hidden md:flex items-center gap-1">
          {links.map((l) => (
            <a
              key={l.href}
              href={l.href}
              data-ocid="nav.link"
              className="px-3 py-2 text-sm text-muted-foreground hover:text-primary transition-colors duration-200 rounded-md hover:bg-primary/10"
            >
              {l.label}
            </a>
          ))}
        </div>

        {/* Resume btn */}
        <div className="hidden md:block">
          <Button
            variant="outline"
            size="sm"
            data-ocid="nav.button"
            className="border-primary/50 text-primary hover:bg-primary/10 hover:border-primary"
          >
            Resume
          </Button>
        </div>

        {/* Mobile hamburger */}
        <button
          type="button"
          className="md:hidden text-muted-foreground hover:text-foreground"
          onClick={() => setMenuOpen((v) => !v)}
          aria-label="Toggle menu"
        >
          {menuOpen ? <X size={22} /> : <Menu size={22} />}
        </button>
      </div>

      {/* Mobile menu */}
      {menuOpen && (
        <div className="md:hidden glass-card border-t border-border px-6 py-4 flex flex-col gap-3">
          {links.map((l) => (
            <a
              key={l.href}
              href={l.href}
              data-ocid="nav.link"
              onClick={() => setMenuOpen(false)}
              className="text-sm text-muted-foreground hover:text-primary transition-colors"
            >
              {l.label}
            </a>
          ))}
          <Button
            variant="outline"
            size="sm"
            className="border-primary/50 text-primary mt-1"
          >
            Resume
          </Button>
        </div>
      )}
    </nav>
  );
}

// ---------- Hero Section ----------
function HeroSection() {
  return (
    <section
      id="home"
      data-ocid="hero.section"
      className="min-h-screen flex items-center pt-20 pb-16"
    >
      <div className="max-w-6xl mx-auto px-6 w-full">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          {/* Left – Avatar */}
          <div className="flex justify-center lg:justify-start order-2 lg:order-1">
            <div className="relative">
              {/* Glow rings */}
              <div className="absolute inset-0 rounded-2xl blue-glow animate-pulse-glow" />
              <div className="relative z-10 w-72 h-80 lg:w-80 lg:h-96 rounded-2xl overflow-hidden border border-primary/30">
                <img
                  src="/assets/generated/abinesh-avatar.dim_400x500.png"
                  alt="Abineshwaran D"
                  className="w-full h-full object-cover object-top"
                />
              </div>
              {/* Floating code card */}
              <div className="absolute -top-4 -right-8 glass-card rounded-lg px-3 py-2 animate-float hidden md:block">
                <code className="text-xs text-accent font-mono">
                  const dev = "AD";
                </code>
              </div>
              {/* Floating badge */}
              <div className="absolute -bottom-4 -left-6 glass-card rounded-lg px-3 py-2 animate-float [animation-delay:2s] hidden md:block">
                <div className="flex items-center gap-2">
                  <div className="w-2 h-2 rounded-full bg-green-400 animate-pulse" />
                  <span className="text-xs text-foreground font-medium">
                    Open to work
                  </span>
                </div>
              </div>
            </div>
          </div>

          {/* Right – Text */}
          <div className="order-1 lg:order-2">
            <p className="text-accent text-sm font-semibold tracking-widest uppercase mb-3">
              👋 Hello World
            </p>
            <h1 className="text-4xl sm:text-5xl lg:text-[3.5rem] font-bold leading-tight text-foreground mb-4">
              Hi, I&apos;m <span className="text-gradient">ABINESHWARAN D</span>
            </h1>
            <p className="text-lg text-muted-foreground mb-4 font-medium">
              Fresh BSc IT Graduate · Developer · Problem Solver
            </p>
            <p className="text-muted-foreground leading-relaxed mb-8 max-w-lg">
              Passionate about building intelligent systems and clean software.
              I transform ideas into code — from machine learning models to
              scalable applications — with Java, Python, C and C++.
            </p>

            <div className="flex flex-wrap gap-3">
              <Button
                asChild
                size="lg"
                data-ocid="hero.primary_button"
                className="bg-primary hover:bg-primary/90 shadow-glow font-semibold"
              >
                <a href="#projects">View Projects</a>
              </Button>
              <Button
                asChild
                variant="outline"
                size="lg"
                data-ocid="hero.secondary_button"
                className="border-primary/50 text-primary hover:bg-primary/10"
              >
                <a href="#contact">Contact Me</a>
              </Button>
            </div>

            {/* Quick stats */}
            <div className="flex gap-6 mt-10 pt-8 border-t border-border">
              <div>
                <p className="text-2xl font-bold text-primary">2025</p>
                <p className="text-xs text-muted-foreground">Graduate</p>
              </div>
              <div>
                <p className="text-2xl font-bold text-primary">4+</p>
                <p className="text-xs text-muted-foreground">Tech Skills</p>
              </div>
              <div>
                <p className="text-2xl font-bold text-primary">3</p>
                <p className="text-xs text-muted-foreground">Languages</p>
              </div>
            </div>
          </div>
        </div>

        {/* Scroll indicator */}
        <div className="flex justify-center mt-12">
          <a
            href="#about"
            className="text-muted-foreground hover:text-primary transition-colors animate-float"
          >
            <ChevronDown size={24} />
          </a>
        </div>
      </div>
    </section>
  );
}

// ---------- About Section ----------
function AboutSection() {
  const ref = useFadeIn();
  return (
    <section
      id="about"
      data-ocid="about.section"
      className="py-24 section-divider"
    >
      <div className="max-w-6xl mx-auto px-6">
        <div className="mb-12">
          <p className="text-primary text-sm font-semibold tracking-widest uppercase mb-2">
            Who I Am
          </p>
          <h2 className="text-3xl font-bold text-foreground">About Me</h2>
        </div>

        <div
          ref={ref}
          className="fade-in grid grid-cols-1 lg:grid-cols-2 gap-10 items-start"
        >
          {/* Bio */}
          <div className="space-y-5">
            <div className="flex items-start gap-3">
              <div className="w-10 h-10 rounded-lg bg-primary/15 flex items-center justify-center flex-shrink-0 mt-1">
                <GraduationCap size={18} className="text-primary" />
              </div>
              <div>
                <h3 className="font-semibold text-foreground mb-1">
                  Education
                </h3>
                <p className="text-muted-foreground text-sm leading-relaxed">
                  BSc Information Technology (Computer Science & IT) from{" "}
                  <span className="text-foreground font-medium">
                    Sankara College of Science and Commerce, Coimbatore
                  </span>{" "}
                  — Class of 2025.
                </p>
              </div>
            </div>

            <div className="flex items-start gap-3">
              <div className="w-10 h-10 rounded-lg bg-primary/15 flex items-center justify-center flex-shrink-0 mt-1">
                <Cpu size={18} className="text-primary" />
              </div>
              <div>
                <h3 className="font-semibold text-foreground mb-1">
                  Technical Passion
                </h3>
                <p className="text-muted-foreground text-sm leading-relaxed">
                  I'm driven by a love for technology and problem-solving. My
                  expertise spans systems programming in C/C++, object-oriented
                  development in Java, and data-driven solutions with Python.
                  I'm especially passionate about machine learning and AI
                  applications.
                </p>
              </div>
            </div>

            <div className="flex items-start gap-3">
              <div className="w-10 h-10 rounded-lg bg-primary/15 flex items-center justify-center flex-shrink-0 mt-1">
                <Languages size={18} className="text-primary" />
              </div>
              <div>
                <h3 className="font-semibold text-foreground mb-1">
                  Multilingual
                </h3>
                <p className="text-muted-foreground text-sm leading-relaxed">
                  I communicate fluently in{" "}
                  <span className="text-foreground font-medium">English</span>,{" "}
                  <span className="text-foreground font-medium">Tamil</span>,
                  and{" "}
                  <span className="text-foreground font-medium">Malayalam</span>{" "}
                  — bridging technical ideas with people from diverse
                  backgrounds.
                </p>
              </div>
            </div>
          </div>

          {/* Quote card */}
          <div className="glass-card rounded-2xl p-8 relative overflow-hidden">
            <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-primary to-accent" />
            <div className="text-5xl text-primary/20 font-serif leading-none mb-4">
              &ldquo;
            </div>
            <blockquote className="text-lg text-foreground font-medium leading-relaxed mb-6">
              Code is the language I speak, and I speak it in three human
              languages too.
            </blockquote>
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-full bg-primary flex items-center justify-center text-primary-foreground font-bold text-sm">
                AD
              </div>
              <div>
                <p className="font-semibold text-foreground text-sm">
                  Abineshwaran D
                </p>
                <p className="text-xs text-muted-foreground">
                  BSc IT Graduate, 2025
                </p>
              </div>
            </div>

            {/* Language badges */}
            <div className="flex gap-2 mt-6 flex-wrap">
              {["🇬🇧 English", "🇮🇳 Tamil", "🌴 Malayalam"].map((lang) => (
                <Badge
                  key={lang}
                  variant="secondary"
                  className="bg-primary/10 text-primary border border-primary/20 text-xs"
                >
                  {lang}
                </Badge>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

// ---------- Skills Section ----------
function SkillsSection() {
  const skills = [
    {
      icon: "☕",
      name: "Java",
      level: 80,
      category: "Object-Oriented Programming",
    },
    { icon: "🐍", name: "Python", level: 85, category: "Data Science & ML" },
    { icon: "⚙️", name: "C", level: 75, category: "Systems Programming" },
    { icon: "🔧", name: "C++", level: 75, category: "Systems & OOP" },
    { icon: "🗣️", name: "English", level: 95, category: "Professional Fluency" },
    { icon: "🌟", name: "Tamil", level: 98, category: "Native Language" },
    { icon: "🌴", name: "Malayalam", level: 80, category: "Conversational" },
  ];

  const ref = useFadeIn();

  return (
    <section
      id="skills"
      data-ocid="skills.section"
      className="py-24 section-divider"
    >
      <div className="max-w-6xl mx-auto px-6">
        <div className="mb-12">
          <p className="text-primary text-sm font-semibold tracking-widest uppercase mb-2">
            What I Know
          </p>
          <h2 className="text-3xl font-bold text-foreground">
            Skills & Expertise
          </h2>
        </div>

        <div className="mb-8">
          <div className="flex items-center gap-2 mb-1">
            <Code2 size={16} className="text-primary" />
            <h3 className="text-sm font-semibold text-muted-foreground uppercase tracking-wider">
              Technical Skills
            </h3>
          </div>
        </div>

        <div
          ref={ref}
          className="fade-in grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4"
        >
          {skills.map((s) => (
            <SkillCard key={s.name} {...s} />
          ))}
        </div>
      </div>
    </section>
  );
}

// ---------- Projects Section ----------
function ProjectsSection() {
  const ref = useFadeIn();

  return (
    <section
      id="projects"
      data-ocid="projects.section"
      className="py-24 section-divider"
    >
      <div className="max-w-6xl mx-auto px-6">
        <div className="mb-12">
          <p className="text-primary text-sm font-semibold tracking-widest uppercase mb-2">
            What I Built
          </p>
          <h2 className="text-3xl font-bold text-foreground">Projects</h2>
        </div>

        <div
          ref={ref}
          className="fade-in grid grid-cols-1 lg:grid-cols-2 gap-6"
        >
          {/* Featured project */}
          <div
            className="glass-card rounded-2xl p-7 hover:border-primary/50 transition-all duration-300 hover:shadow-glow col-span-1 lg:col-span-2"
            data-ocid="projects.item.1"
          >
            <div className="flex items-start justify-between flex-wrap gap-4 mb-4">
              <div>
                <div className="flex items-center gap-2 mb-2">
                  <span className="text-2xl">🔍</span>
                  <Badge className="bg-primary/20 text-primary border-primary/30 text-xs">
                    Featured Project
                  </Badge>
                </div>
                <h3 className="text-xl font-bold text-foreground">
                  Fake News Detection
                </h3>
              </div>
              <div className="flex gap-2">
                <Button
                  variant="outline"
                  size="sm"
                  asChild
                  data-ocid="projects.secondary_button"
                  className="border-border text-muted-foreground hover:text-primary hover:border-primary/50"
                >
                  <a
                    href="https://github.com/abineshwaran"
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    <Github size={14} className="mr-1.5" />
                    GitHub
                  </a>
                </Button>
                <Button
                  size="sm"
                  asChild
                  data-ocid="projects.primary_button"
                  className="bg-primary hover:bg-primary/90"
                >
                  <a
                    href="https://github.com/abineshwaran"
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    <ExternalLink size={14} className="mr-1.5" />
                    Demo
                  </a>
                </Button>
              </div>
            </div>

            <p className="text-muted-foreground leading-relaxed mb-6">
              An intelligent system leveraging machine learning algorithms to
              distinguish real news from fake news, built using Python and NLP
              techniques. The system analyzes linguistic patterns, source
              credibility, and semantic features to deliver high-accuracy
              classification of news articles in real-time.
            </p>

            <div className="flex flex-wrap gap-2">
              {[
                "Python",
                "Machine Learning",
                "NLP",
                "Data Science",
                "Scikit-learn",
                "NLTK",
              ].map((tag) => (
                <Badge
                  key={tag}
                  variant="secondary"
                  className="bg-secondary text-muted-foreground border border-border text-xs"
                >
                  {tag}
                </Badge>
              ))}
            </div>

            {/* Feature highlights */}
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 mt-6 pt-6 border-t border-border">
              {[
                { label: "Algorithm", value: "Naive Bayes / SVM" },
                { label: "Language", value: "Python 3" },
                { label: "Domain", value: "NLP & ML" },
              ].map((f) => (
                <div key={f.label} className="text-center">
                  <p className="text-primary font-semibold text-sm">
                    {f.value}
                  </p>
                  <p className="text-xs text-muted-foreground mt-0.5">
                    {f.label}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </div>

        <p className="text-center text-muted-foreground text-sm mt-8">
          More projects coming soon — currently building new experiences.
        </p>
      </div>
    </section>
  );
}

// ---------- Contact Section ----------
function ContactSection() {
  const ref = useFadeIn();
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    message: "",
  });

  return (
    <section
      id="contact"
      data-ocid="contact.section"
      className="py-24 section-divider"
    >
      <div className="max-w-6xl mx-auto px-6">
        <div className="mb-12">
          <p className="text-primary text-sm font-semibold tracking-widest uppercase mb-2">
            Get In Touch
          </p>
          <h2 className="text-3xl font-bold text-foreground">Contact Me</h2>
        </div>

        <div
          ref={ref}
          className="fade-in grid grid-cols-1 lg:grid-cols-2 gap-10"
        >
          {/* Left */}
          <div>
            <h3 className="text-xl font-semibold text-foreground mb-3">
              Let&apos;s Connect
            </h3>
            <p className="text-muted-foreground leading-relaxed mb-8">
              I'm a fresh 2025 BSc IT graduate actively looking for
              opportunities in software development, machine learning, and
              related tech roles. Whether it's a full-time position, internship,
              or collaboration — I'd love to hear from you!
            </p>

            <div className="space-y-4">
              <a
                href="mailto:abineshwarandbscit2025@sankara.ac.in"
                data-ocid="contact.link"
                className="flex items-center gap-4 glass-card rounded-xl p-4 hover:border-primary/50 transition-all duration-200 group"
              >
                <div className="w-10 h-10 rounded-lg bg-primary/15 flex items-center justify-center group-hover:bg-primary/25 transition-colors">
                  <Mail size={18} className="text-primary" />
                </div>
                <div>
                  <p className="text-xs text-muted-foreground mb-0.5">Email</p>
                  <p className="text-sm font-medium text-foreground">
                    abineshwarandbscit2025@sankara.ac.in
                  </p>
                </div>
              </a>

              <a
                href="tel:+919344460917"
                data-ocid="contact.link"
                className="flex items-center gap-4 glass-card rounded-xl p-4 hover:border-primary/50 transition-all duration-200 group"
              >
                <div className="w-10 h-10 rounded-lg bg-primary/15 flex items-center justify-center group-hover:bg-primary/25 transition-colors">
                  <Phone size={18} className="text-primary" />
                </div>
                <div>
                  <p className="text-xs text-muted-foreground mb-0.5">Mobile</p>
                  <p className="text-sm font-medium text-foreground">
                    +91 93444 60917
                  </p>
                </div>
              </a>
            </div>

            {/* Social */}
            <div className="mt-8">
              <p className="text-xs text-muted-foreground uppercase tracking-wider mb-3">
                Find me on
              </p>
              <div className="flex gap-3">
                {[
                  {
                    icon: <Github size={18} />,
                    label: "GitHub",
                    href: "https://github.com/abineshwaran",
                  },
                  {
                    icon: <Linkedin size={18} />,
                    label: "LinkedIn",
                    href: "#",
                  },
                  {
                    icon: <Twitter size={18} />,
                    label: "Twitter",
                    href: "https://twitter.com",
                  },
                ].map((s) => (
                  <a
                    key={s.label}
                    href={s.href}
                    data-ocid="contact.link"
                    aria-label={s.label}
                    className="w-10 h-10 glass-card rounded-lg flex items-center justify-center text-muted-foreground hover:text-primary hover:border-primary/50 transition-all duration-200"
                  >
                    {s.icon}
                  </a>
                ))}
              </div>
            </div>
          </div>

          {/* Right – Form */}
          <form
            data-ocid="contact.modal"
            onSubmit={(e) => e.preventDefault()}
            className="glass-card rounded-2xl p-7 space-y-5"
          >
            <div className="space-y-2">
              <Label htmlFor="name" className="text-sm text-muted-foreground">
                Your Name
              </Label>
              <Input
                id="name"
                data-ocid="contact.input"
                placeholder="John Doe"
                value={formData.name}
                onChange={(e) =>
                  setFormData((p) => ({ ...p, name: e.target.value }))
                }
                className="bg-secondary/50 border-border focus:border-primary"
              />
            </div>

            <div className="space-y-2">
              <Label htmlFor="email" className="text-sm text-muted-foreground">
                Email Address
              </Label>
              <Input
                id="email"
                type="email"
                data-ocid="contact.input"
                placeholder="you@example.com"
                value={formData.email}
                onChange={(e) =>
                  setFormData((p) => ({ ...p, email: e.target.value }))
                }
                className="bg-secondary/50 border-border focus:border-primary"
              />
            </div>

            <div className="space-y-2">
              <Label
                htmlFor="message"
                className="text-sm text-muted-foreground"
              >
                Message
              </Label>
              <Textarea
                id="message"
                data-ocid="contact.textarea"
                placeholder="I'd like to discuss an opportunity..."
                rows={5}
                value={formData.message}
                onChange={(e) =>
                  setFormData((p) => ({ ...p, message: e.target.value }))
                }
                className="bg-secondary/50 border-border focus:border-primary resize-none"
              />
            </div>

            <Button
              type="submit"
              data-ocid="contact.submit_button"
              className="w-full bg-primary hover:bg-primary/90 font-semibold shadow-glow"
            >
              <Mail size={16} className="mr-2" />
              Send Message
            </Button>
          </form>
        </div>
      </div>
    </section>
  );
}

// ---------- Footer ----------
function Footer() {
  const year = new Date().getFullYear();
  const links = [
    { label: "Home", href: "#home" },
    { label: "About", href: "#about" },
    { label: "Skills", href: "#skills" },
    { label: "Projects", href: "#projects" },
    { label: "Contact", href: "#contact" },
  ];

  return (
    <footer className="section-divider py-10">
      <div className="max-w-6xl mx-auto px-6">
        <div className="flex flex-col sm:flex-row items-center justify-between gap-4">
          <p className="text-sm text-muted-foreground">
            &copy; {year} Abineshwaran D &mdash; BSc IT Graduate
          </p>
          <nav className="flex gap-5">
            {links.map((l) => (
              <a
                key={l.href}
                href={l.href}
                data-ocid="nav.link"
                className="text-xs text-muted-foreground hover:text-primary transition-colors"
              >
                {l.label}
              </a>
            ))}
          </nav>
          <p className="text-xs text-muted-foreground/60">
            Built with ❤️ using{" "}
            <a
              href={`https://caffeine.ai?utm_source=caffeine-footer&utm_medium=referral&utm_content=${encodeURIComponent(typeof window !== "undefined" ? window.location.hostname : "")}`}
              className="hover:text-primary transition-colors"
              target="_blank"
              rel="noopener noreferrer"
            >
              caffeine.ai
            </a>
          </p>
        </div>
      </div>
    </footer>
  );
}

// ---------- App ----------
export default function App() {
  return (
    <div className="min-h-screen">
      <Navbar />
      <main>
        <HeroSection />
        <AboutSection />
        <SkillsSection />
        <ProjectsSection />
        <ContactSection />
      </main>
      <Footer />
    </div>
  );
}
