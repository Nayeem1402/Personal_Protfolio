"use client"; // required in app directory for client components
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { faGithub, faLinkedin, faFacebook } from '@fortawesome/free-brands-svg-icons';

export default function Footer() {
  return (
    <footer className="footer footer-center bg-[#212428] text-white rounded p-10 flex
    flex-col">

      {/* Navigation Links */}
      <nav className="grid grid-flow-col gap-4">
        <a className="hf" href="/">Home</a>
        <a className="hf" href="/about">About</a>
        <a className="hf" href="/projects">Projects</a>
        <a className="hf" href="/contact">Contact</a>
      </nav>

      {/* Social Links */}
      <div className="grid grid-flow-col gap-6 mt-4">
        <a href="https://github.com/Nayeem1402" target="_blank" rel="noopener noreferrer" className="text-white text-2xl hover:text-[#D61929] transition-colors">
          <FontAwesomeIcon icon={faGithub} />
        </a>
        <a href="https://www.linkedin.com/in/md-nayeem-62734934a/" target="_blank" rel="noopener noreferrer" className="text-white text-2xl hover:text-[#D61929] transition-colors">
          <FontAwesomeIcon icon={faLinkedin} />
        </a>
        <a href="https://www.facebook.com/M.N.01906" target="_blank" rel="noopener noreferrer" className="text-white text-2xl hover:text-[#D61929] transition-colors">
          <FontAwesomeIcon icon={faFacebook} />
        </a>
      </div>

      {/* Copyright */}
      <aside className='text-gray-400 mt-4'>
        <p>Copyright © {new Date().getFullYear()} - All rights reserved by MD Nayeem</p>
      </aside>
    </footer>
  );
}
