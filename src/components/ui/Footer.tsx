// components/ui/Footer.tsx
import Image from 'next/image';

export default function Footer() {
  return (
    <footer className="bg-gray-900 text-gray-300">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
          {/* Brand */}
          <div className="col-span-1 md:col-span-2">
            <div className="flex items-center mb-4">
              <Image 
                src="/logo_daanveda.svg" 
                alt="DaanVeda" 
                width={130} 
                height={37}
                className="h-8 w-auto"
              />
            </div>
            <p className="text-gray-400 max-w-md">
              A unified platform for driving your fundraising efforts. 
              Expert guidance on prospecting, outreach, and analysis for nonprofits and social impact organizations.
            </p>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="text-white font-semibold mb-4">Quick Links</h3>
            <ul className="space-y-2">
              <li><a href="/blog" className="hover:text-blue-400 transition-colors">Blog</a></li>
              <li><a href="/about" className="hover:text-blue-400 transition-colors">About Us</a></li>
              <li><a href="/contact" className="hover:text-blue-400 transition-colors">Contact</a></li>
              <li><a href="/admin" className="hover:text-blue-400 transition-colors">Admin</a></li>
            </ul>
          </div>

          {/* Topics */}
          <div>
            <h3 className="text-white font-semibold mb-4">Topics</h3>
            <ul className="space-y-2">
              <li><a href="/blog?category=fundraising" className="hover:text-blue-400 transition-colors">Fundraising</a></li>
              <li><a href="/blog?category=csr" className="hover:text-blue-400 transition-colors">CSR</a></li>
              <li><a href="/blog?category=grant-writing" className="hover:text-blue-400 transition-colors">Grant Writing</a></li>
              <li><a href="/blog?category=technology" className="hover:text-blue-400 transition-colors">Technology</a></li>
            </ul>
          </div>
        </div>

        <div className="border-t border-gray-800 mt-8 pt-8 text-center">
          <p className="text-gray-400">
            © {new Date().getFullYear()} DaanVeda. All rights reserved.
          </p>
        </div>
      </div>
    </footer>
  );
}