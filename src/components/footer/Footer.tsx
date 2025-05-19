import React from "react";
import Link from "next/link";

const Footer = () => {
  return (
    <footer className=" text-gray-700  dark:text-gray-300 py-10 px-6 transition-colors duration-300">
      <div className="max-w-6xl mx-auto flex flex-col md:flex-row justify-between items-center gap-8">
        {/* Left Section - Navigation */}
        <nav className="flex flex-col md:flex-row items-center gap-4 text-sm">
          <Link href="/" className="hover:text-sakura-600 dark:hover:text-sakura-400 transition">Home</Link>
          <Link href="/privacy-policy" className="hover:text-sakura-600 dark:hover:text-sakura-400 transition">Privacy Policy</Link>
          <Link href="/terms-of-service" className="hover:text-sakura-600 dark:hover:text-sakura-400 transition">Terms of Service</Link>
        </nav>

        {/* Right Section - Copyright */}
        <div className="text-center text-sm">
          <p>Made with ❤️ and ☕️</p>
          <p className="mt-2">
            Copyright &copy; {new Date().getFullYear()} Weekly Table Foods. All rights reserved.
          </p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
