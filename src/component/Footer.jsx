"use client";
import Link from "next/link";
import { FaGithub, FaTwitter, FaLinkedin, FaInstagram} from "react-icons/fa";
import { Zap } from "lucide-react";

const LINKS = {
  Product: [
    { label: "Features", href: "#" },
    { label: "Communities", href: "#" },
    { label: "Trending", href: "#" },
    { label: "Explore", href: "#" },
  ],
  Company: [
    { label: "About Us", href: "#" },
    { label: "Careers", href: "#" },
    { label: "Blog", href: "#" },
    { label: "Press Kit", href: "#" },
  ],
  Support: [
    { label: "Help Center", href: "#" },
    { label: "Community Guidelines", href: "#" },
    { label: "Report a Bug", href: "#" },
    { label: "Contact Us", href: "#" },
  ],
  Legal: [
    { label: "Privacy Policy", href: "#" },
    { label: "Terms of Service", href: "#" },
    { label: "Cookie Policy", href: "#" },
    { label: "Licenses", href: "#" },
  ],
};

const SOCIALS = [
  { icon: FaTwitter,  href: "#", label: "FaTwitter" },
  { icon: FaLinkedin, href: "#", label: "FaLinkedin" },
  { icon: FaGithub,   href: "#", label: "FaGithub" },
  { icon: FaInstagram,href: "#", label: "FaInstagram" },
];

export default function Footer() {
  return (
    <footer className="bg-white border-t border-gray-200 mt-auto">
      <div className="max-w-6xl mx-auto px-4 py-12">

        {/* Top row: brand + links */}
        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-8 mb-10">

          {/* Brand */}
          <div className="col-span-2 sm:col-span-3 lg:col-span-1">
            <Link href="/" className="flex items-center gap-2 mb-3">
              <div className="w-8 h-8 rounded-xl bg-gradient-to-br from-blue-500 to-indigo-600 flex items-center justify-center">
                <Zap size={16} className="text-white" fill="white" />
              </div>
              <span className="text-xl font-bold text-gray-900 tracking-tight">Nexora</span>
            </Link>
            <p className="text-sm text-gray-500 leading-relaxed mb-5 max-w-xs">
              The professional network built for the next generation of creators, builders, and thinkers.
            </p>
            {/* Socials */}
            <div className="flex items-center gap-2">
              {SOCIALS.map(({ icon: Icon, href, label }) => (
                <a
                  key={label}
                  href={href}
                  aria-label={label}
                  className="w-8 h-8 rounded-lg border border-gray-200 flex items-center justify-center text-gray-400 hover:text-blue-500 hover:border-blue-300 transition-colors"
                >
                  <Icon size={15} />
                </a>
              ))}
            </div>
          </div>

          {/* Link columns */}
          {Object.entries(LINKS).map(([group, items]) => (
            <div key={group}>
              <h3 className="text-xs font-semibold text-gray-900 uppercase tracking-wider mb-3">
                {group}
              </h3>
              <ul className="space-y-2">
                {items.map(({ label, href }) => (
                  <li key={label}>
                    <Link
                      href={href}
                      className="text-sm text-gray-500 hover:text-blue-500 transition-colors"
                    >
                      {label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        {/* Divider */}
        <div className="border-t border-gray-100 pt-6 flex flex-col sm:flex-row items-center justify-between gap-3">
          <p className="text-xs text-gray-400">
            © {new Date().getFullYear()} Nexora, Inc. All rights reserved.
          </p>
          <div className="flex items-center gap-1 text-xs text-gray-400">
            Made with
            <span className="text-red-400 mx-0.5">♥</span>
            for the community
          </div>
        </div>

      </div>
    </footer>
  );
}