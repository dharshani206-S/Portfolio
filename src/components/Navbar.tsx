"use client";

import { useEffect, useState } from "react";
import Image from "next/image";
import { Menu, X, Download } from "lucide-react";

const NAV_LINKS = [
  { id: "about", label: "About" },
  { id: "projects", label: "Projects" },
  { id: "experience", label: "Experience" },
  { id: "skills", label: "Skills" },
  { id: "achievements", label: "Achievements" },
  { id: "contact", label: "Contact" },
];

export default function Navbar() {
  const [active, setActive] = useState("about");
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > 24);
    };
    window.addEventListener("scroll", onScroll, { passive: true });
    onScroll();

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            setActive(entry.target.id);
          }
        });
      },
      { rootMargin: "-35% 0px -55% 0px" }
    );

    NAV_LINKS.forEach(({ id }) => {
      const el = document.getElementById(id);
      if (el) observer.observe(el);
    });

    return () => {
      window.removeEventListener("scroll", onScroll);
      observer.disconnect();
    };
  }, []);

  return (
    <header className="fixed top-3 sm:top-4 left-0 right-0 z-50 px-3 sm:px-6">
      <nav
        className={`mx-auto max-w-6xl rounded-2xl transition-all duration-300 ${
          scrolled
            ? "pearl-glass py-3 px-5 shadow-lg"
            : "bg-white/60 backdrop-blur-md border border-[#112240]/10 py-3.5 px-5"
        }`}
      >
        <div className="flex items-center justify-between">
          <a
            href="#home"
            className="flex items-center gap-2.5 group"
            aria-label="Dharshani Sivapakasam Home"
          >
            <Image
              src="/logo.jpg"
              alt="Dharshani Sivapakasam Logo"
              width={36}
              height={36}
              className="w-9 h-9 rounded-xl object-cover shadow-sm border border-[#112240]/15 transition-transform duration-300 group-hover:scale-105 group-hover:-rotate-3"
              priority
            />
            <span className="font-bold text-sm sm:text-base tracking-tight text-[#0a192f]">
              Dharshani<span className="text-[#3b5b8c]">.</span>
            </span>
          </a>

          {/* Desktop Links */}
          <ul className="hidden md:flex items-center gap-1">
            {NAV_LINKS.map((link) => {
              const isActive = active === link.id;
              return (
                <li key={link.id}>
                  <a
                    href={`#${link.id}`}
                    className={`px-3.5 py-2 rounded-xl text-sm font-medium transition-all duration-200 ${
                      isActive
                        ? "bg-[#0a192f] text-[#f8f7f4] shadow-sm"
                        : "text-[#1d3557] hover:bg-[#0a192f]/8 hover:text-[#0a192f]"
                    }`}
                  >
                    {link.label}
                  </a>
                </li>
              );
            })}
          </ul>

          <div className="hidden md:flex items-center gap-2.5">
            <a
              href="/Dharshani_Sivapakasam_Resume.pdf"
              download="Dharshani_Sivapakasam_Resume.pdf"
              className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl text-xs font-semibold tracking-wide uppercase pearl-glass text-[#0a192f] hover:bg-white transition-transform hover:-translate-y-0.5"
            >
              <Download className="w-3.5 h-3.5" />
              Resume
            </a>
            <a
              href="#contact"
              className="px-4 py-2 rounded-xl text-xs font-semibold tracking-wide uppercase navy-3d-card text-[#f8f7f4] hover:opacity-95 transition-transform hover:-translate-y-0.5"
            >
              Hire Me
            </a>
          </div>

          {/* Mobile Toggle */}
          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            className="md:hidden p-2 rounded-xl text-[#0a192f] hover:bg-[#0a192f]/10 transition"
            aria-label="Toggle navigation menu"
          >
            {mobileOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>

        {/* Mobile Drawer */}
        {mobileOpen && (
          <div className="md:hidden mt-3 pt-3 border-t border-[#112240]/10 flex flex-col gap-1">
            {NAV_LINKS.map((link) => (
              <a
                key={link.id}
                href={`#${link.id}`}
                onClick={() => setMobileOpen(false)}
                className={`px-3.5 py-2.5 rounded-xl text-sm font-medium transition ${
                  active === link.id
                    ? "bg-[#0a192f] text-[#f8f7f4]"
                    : "text-[#1d3557] hover:bg-[#0a192f]/8"
                }`}
              >
                {link.label}
              </a>
            ))}
            <a
              href="/Dharshani_Sivapakasam_Resume.pdf"
              download="Dharshani_Sivapakasam_Resume.pdf"
              onClick={() => setMobileOpen(false)}
              className="mt-1 inline-flex items-center gap-2 px-3.5 py-2.5 rounded-xl text-sm font-semibold navy-3d-card text-[#f8f7f4]"
            >
              <Download className="w-4 h-4" />
              Download Resume
            </a>
          </div>
        )}
      </nav>
    </header>
  );
}
