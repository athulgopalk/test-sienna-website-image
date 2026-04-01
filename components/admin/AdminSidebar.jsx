'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { FaHome, FaImages, FaBlog, FaTags, FaSignOutAlt, FaChevronRight, FaEnvelope } from 'react-icons/fa';
import { useAuth } from '@/lib/admin-auth';

const menuItems = [
  { href: '/admin/dashboard', label: 'Dashboard', icon: FaHome },
  { href: '/admin/leads', label: 'Leads', icon: FaEnvelope },
  { href: '/admin/gallery', label: 'Gallery', icon: FaImages },
  { href: '/admin/blogs', label: 'Blogs', icon: FaBlog },
  { href: '/admin/categories', label: 'Categories', icon: FaTags },
];

export default function AdminSidebar() {
  const pathname = usePathname();
  const { admin, logout } = useAuth();

  return (
    <aside className="w-64 min-h-screen bg-[#1A1A2E] border-r border-white/10 flex flex-col">
      {/* Logo */}
      <div className="p-6 border-b border-white/10">
        <Link href="/admin/dashboard" className="flex items-center">
          <img 
            src="/logo-sienna.png"
            alt="Sienna Leily"
            className="h-12 w-auto brightness-0 invert"
          />
        </Link>
        <p className="text-[10px] text-white/50 uppercase tracking-wider mt-2">Admin Panel</p>
      </div>

      {/* Navigation */}
      <nav className="flex-1 p-4">
        <ul className="space-y-1">
          {menuItems.map(({ href, label, icon: Icon }) => {
            const isActive = pathname === href || pathname.startsWith(href + '/');
            return (
              <li key={href}>
                <Link
                  href={href}
                  className={`flex items-center gap-3 px-4 py-3 rounded-xl transition-all duration-200 group ${
                    isActive
                      ? 'bg-[#85456B]/20 text-[#85456B]'
                      : 'text-white/60 hover:bg-white/5 hover:text-white'
                  }`}
                >
                  <Icon className={`w-5 h-5 ${isActive ? 'text-[#85456B]' : ''}`} />
                  <span className="flex-1 font-medium">{label}</span>
                  {isActive && <FaChevronRight className="w-3 h-3" />}
                </Link>
              </li>
            );
          })}
        </ul>
      </nav>

      {/* User & Logout */}
      <div className="p-4 border-t border-white/10">
        <div className="px-4 py-3 mb-2">
          <p className="text-xs text-white/40 uppercase tracking-wider">Logged in as</p>
          <p className="text-sm text-white truncate">{admin?.email}</p>
        </div>
        <button
          onClick={logout}
          className="flex items-center gap-3 w-full px-4 py-3 rounded-xl text-red-400 hover:bg-red-500/10 transition-colors"
        >
          <FaSignOutAlt className="w-5 h-5" />
          <span className="font-medium">Logout</span>
        </button>
        <Link
          href="/"
          className="flex items-center gap-3 w-full px-4 py-2 mt-2 rounded-xl text-white/40 hover:text-white/60 transition-colors text-sm"
        >
          ← Back to Website
        </Link>
      </div>
    </aside>
  );
}
