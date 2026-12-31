import { motion, AnimatePresence } from "framer-motion";
import { Download, Menu, X } from "lucide-react";
import { useState, useEffect } from "react";
import strings from "@/config/strings.json";
import { Link, useLocation } from "react-router";

export function Navbar() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const location = useLocation();
  const isHomePage = location.pathname === "/";

  useEffect(() => {
    const handleScroll = () => setIsScrolled(window.scrollY > 40);
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const navLinks = [
    { name: "Features", href: "#features" },
    { name: "Showcase", href: "#screenshots" },
    { name: "Changelog", href: "#changelog" },
    { name: "FAQ", href: "#faq" },
  ];

  return (
    <motion.header
      initial={{ y: -24, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.5, ease: "easeOut" }}
      className="fixed top-0 left-0 right-0 z-[100] px-4 pt-3 sm:pt-4 pointer-events-none"
    >
      <nav
        className={`pointer-events-auto mx-auto max-w-6xl rounded-full px-3 sm:px-4 h-14 sm:h-[60px] flex items-center justify-between transition-all duration-300 ${
          isScrolled
            ? "bg-[#0c0c10]/82 backdrop-blur-2xl border border-white/14 shadow-[0_18px_48px_rgba(0,0,0,0.6),inset_0_1px_0_rgba(255,255,255,0.14)]"
            : "bg-white/[0.045] backdrop-blur-xl border border-white/10 shadow-[inset_0_1px_0_rgba(255,255,255,0.10)]"
        }`}
      >
        <Link
          to="/"
          onClick={() => isHomePage && window.scrollTo({ top: 0, behavior: "smooth" })}
          className="flex items-center gap-2.5 pl-1 group"
        >
          <div className="w-9 h-9 rounded-[11px] bg-white/[0.08] border border-white/15 flex items-center justify-center p-1.5 shadow-[inset_0_1px_0_rgba(255,255,255,0.2)]">
            <img src="/muzifly-icon.png" alt="MuziFly" className="w-full h-full object-contain" />
          </div>
          <span className="text-[17px] font-bold tracking-tight text-white">
            {strings.app.name}
          </span>
        </Link>

        <div className="hidden md:flex items-center gap-7">
          {navLinks.map((link) => (
            <a
              key={link.name}
              href={isHomePage ? link.href : "/" + link.href}
              className="text-[13px] font-medium text-white/65 hover:text-white transition-colors"
            >
              {link.name}
            </a>
          ))}
        </div>

        <div className="flex items-center gap-2">
          <a
            href={strings.downloads.arm64}
            target="_blank"
            rel="noopener noreferrer"
            className="hidden sm:inline-flex items-center gap-2 h-9 px-4 rounded-full bg-[#FA233B] hover:bg-[#ff364d] text-white text-[13px] font-semibold transition-colors shadow-[0_8px_24px_rgba(250,35,59,0.35)]"
          >
            <Download className="w-3.5 h-3.5" />
            Download v5.0.6
          </a>
          <button
            type="button"
            aria-label="Toggle menu"
            className="md:hidden w-10 h-10 rounded-full flex items-center justify-center text-white/90 hover:bg-white/10 transition-colors"
            onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
          >
            {isMobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>
      </nav>

      <AnimatePresence>
        {isMobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0, y: -10, scale: 0.98 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: -10, scale: 0.98 }}
            transition={{ duration: 0.2 }}
            className="pointer-events-auto md:hidden mx-auto max-w-6xl mt-2 rounded-3xl glass-panel p-5"
          >
            <div className="flex flex-col gap-1">
              {navLinks.map((link) => (
                <a
                  key={link.name}
                  href={isHomePage ? link.href : "/" + link.href}
                  className="px-4 py-3 rounded-2xl text-[15px] font-medium text-white/85 hover:bg-white/[0.06] transition-colors"
                  onClick={() => setIsMobileMenuOpen(false)}
                >
                  {link.name}
                </a>
              ))}
              <div className="my-2 border-t border-white/10" />
              <div className="grid grid-cols-3 gap-2 px-2 pb-3 text-[13px] text-white/55">
                <Link to="/privacy" onClick={() => setIsMobileMenuOpen(false)}>Privacy</Link>
                <Link to="/terms" onClick={() => setIsMobileMenuOpen(false)}>Terms</Link>
                <Link to="/delete-account" onClick={() => setIsMobileMenuOpen(false)}>Delete Data</Link>
              </div>
              <a
                href={strings.downloads.arm64}
                target="_blank"
                rel="noopener noreferrer"
                onClick={() => setIsMobileMenuOpen(false)}
                className="flex items-center justify-center gap-2 h-12 rounded-2xl bg-[#FA233B] text-white text-[15px] font-semibold"
              >
                <Download className="w-4 h-4" />
                Download v5.0.6 APK
              </a>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.header>
  );
}
