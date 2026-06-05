import { motion } from "framer-motion";
import { navLinks } from "../data/content";

export default function Navbar() {
  return (
    <motion.header
      className="navbar"
      initial={{ opacity: 0, y: -30 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
    >
      <div className="container navbar-inner">
        <div className="brand">Elementum</div>

        <nav className="nav-links">
          {navLinks.map((link) => (
            <a key={link} href={`#${link.toLowerCase()}`}>
              {link}
            </a>
          ))}
        </nav>

        <button className="menu-btn" aria-label="Open menu">
          <span />
          <span />
          <span />
        </button>
      </div>
    </motion.header>
  );
}