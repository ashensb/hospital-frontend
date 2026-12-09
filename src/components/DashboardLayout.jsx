import { useState, useEffect, useRef } from 'react';
import { Link, useNavigate, useLocation } from 'react-router-dom';
import {
  HeartPulse, LayoutDashboard, Calendar, FileText, Activity, LogOut, User,
  Bell, Search, Menu, X, Settings, ChevronsLeft,Building2 , ChevronsRight, ChevronDown, Phone
} from 'lucide-react';

// Fonts + two helper classes (self-contained so no other file needs to change)
const FONT_CSS = `
@import url('https://fonts.googleapis.com/css2?family=Bricolage+Grotesque:opsz,wght@12..96,500;12..96,700&family=Figtree:wght@400;500;600;700&display=swap');
.font-display{font-family:'Bricolage Grotesque','Figtree',ui-sans-serif,system-ui,sans-serif;letter-spacing:-0.02em}
.font-body{font-family:'Figtree',ui-sans-serif,system-ui,sans-serif}
`;

const readUser = () => {
  try {
    return JSON.parse(localStorage.getItem('user')) || { first_name: 'User', last_name: '' };
  } catch {
    return { first_name: 'User', last_name: '' };
  }
};

// Menu items for each user role
const menuItems = {
  patient: [
    { name: 'Dashboard', icon: LayoutDashboard, path: '/patient-dashboard' },
    { name: 'Appointments', icon: Calendar, path: '/patient-dashboard/appointments' },
    { name: 'Medical Records', icon: FileText, path: '/patient-dashboard/records' },
    { name: 'Test Results', icon: Activity, path: '/patient-dashboard/results' },
  ],
  doctor: [
    { name: 'Dashboard', icon: LayoutDashboard, path: '/doctor-dashboard' },
    { name: 'Clinic List', icon: Calendar, path: '/doctor-dashboard/clinic' },
    { name: 'Patient Charts', icon: FileText, path: '/doctor-dashboard/charts' },
    { name: 'Orders', icon: Activity, path: '/doctor-dashboard/orders' },
  ],
  admin: [
    { name: 'Dashboard', icon: LayoutDashboard, path: '/admin-dashboard' },
    { name: 'Staff Management', icon: User, path: '/admin-dashboard/staff' },
    { name: 'Departments', icon: Building2, path: '/admin-dashboard/departments' },
    { name: 'Settings', icon: Settings, path: '/admin-dashboard/settings' },
  ],
  nurse: [
    { name: 'Ward Board', icon: LayoutDashboard, path: '/nurse-dashboard' },
    { name: 'Vitals', icon: Activity, path: '/nurse-dashboard/vitals' },
    { name: 'Medication', icon: FileText, path: '/nurse-dashboard/medication' },
  ],
};

// Sample notifications – replace with API data later
const sampleNotifications = [
  { id: 1, title: 'Blood test results are ready', time: '09:15 AM', unread: true },
  { id: 2, title: 'Appointment with Dr. Sarah Smith tomorrow', time: 'Yesterday', unread: true },
  { id: 3, title: 'Amoxicillin prescription issued', time: 'Yesterday', unread: false },
];

