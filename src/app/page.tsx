import Navbar from "@/components/Navbar";
import HeroScene3D from "@/components/HeroScene3D";
import TiltCard3D from "@/components/TiltCard3D";
import SectionHeading from "@/components/SectionHeading";
import SkillsShowcase from "@/components/SkillsShowcase";
import ContactSection from "@/components/ContactSection";
import { RESUME_DATA } from "@/data/resume";
import {
  ArrowRight,
  ExternalLink,
  Briefcase,
  GraduationCap,
  Trophy,
  Mail,
  MapPin,
  Calendar,
  Target,
  Download,
} from "lucide-react";
import { GitHubIcon, LinkedInIcon } from "@/components/SocialIcons";

export default function Home() {
  return (
    <div className="min-h-screen flex flex-col">
      <Navbar />

      <main className="flex-1">
        {/* HERO SECTION */}
        <section
          id="home"
          className="relative pt-22 pb-8 sm:pt-28 sm:pb-12 px-4 sm:px-6 overflow-hidden"
        >
          <div className="mx-auto max-w-6xl grid grid-cols-1 lg:grid-cols-12 gap-6 sm:gap-10 lg:gap-8 items-center">
            {/* Left Copy */}
            <div className="order-2 lg:order-1 lg:col-span-7 space-y-5 sm:space-y-6">
              <div className="inline-flex items-center gap-2.5 px-3.5 py-1.5 rounded-full pearl-glass text-xs font-semibold text-[#1d3557]">
                <span className="relative flex h-2 w-2">
                  <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-[#1d3557] opacity-75" />
                  <span className="relative inline-flex rounded-full h-2 w-2 bg-[#0a192f]" />
                </span>
                <span>B.Tech CSE · {RESUME_DATA.location}</span>
              </div>

              <div>
                <h1 className="text-3xl sm:text-5xl lg:text-6xl font-extrabold tracking-tight text-[#0a192f] leading-[1.1]">
                  {RESUME_DATA.name}
                </h1>
                <p className="mt-2.5 sm:mt-3 text-lg sm:text-2xl font-bold text-[#3b5b8c]">
                  {RESUME_DATA.tagline}
                </p>
                <p className="mt-1.5 text-xs sm:text-base font-semibold tracking-wide text-[#1d3557] leading-relaxed">
                  {RESUME_DATA.subTagline}
                </p>
              </div>

              <p className="max-w-xl text-sm sm:text-lg text-[#526785] leading-relaxed">
                {RESUME_DATA.bio}
              </p>

              {/* CTA Buttons */}
              <div className="flex flex-wrap items-center gap-2.5 sm:gap-3.5 pt-1">
                <a
                  href="#projects"
                  className="inline-flex items-center justify-center gap-2 px-5 sm:px-6 py-3 sm:py-3.5 rounded-xl navy-3d-card text-[#f8f7f4] text-sm font-semibold transition-transform duration-200 hover:-translate-y-0.5"
                >
                  Explore Projects
                  <ArrowRight className="w-4 h-4" />
                </a>
                <a
                  href="/Dharshani_Sivapakasam_Resume.pdf"
                  download="Dharshani_Sivapakasam_Resume.pdf"
                  className="inline-flex items-center justify-center gap-2 px-4 sm:px-6 py-3 sm:py-3.5 rounded-xl pearl-glass text-[#0a192f] text-sm font-semibold hover:bg-white transition-transform duration-200 hover:-translate-y-0.5"
                >
                  <Download className="w-4 h-4" />
                  Download Resume
                </a>
                <a
                  href="#contact"
                  className="inline-flex items-center justify-center gap-2 px-4 sm:px-5 py-3 sm:py-3.5 rounded-xl pearl-glass text-[#0a192f] text-sm font-semibold hover:bg-white transition-transform duration-200 hover:-translate-y-0.5"
                >
                  Get in Touch
                </a>
                <div className="flex items-center gap-2 ml-1">
                  <a
                    href={RESUME_DATA.contact.github}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label="GitHub Profile"
                    className="p-3 rounded-xl pearl-glass text-[#0a192f] hover:bg-[#0a192f] hover:text-[#f8f7f4] transition-colors"
                  >
                    <GitHubIcon className="w-4 h-4" />
                  </a>
                  <a
                    href={RESUME_DATA.contact.linkedin}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label="LinkedIn Profile"
                    className="p-3 rounded-xl pearl-glass text-[#0a192f] hover:bg-[#0a192f] hover:text-[#f8f7f4] transition-colors"
                  >
                    <LinkedInIcon className="w-4 h-4" />
                  </a>
                  <a
                    href={`mailto:${RESUME_DATA.contact.email}`}
                    aria-label="Email Dharshani"
                    className="p-3 rounded-xl pearl-glass text-[#0a192f] hover:bg-[#0a192f] hover:text-[#f8f7f4] transition-colors"
                  >
                    <Mail className="w-4 h-4" />
                  </a>
                </div>
              </div>

              {/* Quick 3D Metric Pills */}
              <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 pt-4">
                {[
                  { value: "8.4", label: "B.Tech CGPA" },
                  { value: "2", label: "Internships" },
                  { value: "2+", label: "Live Deployments" },
                  { value: "1st", label: "AI Expo Prize" },
                ].map((stat) => (
                  <div
                    key={stat.label}
                    className="pearl-glass rounded-xl p-3.5 text-center transition-transform duration-200 hover:-translate-y-1"
                  >
                    <div className="text-xl font-extrabold text-[#0a192f]">
                      {stat.value}
                    </div>
                    <div className="text-xs font-medium text-[#526785] mt-0.5">
                      {stat.label}
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Right 3D Sculpture */}
            <div className="order-1 lg:order-2 lg:col-span-5 h-[310px] sm:h-[420px] lg:h-[460px]">
              <HeroScene3D />
            </div>
          </div>
        </section>

        {/* ABOUT ME SECTION */}
        <section id="about" className="py-10 sm:py-12 px-4 sm:px-6">
          <div className="mx-auto max-w-6xl">
            <SectionHeading
              eyebrow="Introduction"
              title="About Me"
              description="Bridging business needs and modern technology through full-stack engineering and AI-powered workflows."
            />

            <TiltCard3D variant="pearl" intensity={4} className="p-5 sm:p-9">
              <div className="space-y-4 text-base text-[#334155] leading-relaxed">
                <p>
                  Hello! I&apos;m{" "}
                  <span className="font-bold text-[#0a192f]">
                    Dharshani Sivapakasam
                  </span>
                  , a Computer Science and Engineering student with a passion for
                  technology, innovation, and creating meaningful digital solutions.
                </p>
                <p>
                  I enjoy exploring AI-powered development tools like{" "}
                  <span className="font-semibold text-[#1d3557]">Cursor</span> and{" "}
                  <span className="font-semibold text-[#1d3557]">
                    Google Antigravity
                  </span>{" "}
                  to build modern, user-friendly web applications and turn creative
                  ideas into reality. With hands-on experience in frontend and
                  full-stack development, I&apos;m continuously exploring new
                  technologies and finding smarter ways to solve problems.
                </p>
                <p>
                  Beyond coding, I&apos;m equally interested in understanding
                  business challenges, interacting with clients, gathering
                  requirements, and identifying the right technical solutions. I
                  believe great technology starts with understanding people&apos;s
                  needs and ends with delivering solutions that make a real
                  difference.
                </p>
                <p>
                  I&apos;m a curious learner, an adaptable team player, and someone
                  who enjoys bringing together technology, creativity, and
                  communication to create value.
                </p>

                <div className="mt-6 pt-5 border-t border-[#112240]/10">
                  <div className="rounded-xl bg-[#eef3f9] border border-[#0a192f]/12 p-4 sm:p-5 flex items-start gap-3.5">
                    <div className="w-9 h-9 rounded-lg bg-[#0a192f] text-[#f8f7f4] flex items-center justify-center shrink-0 mt-0.5">
                      <Target className="w-4 h-4" />
                    </div>
                    <p className="text-sm sm:text-base font-bold text-[#0a192f] leading-snug">
                      My goal is to bridge the gap between business needs and
                      technology through innovative thinking and practical
                      solutions.
                    </p>
                  </div>
                </div>
              </div>
            </TiltCard3D>
          </div>
        </section>

        {/* PROJECTS SECTION */}
        <section id="projects" className="py-10 sm:py-12 px-4 sm:px-6">
          <div className="mx-auto max-w-6xl">
            <SectionHeading
              eyebrow="Featured Work"
              title="Projects"
              description="Full-stack web applications and AI-integrated platforms built from architecture to live deployment."
            />

            <div className="grid grid-cols-1 lg:grid-cols-2 gap-7">
              {RESUME_DATA.projects.map((project, index) => {
                const isNavy = index === 0;
                return (
                  <TiltCard3D
                    key={project.title}
                    variant={isNavy ? "navy" : "pearl"}
                    intensity={7}
                    className="p-5 sm:p-8 flex flex-col justify-between"
                  >
                    <div className="flex flex-col h-full justify-between gap-6">
                      <div>
                        <div className="flex flex-wrap items-center justify-between gap-2 mb-3">
                          <span
                            className={`inline-flex items-center gap-1.5 font-mono text-xs font-semibold px-3 py-1 rounded-full ${isNavy
                                ? "bg-white/12 text-[#dbe7f5]"
                                : "bg-[#0a192f]/8 text-[#1d3557]"
                              }`}
                          >
                            <Calendar className="w-3 h-3" />
                            {project.date}
                          </span>

                          {project.liveUrl && (
                            <a
                              href={project.liveUrl}
                              target="_blank"
                              rel="noopener noreferrer"
                              className={`inline-flex items-center gap-1.5 text-xs font-semibold px-3 py-1 rounded-full transition ${isNavy
                                  ? "bg-[#f8f7f4] text-[#0a192f] hover:bg-white"
                                  : "bg-[#0a192f] text-[#f8f7f4] hover:bg-[#112240]"
                                }`}
                            >
                              Live Demo
                              <ExternalLink className="w-3 h-3" />
                            </a>
                          )}
                        </div>

                        <h3 className="text-xl sm:text-2xl font-bold tracking-tight">
                          {project.title}
                        </h3>
                        <p
                          className={`text-sm font-medium mt-1 ${isNavy ? "text-[#93c5fd]" : "text-[#3b5b8c]"
                            }`}
                        >
                          {project.subtitle}
                        </p>

                        <ul className="mt-5 space-y-2.5">
                          {project.highlights.map((point) => (
                            <li
                              key={point}
                              className={`flex items-start gap-2.5 text-sm leading-relaxed ${isNavy ? "text-[#dbe7f5]" : "text-[#334155]"
                                }`}
                            >
                              <span
                                className={`mt-2 w-1.5 h-1.5 rounded-full shrink-0 ${isNavy ? "bg-[#93c5fd]" : "bg-[#1d3557]"
                                  }`}
                              />
                              <span>{point}</span>
                            </li>
                          ))}
                        </ul>
                      </div>

                      <div className="flex flex-wrap gap-2 pt-4 border-t border-current/10">
                        {project.technologies.map((tech) => (
                          <span
                            key={tech}
                            className={`px-2.5 py-1 rounded-lg font-mono text-xs font-medium ${isNavy
                                ? "bg-white/10 text-[#f8f7f4] border border-white/12"
                                : "bg-[#eef3f9] text-[#0a192f] border border-[#0a192f]/10"
                              }`}
                          >
                            {tech}
                          </span>
                        ))}
                      </div>
                    </div>
                  </TiltCard3D>
                );
              })}
            </div>
          </div>
        </section>

        {/* EXPERIENCE & EDUCATION SECTION */}
        <section id="experience" className="py-10 sm:py-12 px-4 sm:px-6">
          <div className="mx-auto max-w-6xl">
            <SectionHeading
              eyebrow="Background"
              title="Internships & Education"
              description="Hands-on industry experience shipping production web applications alongside strong computer science fundamentals."
            />

            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
              {/* Internships Column */}
              <div className="lg:col-span-7 space-y-6">
                <div className="flex items-center gap-2.5 text-sm font-bold uppercase tracking-wider text-[#1d3557]">
                  <Briefcase className="w-4 h-4" />
                  <span>Industry Internships</span>
                </div>

                {RESUME_DATA.internships.map((intern) => (
                  <TiltCard3D
                    key={`${intern.company}-${intern.date}`}
                    variant="pearl"
                    intensity={6}
                    className="p-6 sm:p-7"
                  >
                    <div className="flex flex-wrap items-start justify-between gap-2">
                      <div>
                        <h3 className="text-lg sm:text-xl font-bold text-[#0a192f]">
                          {intern.role}
                        </h3>
                        <p className="text-sm font-semibold text-[#3b5b8c] mt-0.5">
                          {intern.company}
                        </p>
                      </div>
                      <div className="sm:text-right">
                        <span className="inline-block font-mono text-xs font-semibold px-3 py-1 rounded-full bg-[#0a192f] text-[#f8f7f4]">
                          {intern.date}
                        </span>
                        <p className="text-xs text-[#526785] mt-1">
                          {intern.type}
                        </p>
                      </div>
                    </div>

                    <ul className="mt-4 space-y-2">
                      {intern.highlights.map((item) => (
                        <li
                          key={item}
                          className="flex items-start gap-2.5 text-sm text-[#334155] leading-relaxed"
                        >
                          <span className="mt-2 w-1.5 h-1.5 rounded-full bg-[#1d3557] shrink-0" />
                          <span>{item}</span>
                        </li>
                      ))}
                    </ul>

                    <div className="mt-5 pt-4 border-t border-[#112240]/10 flex flex-wrap items-center justify-between gap-3">
                      <div className="flex flex-wrap gap-1.5">
                        {intern.technologies.map((tech) => (
                          <span
                            key={tech}
                            className="px-2.5 py-1 rounded-lg bg-[#eef3f9] text-[#0a192f] font-mono text-xs font-medium"
                          >
                            {tech}
                          </span>
                        ))}
                      </div>
                      {intern.liveUrl && (
                        <a
                          href={intern.liveUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex items-center gap-1 text-xs font-semibold text-[#0a192f] hover:text-[#3b5b8c] underline underline-offset-4"
                        >
                          Live Client Page
                          <ExternalLink className="w-3 h-3" />
                        </a>
                      )}
                    </div>
                  </TiltCard3D>
                ))}
              </div>

              {/* Education Column */}
              <div className="lg:col-span-5 space-y-6">
                <div className="flex items-center gap-2.5 text-sm font-bold uppercase tracking-wider text-[#1d3557]">
                  <GraduationCap className="w-4 h-4" />
                  <span>Education</span>
                </div>

                {RESUME_DATA.education.map((edu, idx) => (
                  <TiltCard3D
                    key={edu.institution}
                    variant={idx === 0 ? "navy" : "pearl"}
                    intensity={7}
                    className="p-6 sm:p-7"
                  >
                    <div className="flex items-center justify-between gap-2 mb-3">
                      <span
                        className={`font-mono text-xs font-semibold px-3 py-1 rounded-full ${idx === 0
                            ? "bg-white/15 text-[#dbe7f5]"
                            : "bg-[#0a192f]/8 text-[#1d3557]"
                          }`}
                      >
                        {edu.period}
                      </span>
                      <span
                        className={`text-xs font-bold px-3 py-1 rounded-full ${idx === 0
                            ? "bg-[#f8f7f4] text-[#0a192f]"
                            : "bg-[#0a192f] text-[#f8f7f4]"
                          }`}
                      >
                        {edu.score}
                      </span>
                    </div>

                    <h3 className="text-lg font-bold leading-snug">
                      {edu.institution}
                    </h3>
                    <p
                      className={`text-sm font-medium mt-1.5 ${idx === 0 ? "text-[#dbe7f5]" : "text-[#334155]"
                        }`}
                    >
                      {edu.degree}
                    </p>
                    <p
                      className={`inline-flex items-center gap-1.5 text-xs mt-3 ${idx === 0 ? "text-[#93c5fd]" : "text-[#526785]"
                        }`}
                    >
                      <MapPin className="w-3.5 h-3.5" />
                      {edu.location}
                    </p>
                  </TiltCard3D>
                ))}
              </div>
            </div>
          </div>
        </section>

        {/* SKILLS SECTION */}
        <section id="skills" className="py-10 sm:py-12 px-4 sm:px-6">
          <div className="mx-auto max-w-6xl">
            <SectionHeading
              eyebrow="Technical Arsenal"
              title="Skills & Capabilities"
              description="Technologies, frameworks, and collaborative strengths across frontend, backend, databases, and AI/ML integration."
            />
            <SkillsShowcase />
          </div>
        </section>

        {/* ACHIEVEMENTS SECTION */}
        <section id="achievements" className="py-10 sm:py-12 px-4 sm:px-6">
          <div className="mx-auto max-w-6xl">
            <SectionHeading
              eyebrow="Recognition"
              title="Achievements"
              description="Recognized for building innovative AI and Industry 4.0 prototypes in competitive hackathons and solution expos."
            />

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {RESUME_DATA.achievements.map((item, idx) => (
                <TiltCard3D
                  key={item.event}
                  variant={idx === 0 ? "navy" : "pearl"}
                  intensity={8}
                  className="p-7 sm:p-8"
                >
                  <div className="flex items-start gap-4">
                    <div
                      className={`w-12 h-12 rounded-2xl flex items-center justify-center shrink-0 ${idx === 0
                          ? "bg-white/15 text-[#fde68a]"
                          : "bg-[#0a192f] text-[#fde68a]"
                        }`}
                    >
                      <Trophy className="w-6 h-6" />
                    </div>
                    <div>
                      <div className="flex flex-wrap items-center gap-2 mb-1">
                        <span
                          className={`font-mono text-xs font-semibold uppercase tracking-wider ${idx === 0 ? "text-[#93c5fd]" : "text-[#3b5b8c]"
                            }`}
                        >
                          {item.title} · {item.year}
                        </span>
                      </div>
                      <h3 className="text-lg sm:text-xl font-bold leading-snug">
                        {item.event}
                      </h3>
                      <p
                        className={`mt-2.5 text-sm leading-relaxed ${idx === 0 ? "text-[#dbe7f5]" : "text-[#526785]"
                          }`}
                      >
                        {item.description}
                      </p>
                    </div>
                  </div>
                </TiltCard3D>
              ))}
            </div>
          </div>
        </section>

        {/* CONTACT SECTION */}
        <section id="contact" className="py-10 sm:py-14 px-4 sm:px-6">
          <div className="mx-auto max-w-6xl">
            <SectionHeading
              eyebrow="Connect"
              title="Get in Touch"
              description="Available for full-stack development roles, internships, and innovative technology collaborations."
            />
            <ContactSection />
          </div>
        </section>
      </main>

      {/* FOOTER */}
      <footer className="border-t border-[#112240]/10 bg-white/50 backdrop-blur-md py-8 px-4 sm:px-6">
        <div className="mx-auto max-w-6xl flex flex-col sm:flex-row items-center justify-between gap-4 text-sm text-[#526785]">
          <p>
            © 2026{" "}
            <span className="font-semibold text-[#0a192f]">
              {RESUME_DATA.name}
            </span>
          </p>
          <div className="flex items-center gap-5 font-medium">
            <a
              href={RESUME_DATA.contact.github}
              target="_blank"
              rel="noopener noreferrer"
              className="hover:text-[#0a192f] transition"
            >
              GitHub
            </a>
            <a
              href={RESUME_DATA.contact.linkedin}
              target="_blank"
              rel="noopener noreferrer"
              className="hover:text-[#0a192f] transition"
            >
              LinkedIn
            </a>
            <a
              href={`mailto:${RESUME_DATA.contact.email}`}
              className="hover:text-[#0a192f] transition"
            >
              Email
            </a>
          </div>
        </div>
      </footer>
    </div>
  );
}
