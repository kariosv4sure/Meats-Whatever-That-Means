import React, { useState, useRef, useEffect } from 'react';
import {
  User, LogOut, ChevronDown, Settings, Package, MapPin,
  Phone, Mail, Save, Loader2, X, Check
} from 'lucide-react';
import { useAuth, Profile } from '@/contexts/AuthContext';

interface UserProfileDropdownProps {
  scrolled: boolean;
}

const UserProfileDropdown: React.FC<UserProfileDropdownProps> = ({ scrolled }) => {
  const { user, profile, signOut, updateProfile } = useAuth();
  const [open, setOpen] = useState(false);
  const [showEditProfile, setShowEditProfile] = useState(false);
  const [saving, setSaving] = useState(false);
  const [saveSuccess, setSaveSuccess] = useState(false);
  const [editForm, setEditForm] = useState({
    full_name: '',
    phone: '',
    delivery_address: '',
  });
  const dropdownRef = useRef<HTMLDivElement>(null);

  // Close on outside click
  useEffect(() => {
    const handler = (e: MouseEvent) => {
      if (dropdownRef.current && !dropdownRef.current.contains(e.target as Node)) {
        setOpen(false);
      }
    };
    document.addEventListener('mousedown', handler);
    return () => document.removeEventListener('mousedown', handler);
  }, []);

  // Populate edit form when profile loads
  useEffect(() => {
    if (profile) {
      setEditForm({
        full_name: profile.full_name || '',
        phone: profile.phone || '',
        delivery_address: profile.delivery_address || '',
      });
    }
  }, [profile]);

  if (!user) return null;

  const initials = profile?.full_name
    ? profile.full_name.split(' ').map(n => n[0]).join('').toUpperCase().slice(0, 2)
    : user.email?.[0]?.toUpperCase() || 'U';

  const displayName = profile?.full_name || user.email?.split('@')[0] || 'User';

  const handleSaveProfile = async () => {
    setSaving(true);
    const { error } = await updateProfile(editForm as Partial<Profile>);
    setSaving(false);
    if (!error) {
      setSaveSuccess(true);
      setTimeout(() => {
        setSaveSuccess(false);
        setShowEditProfile(false);
      }, 1200);
    }
  };

  const handleSignOut = async () => {
    setOpen(false);
    await signOut();
  };

  // Sample order history
  const orderHistory = [
    { id: 'ORD-2026-001', date: 'Feb 12, 2026', total: '₦45,998', status: 'Delivered' },
    { id: 'ORD-2026-002', date: 'Feb 10, 2026', total: '₦23,499', status: 'Processing' },
  ];

  return (
    <div className="relative" ref={dropdownRef}>
      {/* Trigger Button */}
      <button
        onClick={() => setOpen(!open)}
        className={`flex items-center gap-2 px-2 sm:px-3 py-1.5 rounded-xl transition-all duration-300 hover:scale-105 ${
          scrolled
            ? 'hover:bg-orange-50 dark:hover:bg-zinc-800'
            : 'hover:bg-white/10'
        }`}
      >
        <div className="w-8 h-8 rounded-full bg-gradient-to-br from-amber-600 to-orange-500 flex items-center justify-center text-white text-xs font-bold shadow-md">
          {initials}
        </div>
        <span className={`hidden sm:block text-sm font-medium max-w-[100px] truncate transition-colors duration-300 ${
          scrolled ? 'text-gray-700 dark:text-gray-300' : 'text-white'
        }`}>
          {displayName}
        </span>
        <ChevronDown className={`w-4 h-4 transition-all duration-300 ${open ? 'rotate-180' : ''} ${
          scrolled ? 'text-gray-500 dark:text-gray-400' : 'text-white/70'
        }`} />
      </button>

      {/* Dropdown */}
      {open && (
        <>
          <div className="fixed inset-0 z-[69]" onClick={() => setOpen(false)} />
          <div className="absolute right-0 top-full mt-2 w-80 sm:w-96 bg-white dark:bg-zinc-900 border border-gray-200 dark:border-zinc-700 rounded-2xl shadow-2xl z-[70] overflow-hidden animate-dropdown-in">
            {/* Profile Header */}
            <div className="p-5 bg-gradient-to-br from-amber-800 to-orange-600 text-white">
              <div className="flex items-center gap-3">
                <div className="w-12 h-12 rounded-full bg-white/20 backdrop-blur-sm flex items-center justify-center text-lg font-bold border-2 border-white/30">
                  {initials}
                </div>
                <div className="flex-1 min-w-0">
                  <h3 className="font-bold text-base truncate">{displayName}</h3>
                  <p className="text-orange-200 text-xs truncate">{user.email}</p>
                </div>
              </div>
              {profile?.phone && (
                <div className="flex items-center gap-2 mt-3 text-orange-200 text-xs">
                  <Phone className="w-3.5 h-3.5" />
                  <span>{profile.phone}</span>
                </div>
              )}
              {profile?.delivery_address && (
                <div className="flex items-center gap-2 mt-1 text-orange-200 text-xs">
                  <MapPin className="w-3.5 h-3.5 flex-shrink-0" />
                  <span className="truncate">{profile.delivery_address}</span>
                </div>
              )}
            </div>

            {/* Edit Profile Panel */}
            {showEditProfile ? (
              <div className="p-4 border-b border-gray-100 dark:border-zinc-800">
                <div className="flex items-center justify-between mb-3">
                  <h4 className="font-semibold text-sm text-gray-900 dark:text-white">Edit Profile</h4>
                  <button onClick={() => setShowEditProfile(false)} className="p-1 rounded-lg hover:bg-gray-100 dark:hover:bg-zinc-800">
                    <X className="w-4 h-4 text-gray-400" />
                  </button>
                </div>
                <div className="space-y-3">
                  <div>
                    <label className="text-xs font-medium text-gray-500 dark:text-gray-400 mb-1 block">Full Name</label>
                    <div className="relative">
                      <User className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400" />
                      <input
                        type="text"
                        value={editForm.full_name}
                        onChange={e => setEditForm({ ...editForm, full_name: e.target.value })}
                        className="w-full pl-9 pr-3 py-2 rounded-lg border border-gray-200 dark:border-zinc-700 bg-gray-50 dark:bg-zinc-800 text-sm text-gray-900 dark:text-white focus:ring-2 focus:ring-orange-500 outline-none"
                        placeholder="Your full name"
                      />
                    </div>
                  </div>
                  <div>
                    <label className="text-xs font-medium text-gray-500 dark:text-gray-400 mb-1 block">Phone Number</label>
                    <div className="relative">
                      <Phone className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400" />
                      <input
                        type="tel"
                        value={editForm.phone}
                        onChange={e => setEditForm({ ...editForm, phone: e.target.value })}
                        className="w-full pl-9 pr-3 py-2 rounded-lg border border-gray-200 dark:border-zinc-700 bg-gray-50 dark:bg-zinc-800 text-sm text-gray-900 dark:text-white focus:ring-2 focus:ring-orange-500 outline-none"
                        placeholder="+234 XXX XXX XXXX"
                      />
                    </div>
                  </div>
                  <div>
                    <label className="text-xs font-medium text-gray-500 dark:text-gray-400 mb-1 block">Delivery Address</label>
                    <div className="relative">
                      <MapPin className="absolute left-3 top-3 w-4 h-4 text-gray-400" />
                      <textarea
                        value={editForm.delivery_address}
                        onChange={e => setEditForm({ ...editForm, delivery_address: e.target.value })}
                        rows={2}
                        className="w-full pl-9 pr-3 py-2 rounded-lg border border-gray-200 dark:border-zinc-700 bg-gray-50 dark:bg-zinc-800 text-sm text-gray-900 dark:text-white focus:ring-2 focus:ring-orange-500 outline-none resize-none"
                        placeholder="Your delivery address"
                      />
                    </div>
                  </div>
                  <button
                    onClick={handleSaveProfile}
                    disabled={saving || saveSuccess}
                    className={`w-full py-2.5 rounded-lg font-semibold text-sm flex items-center justify-center gap-2 transition-all duration-300 ${
                      saveSuccess
                        ? 'bg-green-500 text-white'
                        : 'bg-gradient-to-r from-amber-700 to-orange-500 hover:from-amber-800 hover:to-orange-600 text-white'
                    }`}
                  >
                    {saving ? (
                      <><Loader2 className="w-4 h-4 animate-spin" /> Saving...</>
                    ) : saveSuccess ? (
                      <><Check className="w-4 h-4" /> Saved!</>
                    ) : (
                      <><Save className="w-4 h-4" /> Save Changes</>
                    )}
                  </button>
                </div>
              </div>
            ) : (
              <>
                {/* Menu Items */}
                <div className="p-2">
                  <button
                    onClick={() => setShowEditProfile(true)}
                    className="w-full flex items-center gap-3 px-3 py-2.5 rounded-xl text-gray-700 dark:text-gray-300 hover:bg-orange-50 dark:hover:bg-zinc-800 hover:text-orange-600 dark:hover:text-orange-400 transition-colors text-sm font-medium"
                  >
                    <Settings className="w-4 h-4" />
                    Edit Profile
                  </button>
                </div>

                {/* Order History */}
                <div className="px-4 pb-2">
                  <h4 className="text-xs font-semibold text-gray-400 dark:text-gray-500 uppercase tracking-wider mb-2 flex items-center gap-2">
                    <Package className="w-3.5 h-3.5" />
                    Recent Orders
                  </h4>
                  <div className="space-y-2">
                    {orderHistory.map(order => (
                      <div key={order.id} className="flex items-center justify-between p-2.5 rounded-lg bg-gray-50 dark:bg-zinc-800/50 text-sm">
                        <div>
                          <p className="font-medium text-gray-900 dark:text-white text-xs">{order.id}</p>
                          <p className="text-gray-400 dark:text-gray-500 text-xs">{order.date}</p>
                        </div>
                        <div className="text-right">
                          <p className="font-bold text-orange-500 text-xs">{order.total}</p>
                          <span className={`text-xs px-2 py-0.5 rounded-full ${
                            order.status === 'Delivered'
                              ? 'bg-green-100 dark:bg-green-900/30 text-green-600 dark:text-green-400'
                              : 'bg-amber-100 dark:bg-amber-900/30 text-amber-600 dark:text-amber-400'
                          }`}>
                            {order.status}
                          </span>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>

                {/* Account info */}
                <div className="px-4 pb-2">
                  <div className="flex items-center gap-2 p-2.5 rounded-lg bg-gray-50 dark:bg-zinc-800/50 text-xs text-gray-500 dark:text-gray-400">
                    <Mail className="w-3.5 h-3.5" />
                    <span className="truncate">{user.email}</span>
                  </div>
                </div>
              </>
            )}

            {/* Sign Out */}
            <div className="p-2 border-t border-gray-100 dark:border-zinc-800">
              <button
                onClick={handleSignOut}
                className="w-full flex items-center gap-3 px-3 py-2.5 rounded-xl text-red-500 hover:bg-red-50 dark:hover:bg-red-900/20 transition-colors text-sm font-medium"
              >
                <LogOut className="w-4 h-4" />
                Sign Out
              </button>
            </div>
          </div>
        </>
      )}

      <style>{`
        @keyframes dropdown-in {
          from { opacity: 0; transform: translateY(-8px) scale(0.96); }
          to { opacity: 1; transform: translateY(0) scale(1); }
        }
        .animate-dropdown-in { animation: dropdown-in 0.25s cubic-bezier(0.16, 1, 0.3, 1); }
      `}</style>
    </div>
  );
};

export default UserProfileDropdown;
