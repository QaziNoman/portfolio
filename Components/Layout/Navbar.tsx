export default function Navbar() {
  return (
    <nav className="fixed top-0 left-0 z-50 w-full border-b border-slate-800 bg-slate-950/80 backdrop-blur-md">
      <div className="mx-auto flex max-w-7xl items-center justify-between px-6 py-4">
        <h1 className="text-xl font-bold text-blue-500">
          Qazi Noman
        </h1>

        <ul className="flex items-center gap-8 text-sm font-medium text-slate-300">
          <li>
            <a href="#about" className="hover:text-blue-500 transition-colors">
              About
            </a>
          </li>

          <li>
            <a href="#projects" className="hover:text-blue-500 transition-colors">
              Projects
            </a>
          </li>

          <li>
            <a href="#skills" className="hover:text-blue-500 transition-colors">
              Skills
            </a>
          </li>

          <li>
            <a href="#contact" className="hover:text-blue-500 transition-colors">
              Contact
            </a>
          </li>
        </ul>
      </div>
    </nav>
  );
}