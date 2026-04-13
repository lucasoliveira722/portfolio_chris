export default function Footer() {
  return (
    <footer className="fixed bottom-0 w-full bg-[#0f0f0f] border-t border-[#a78bfa] flex items-center justify-between px-8 py-4">
      <span className="text-[#aaa] text-xs">© 2026 Chris Imasato · Marketing & SEO</span>
      <a
        href="#"
        target="_blank"
        rel="noopener noreferrer"
        className="text-[#a78bfa] text-xs hover:text-white transition-colors"
      >
        Developed by Lucas Oliveira
      </a>
    </footer>
  );
}
