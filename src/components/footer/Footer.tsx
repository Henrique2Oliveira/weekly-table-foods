import React from "react";
// import { Facebook, Instagram, Twitter, Mail } from "lucide-react"; // Import Lucide icons
import Link from "next/link";

const Footer = () => {
  return (
    <footer className="bg-gray-100 dark:bg-gray-900 text-gray-700 dark:text-gray-300 py-10 px-6">
      <div className="max-w-6xl mx-auto flex flex-col md:flex-row justify-between items-center gap-6">
        {/* Left Section - Navigation */}
        <nav className="flex flex-col md:flex-row items-center gap-4 text-sm">
          <Link href="/" className="hover:text-sakura-600 transition">Home</Link>
          <Link href="/about" className="hover:text-sakura-600 transition">About</Link>
          <Link href="/menu" className="hover:text-sakura-600 transition">Menu</Link>
          <Link href="/contact" className="hover:text-sakura-600 transition">Contact</Link>
          <Link href="/faq" className="hover:text-sakura-600 transition">FAQ</Link>
        </nav>

        {/* Middle Section - Social Media */}
        {/* <div className="flex items-center gap-4">
          <a href="https://facebook.com" target="_blank" rel="noopener noreferrer" className="hover:text-sakura-600 transition">
            <Facebook size={20} />
          </a>
          <a href="https://instagram.com" target="_blank" rel="noopener noreferrer" className="hover:text-sakura-600 transition">
            <Instagram size={20} />
          </a>
          <a href="https://twitter.com" target="_blank" rel="noopener noreferrer" className="hover:text-sakura-600 transition">
            <Twitter size={20} />
          </a>
          <a href="mailto:support@weeklytable.com" className="hover:text-sakura-600 transition">
            <Mail size={20} />
          </a>
        </div> */}

        {/* Right Section - Copyright */}
        <div className="text-center text-sm">
          <p>Designed with simplicity and <span className="text-sakura-600">love</span> in mind.</p>
          <p className="mt-2">Weekly Table Foods © {new Date().getFullYear()}</p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