export default function DashboardLayout({ children, userRole = 'patient' }) {
  const navigate = useNavigate();
  const location = useLocation();

  const [isCollapsed, setIsCollapsed] = useState(false); // desktop only
  const [isMobileOpen, setIsMobileOpen] = useState(false); // mobile drawer
  const [notifOpen, setNotifOpen] = useState(false);
  const [profileOpen, setProfileOpen] = useState(false);

  const notifRef = useRef(null);
  const profileRef = useRef(null);

  const user = readUser();
  const initials = `${user.first_name?.[0] || 'U'}${user.last_name?.[0] || ''}`.toUpperCase();
  const currentMenu = menuItems[userRole] || menuItems.patient;
  const unreadCount = sampleNotifications.filter((n) => n.unread).length;

  const handleLogout = () => {
    localStorage.removeItem('token');
    localStorage.removeItem('user');
    navigate('/');
  };

  // Close drawer + dropdowns when the route changes
  useEffect(() => {
    setIsMobileOpen(false);
    setNotifOpen(false);
    setProfileOpen(false);
  }, [location.pathname]);

  // Close dropdowns on outside click / Escape
  useEffect(() => {
    const onClick = (e) => {
      if (notifRef.current && !notifRef.current.contains(e.target)) setNotifOpen(false);
      if (profileRef.current && !profileRef.current.contains(e.target)) setProfileOpen(false);
    };
    const onKey = (e) => {
      if (e.key === 'Escape') {
        setNotifOpen(false);
        setProfileOpen(false);
        setIsMobileOpen(false);
      }
    };
    document.addEventListener('mousedown', onClick);
    document.addEventListener('keydown', onKey);
    return () => {
      document.removeEventListener('mousedown', onClick);
      document.removeEventListener('keydown', onKey);
    };
  }, []);

  // Hide text labels only on desktop when collapsed (drawer on mobile is always full width)
  const label = isCollapsed ? 'lg:hidden' : '';

  return (
    <div className="font-body flex h-screen overflow-hidden bg-[#F4F6F3] text-[#14211C]">
      <style>{FONT_CSS}</style>

      {/* Mobile overlay */}
      {isMobileOpen && (
        <div
          className="fixed inset-0 z-30 bg-[#0a1f18]/50 backdrop-blur-[2px] lg:hidden"
          onClick={() => setIsMobileOpen(false)}
          aria-hidden="true"
        />
      )}

      {/* Sidebar */}
      <aside
        className={`fixed inset-y-0 left-0 z-40 flex w-72 flex-col bg-[#0F4C3A] text-white transition-[transform,width] duration-300 lg:static lg:translate-x-0 ${
          isCollapsed ? 'lg:w-[84px]' : 'lg:w-72'
        } ${isMobileOpen ? 'translate-x-0' : '-translate-x-full'}`}
        aria-label="Main navigation"
      >
        {/* Brand */}
        <div className="flex h-20 items-center justify-between border-b border-white/10 px-5">
          <Link to="/" className={`flex items-center gap-3 ${isCollapsed ? 'lg:mx-auto' : ''}`}>
            <span className="flex h-10 w-10 flex-shrink-0 items-center justify-center rounded-xl bg-white text-[#0F4C3A]">
              <HeartPulse size={22} />
            </span>
            <span className={label}>
              <span className="font-display block text-lg font-bold leading-none">St. Mary&rsquo;s</span>
              <span className="mt-1 block text-xs text-white/60">Hospital portal</span>
            </span>
          </Link>
          <button
            onClick={() => setIsMobileOpen(false)}
            className="rounded-lg p-2 text-white/70 hover:bg-white/10 hover:text-white lg:hidden"
            aria-label="Close menu"
          >
            <X size={20} />
          </button>
        </div>

        {/* Nav */}
        <nav className="flex-1 space-y-1 overflow-y-auto px-3 py-5">
          {currentMenu.map((item) => {
            const isActive = location.pathname === item.path;
            return (
              <Link
                key={item.name}
                to={item.path}
                title={isCollapsed ? item.name : undefined}
                aria-current={isActive ? 'page' : undefined}
                className={`group relative flex items-center gap-3 rounded-xl px-3.5 py-3 text-[15px] font-medium outline-none transition-colors focus-visible:ring-2 focus-visible:ring-white/70 ${
                  isActive ? 'bg-white/12 text-white' : 'text-white/70 hover:bg-white/8 hover:text-white'
                } ${isCollapsed ? 'lg:justify-center lg:px-0' : ''}`}
              >
                {isActive && (
                  <span className="absolute left-0 top-1/2 h-6 w-1 -translate-y-1/2 rounded-r-full bg-[#8FE3C0]" />
                )}
                <item.icon size={21} className={`flex-shrink-0 ${isActive ? 'text-[#8FE3C0]' : ''}`} />
                <span className={label}>{item.name}</span>
              </Link>
            );
          })}
        </nav>

        {/* Footer */}
        <div className="space-y-3 border-t border-white/10 p-4">
          {userRole === 'patient' && (
            <div className={`rounded-xl bg-white/8 p-4 ${label}`}>
              <p className="text-sm font-semibold">Need urgent help?</p>
              <p className="mt-1 text-xs leading-relaxed text-white/65">
                Call the ambulance service any time of day.
              </p>
              <a
                href="tel:1990"
                className="mt-3 inline-flex items-center gap-2 rounded-lg bg-white px-3 py-1.5 text-sm font-semibold text-[#0F4C3A] hover:bg-[#E3F4EC]"
              >
                <Phone size={14} /> Call 1990
              </a>
            </div>
          )}
          <button
            onClick={() => setIsCollapsed((v) => !v)}
            className={`hidden w-full items-center gap-3 rounded-xl px-3.5 py-2.5 text-sm text-white/70 transition-colors hover:bg-white/8 hover:text-white lg:flex ${
              isCollapsed ? 'justify-center px-0' : ''
            }`}
            aria-label={isCollapsed ? 'Expand sidebar' : 'Collapse sidebar'}
          >
            {isCollapsed ? <ChevronsRight size={20} /> : <ChevronsLeft size={20} />}
            <span className={label}>Collapse</span>
          </button>
        </div>
      </aside>

      {/* Main */}
      <div className="flex min-w-0 flex-1 flex-col">
        {/* Top bar */}
        <header className="z-20 flex h-20 flex-shrink-0 items-center justify-between gap-4 border-b border-[#E3E8E4] bg-white/85 px-4 backdrop-blur md:px-8">
          <div className="flex min-w-0 items-center gap-3">
            <button
              onClick={() => setIsMobileOpen(true)}
              className="rounded-lg p-2 text-[#5B6B63] hover:bg-[#EEF2EF] hover:text-[#0F4C3A] lg:hidden"
              aria-label="Open menu"
            >
              <Menu size={24} />
            </button>
            <div className="relative hidden md:block">
              <Search className="pointer-events-none absolute left-3.5 top-1/2 -translate-y-1/2 text-[#8A9890]" size={18} />
              <input
                type="text"
                placeholder="Search patients, records…"
                className="w-72 rounded-full border border-transparent bg-[#EEF2EF] py-2.5 pl-10 pr-4 text-sm outline-none transition focus:border-[#0F4C3A] focus:bg-white focus:ring-4 focus:ring-[#0F4C3A]/10 lg:w-96"
              />
            </div>
          </div>

          <div className="flex items-center gap-2 md:gap-3">
            <button
              className="rounded-full p-2.5 text-[#5B6B63] hover:bg-[#EEF2EF] md:hidden"
              aria-label="Search"
            >
              <Search size={20} />
            </button>

            {/* Notifications */}
            <div className="relative" ref={notifRef}>
              <button
                onClick={() => {
                  setNotifOpen((v) => !v);
                  setProfileOpen(false);
                }}
                className="relative rounded-full p-2.5 text-[#5B6B63] transition-colors hover:bg-[#EEF2EF] hover:text-[#0F4C3A]"
                aria-label={`Notifications, ${unreadCount} unread`}
                aria-expanded={notifOpen}
              >
                <Bell size={21} />
                {unreadCount > 0 && (
                  <span className="absolute right-1.5 top-1.5 flex h-4 min-w-4 items-center justify-center rounded-full bg-[#D64545] px-1 text-[10px] font-bold text-white ring-2 ring-white">
                    {unreadCount}
                  </span>
                )}
              </button>

              {notifOpen && (
                <div className="absolute right-0 mt-3 w-[min(22rem,calc(100vw-2rem))] overflow-hidden rounded-2xl border border-[#E3E8E4] bg-white shadow-xl shadow-[#0F4C3A]/10">
                  <div className="flex items-center justify-between border-b border-[#EEF2EF] px-5 py-4">
                    <h2 className="font-display text-base font-bold">Notifications</h2>
                    <span className="text-xs text-[#6B7A72]">{unreadCount} unread</span>
                  </div>
                  <ul className="max-h-80 divide-y divide-[#EEF2EF] overflow-y-auto">
                    {sampleNotifications.map((n) => (
                      <li key={n.id} className="flex gap-3 px-5 py-3.5 hover:bg-[#F7F9F7]">
                        <span
                          className={`mt-1.5 h-2 w-2 flex-shrink-0 rounded-full ${n.unread ? 'bg-[#0F4C3A]' : 'bg-transparent'}`}
                        />
                        <div className="min-w-0">
                          <p className={`text-sm ${n.unread ? 'font-semibold' : 'text-[#44544C]'}`}>{n.title}</p>
                          <p className="mt-0.5 text-xs text-[#8A9890]">{n.time}</p>
                        </div>
                      </li>
                    ))}
                  </ul>
                </div>
              )}
            </div>

            {/* Profile */}
            <div className="relative" ref={profileRef}>
              <button
                onClick={() => {
                  setProfileOpen((v) => !v);
                  setNotifOpen(false);
                }}
                className="flex items-center gap-3 rounded-full py-1.5 pl-1.5 pr-2 transition-colors hover:bg-[#EEF2EF] sm:pr-3"
                aria-expanded={profileOpen}
              >
                <span className="flex h-10 w-10 items-center justify-center rounded-full bg-[#0F4C3A] text-sm font-bold text-white">
                  {initials}
                </span>
                <span className="hidden text-left sm:block">
                  <span className="block text-sm font-semibold leading-tight">
                    {user.first_name} {user.last_name}
                  </span>
                  <span className="block text-xs capitalize text-[#6B7A72]">{userRole}</span>
                </span>
                <ChevronDown size={16} className="hidden text-[#8A9890] sm:block" />
              </button>

              {profileOpen && (
                <div className="absolute right-0 mt-3 w-60 overflow-hidden rounded-2xl border border-[#E3E8E4] bg-white shadow-xl shadow-[#0F4C3A]/10">
                  <div className="border-b border-[#EEF2EF] px-5 py-4">
                    <p className="text-sm font-semibold">
                      {user.first_name} {user.last_name}
                    </p>
                    <p className="text-xs capitalize text-[#6B7A72]">{userRole} account</p>
                  </div>
                  <button
                    onClick={handleLogout}
                    className="flex w-full items-center gap-3 px-5 py-3.5 text-sm font-medium text-[#B42318] transition-colors hover:bg-[#FEF3F2]"
                  >
                    <LogOut size={18} /> Sign out
                  </button>
                </div>
              )}
            </div>
          </div>
        </header>

        {/* Page content */}
        <main className="flex-1 overflow-y-auto px-4 py-6 md:px-8 md:py-8">
          <div className="mx-auto max-w-7xl">{children}</div>
        </main>
      </div>
    </div>
  );
}