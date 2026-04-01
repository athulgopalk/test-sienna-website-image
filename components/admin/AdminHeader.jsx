'use client';

import { useAuth } from '@/lib/admin-auth';
import { FaBell, FaUser } from 'react-icons/fa';

export default function AdminHeader({ title }) {
  const { admin } = useAuth();

  return (
    <header className="h-16 bg-[#0F0F1A] border-b border-white/10 flex items-center justify-between px-6">
      <h1 className="text-xl font-display text-white">{title}</h1>
      
      <div className="flex items-center gap-4">
        <button className="w-10 h-10 rounded-xl bg-white/5 flex items-center justify-center text-white/60 hover:text-white hover:bg-white/10 transition-colors">
          <FaBell className="w-4 h-4" />
        </button>
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-[#85456B] to-[#6E3858] flex items-center justify-center">
            <FaUser className="w-4 h-4 text-white" />
          </div>
          <div className="hidden sm:block">
            <p className="text-sm text-white font-medium">{admin?.name || 'Admin'}</p>
            <p className="text-xs text-white/50">{admin?.email}</p>
          </div>
        </div>
      </div>
    </header>
  );
}
