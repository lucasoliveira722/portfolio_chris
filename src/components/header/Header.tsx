import { Instagram, Linkedin, MessageCircle } from "lucide-react";

export default function Header() {
  return (
    // 'sticky top-0' fixa no topo. 'z-50' evita que fique atrás de outros itens.
    // 'justify-between' empurra os filhos para as extremidades.
    <header className="sticky top-0 z-50 flex items-center justify-between gap-8 p-6 backdrop-blur-md shadow-sm w-full">
      <h1 className="text-xl font-bold order-1">Chris Imasato</h1>
      <nav className="flex gap-6 order-2">
        <a
          href="#"
          target="_blank"
          rel="noopener noreferrer"
          className="hover:text-pink-600 transition-colors"
          aria-label="Instagram"
        >
          <Instagram size={24} />
        </a>

        <a
          href="#"
          target="_blank"
          rel="noopener noreferrer"
          className="hover:text-blue-700 transition-colors"
          aria-label="LinkedIn"
        >
          <Linkedin size={24} />
        </a>

        <a
          href="#"
          target="_blank"
          rel="noopener noreferrer"
          className="hover:text-green-500 transition-colors"
          aria-label="WhatsApp"
        >
          <MessageCircle size={24} />
        </a>
      </nav>
    </header>
  );
}
