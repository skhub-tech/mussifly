import { Github, Instagram, Send } from "lucide-react";
import strings from "@/config/strings.json";
import { Link, useLocation } from "react-router";

export function Footer() {
  const location = useLocation();
  const isHomePage = location.pathname === "/";

  return (
    <footer className="border-t border-white/10 bg-[#050507]/80 backdrop-blur-xl pt-16 pb-10">
      <div className="container mx-auto max-w-7xl px-5 sm:px-8">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-12 mb-12">
          <div className="md:col-span-2">
            <div className="flex items-center gap-2.5 mb-4">
              <div className="w-9 h-9 rounded-[11px] bg-white/[0.08] border border-white/14 flex items-center justify-center p-1.5">
                <img src="/muzifly-icon.png" alt="MuziFly" className="w-full h-full object-contain" />
              </div>
              <span className="text-xl font-bold tracking-tight text-white">
                {strings.app.name}
              </span>
            </div>
            <p className="text-[14px] text-white/56 leading-relaxed max-w-sm">
              {strings.footer.description}
            </p>
          </div>

          <div>
            <h4 className="text-[13px] font-semibold uppercase tracking-[0.12em] text-white/85 mb-4">
              Product
            </h4>
            <ul className="space-y-2.5 text-[14px] text-white/58">
              <li><a href={isHomePage ? "#features" : "/#features"} className="hover:text-white transition-colors">Features</a></li>
              <li><a href={isHomePage ? "#screenshots" : "/#screenshots"} className="hover:text-white transition-colors">Showcase</a></li>
              <li><a href={isHomePage ? "#changelog" : "/#changelog"} className="hover:text-white transition-colors">Changelog</a></li>
              <li><a href={isHomePage ? "#download" : "/#download"} className="hover:text-white transition-colors">Download v5.0.6</a></li>
            </ul>
          </div>

          <div>
            <h4 className="text-[13px] font-semibold uppercase tracking-[0.12em] text-white/85 mb-4">
              Legal
            </h4>
            <ul className="space-y-2.5 text-[14px] text-white/58">
              <li><Link to="/privacy" className="hover:text-white transition-colors">Privacy Policy</Link></li>
              <li><Link to="/terms" className="hover:text-white transition-colors">Terms of Service</Link></li>
              <li><Link to="/cookies" className="hover:text-white transition-colors">Cookie Policy</Link></li>
              <li><Link to="/delete-account" className="hover:text-white transition-colors">Delete Account</Link></li>
              <li><Link to="/contact" className="hover:text-white transition-colors">Contact</Link></li>
            </ul>
          </div>
        </div>

        <div className="border-t border-white/10 pt-8 flex flex-col sm:flex-row justify-between items-center gap-4">
          <p className="text-[13px] text-white/48">
            © 2026 {strings.app.name}. All rights reserved.
          </p>
          <div className="flex items-center gap-4">
            <a href={strings.social.telegram} target="_blank" rel="noopener noreferrer" aria-label="Telegram" className="text-white/55 hover:text-white transition-colors">
              <Send className="w-4 h-4" />
            </a>
            <a href={strings.social.instagram} target="_blank" rel="noopener noreferrer" aria-label="Instagram" className="text-white/55 hover:text-white transition-colors">
              <Instagram className="w-4 h-4" />
            </a>
            <a href="https://github.com/skhub-tech" target="_blank" rel="noopener noreferrer" aria-label="GitHub" className="text-white/55 hover:text-white transition-colors">
              <Github className="w-4 h-4" />
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
}
