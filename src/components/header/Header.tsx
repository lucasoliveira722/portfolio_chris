import { Instagram, Linkedin, MessageCircle } from "lucide-react";

export default function Header() {
  return (
    <header className="sticky top-0 z-50 flex items-center justify-between gap-8 p-6 bg-[#0f0f0f] border-b border-[#a78bfa] w-full">
      <h1 className="text-xl font-bold text-white">Chris Imasato</h1>
      <nav className="flex gap-6">
        <a
          href="#"
          target="_blank"
          rel="noopener noreferrer"
          className="text-[#a78bfa] hover:text-white transition-colors"
          aria-label="Instagram"
        >
          <Instagram size={24} />
        </a>
        <a
          href="#"
          target="_blank"
          rel="noopener noreferrer"
          className="text-[#a78bfa] hover:text-white transition-colors"
          aria-label="LinkedIn"
        >
          <Linkedin size={24} />
        </a>
        <a
          href="#"
          target="_blank"
          rel="noopener noreferrer"
          className="text-[#a78bfa] hover:text-white transition-colors"
          aria-label="WhatsApp"
        >
          <MessageCircle size={24} />
        </a>
      </nav>
    </header>
  );
}
