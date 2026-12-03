import { Link } from 'react-router-dom';
import DashboardLayout from '../../components/DashboardLayout';
import {
  Calendar, Activity, FileText, Clock, CheckCircle2, MapPin, Video,
  ChevronRight, Pill, Droplets, Dumbbell, Plus
} from 'lucide-react';

// Sample data – replace with API data later
const medications = [
  { name: 'Amoxicillin', dose: '500mg', schedule: 'Twice daily', refillsLeft: 2, refillsTotal: 3 },
  { name: 'Atorvastatin', dose: '20mg', schedule: 'Once at night', refillsLeft: 2, refillsTotal: 6 },
  { name: 'Aspirin', dose: '75mg', schedule: 'Once daily', refillsLeft: 5, refillsTotal: 6 },
];

const activity = [
  {
    icon: CheckCircle2,
    tone: 'bg-[#DDF3E8] text-[#0F6B4A]',
    title: 'Blood test completed',
    detail: 'Complete Blood Count (CBC). Results are ready to view.',
    time: 'Today, 09:15 AM',
  },
  {
    icon: FileText,
    tone: 'bg-[#E3EEFB] text-[#1D5FA8]',
    title: 'Prescription issued',
    detail: 'Amoxicillin 500mg with 2 refills remaining.',
    time: 'Yesterday, 02:30 PM',
  },
  {
    icon: Calendar,
    tone: 'bg-[#EEE8FA] text-[#5B3BA8]',
    title: 'Appointment scheduled',
    detail: 'Cardiology checkup with Dr. Sarah Smith.',
    time: 'Nov 28, 11:00 AM',
  },
];

const readFirstName = () => {
  try {
    return JSON.parse(localStorage.getItem('user'))?.first_name || '';
  } catch {
    return '';
  }
};

export default function PatientDashboard() {
  const now = new Date();
  const hour = now.getHours();
  const greeting = hour < 12 ? 'Good morning' : hour < 17 ? 'Good afternoon' : 'Good evening';
  const firstName = readFirstName();
  const today = now.toLocaleDateString('en-GB', { weekday: 'long', day: 'numeric', month: 'long' });

  const tomorrow = new Date(now);
  tomorrow.setDate(now.getDate() + 1);
  const tDay = tomorrow.getDate();
  const tMonth = tomorrow.toLocaleDateString('en-GB', { month: 'short' });
  const tWeekday = tomorrow.toLocaleDateString('en-GB', { weekday: 'long' });

  return (
    <DashboardLayout userRole="patient">
      {/* Header */}
      <div className="mb-8 flex flex-col justify-between gap-4 md:flex-row md:items-end">
        <div>
          <p className="text-sm text-[#6B7A72]">{today}</p>
          <h1 className="font-display mt-1 text-3xl font-bold md:text-4xl">
            {greeting}
            {firstName ? `, ${firstName}` : ''}
          </h1>
          <p className="mt-2 text-[#5B6B63]">You have a cardiology visit tomorrow and one new test result.</p>
        </div>
        <button className="inline-flex items-center justify-center gap-2 rounded-xl bg-[#0F4C3A] px-5 py-3 font-semibold text-white shadow-sm outline-none transition-colors hover:bg-[#0b3a2c] focus-visible:ring-4 focus-visible:ring-[#0F4C3A]/25">
          <Plus size={18} /> Book new appointment
        </button>
      </div>

      {/* Hero row */}
      <div className="grid gap-6 lg:grid-cols-3">
        {/* Next appointment (the one memorable element) */}
        <section className="relative overflow-hidden rounded-3xl bg-[#0F4C3A] p-6 text-white md:p-8 lg:col-span-2">
          <div className="pointer-events-none absolute -right-16 -top-16 h-64 w-64 rounded-full border border-white/10" />
          <div className="pointer-events-none absolute -right-4 -top-4 h-40 w-40 rounded-full border border-white/10" />

          <h2 className="text-sm font-medium text-white/70">Next appointment</h2>

          <div className="relative mt-5 flex flex-col gap-6 sm:flex-row sm:items-center">
            {/* Date block */}
            <div className="flex h-28 w-28 flex-shrink-0 flex-col items-center justify-center rounded-2xl bg-white text-[#0F4C3A]">
              <span className="font-display text-5xl font-bold leading-none">{tDay}</span>
              <span className="mt-1 text-sm font-semibold">{tMonth}</span>
            </div>

            <div className="min-w-0">
              <p className="font-display text-2xl font-bold md:text-3xl">Dr. Sarah Smith</p>
              <p className="mt-1 text-white/75">Cardiology checkup</p>
              <div className="mt-4 flex flex-wrap gap-x-6 gap-y-2 text-sm text-white/85">
                <span className="flex items-center gap-2">
                  <Clock size={16} /> {tWeekday}, 10:30 AM
                </span>
                <span className="flex items-center gap-2">
                  <MapPin size={16} /> Clinic Block B, Room 4
                </span>
              </div>
            </div>
          </div>

          <div className="relative mt-8 flex flex-wrap gap-3">
            <button className="rounded-xl bg-white px-5 py-2.5 text-sm font-semibold text-[#0F4C3A] outline-none transition-colors hover:bg-[#E3F4EC] focus-visible:ring-4 focus-visible:ring-white/40">
              View details
            </button>
            <button className="inline-flex items-center gap-2 rounded-xl border border-white/30 px-5 py-2.5 text-sm font-semibold text-white outline-none transition-colors hover:bg-white/10 focus-visible:ring-4 focus-visible:ring-white/40">
              <Video size={16} /> Switch to video call
            </button>
            <button className="rounded-xl px-5 py-2.5 text-sm font-medium text-white/75 outline-none transition-colors hover:text-white focus-visible:ring-4 focus-visible:ring-white/40">
              Reschedule
            </button>
          </div>
        </section>

        {/* New result */}
        <section className="flex flex-col rounded-3xl border border-[#E3E8E4] bg-white p-6">
          <div className="flex items-center justify-between">
            <h2 className="text-sm font-medium text-[#6B7A72]">New test result</h2>
            <span className="rounded-full bg-[#E3EEFB] px-2.5 py-1 text-xs font-semibold text-[#1D5FA8]">New</span>
          </div>
          <div className="mt-5 flex items-center gap-4">
            <span className="flex h-12 w-12 items-center justify-center rounded-xl bg-[#E3EEFB] text-[#1D5FA8]">
              <Activity size={24} />
            </span>
            <div>
              <p className="font-display text-xl font-bold leading-tight">Complete Blood Count</p>
              <p className="text-sm text-[#6B7A72]">Collected today, 09:15 AM</p>
            </div>
          </div>
          <p className="mt-5 text-sm leading-relaxed text-[#44544C]">
            Your results are ready. Your doctor will go through them with you at your next visit.
          </p>
          <Link
            to="/patient-dashboard/results"
            className="mt-auto inline-flex items-center gap-1 pt-6 text-sm font-semibold text-[#0F4C3A] hover:underline"
          >
            View result <ChevronRight size={16} />
          </Link>
        </section>
      </div>

      {/* Summary strip (one panel instead of four identical cards) */}
      <section className="mt-6 grid divide-y divide-[#E3E8E4] overflow-hidden rounded-3xl border border-[#E3E8E4] bg-white sm:grid-cols-3 sm:divide-x sm:divide-y-0">
        {[
          { icon: Calendar, label: 'Upcoming appointments', value: '2', note: 'Next one tomorrow', to: '/patient-dashboard/appointments' },
          { icon: Activity, label: 'Unread test results', value: '1', note: 'Blood test (CBC)', to: '/patient-dashboard/results' },
          { icon: Pill, label: 'Active prescriptions', value: '3', note: '2 refills available', to: '/patient-dashboard/records' },
        ].map((s) => (
          <Link
            key={s.label}
            to={s.to}
            className="group flex items-center gap-4 p-6 outline-none transition-colors hover:bg-[#F7F9F7] focus-visible:bg-[#F7F9F7]"
          >
            <span className="flex h-12 w-12 flex-shrink-0 items-center justify-center rounded-xl bg-[#E6F1EC] text-[#0F4C3A]">
              <s.icon size={22} />
            </span>
            <div className="min-w-0 flex-1">
              <p className="text-sm text-[#6B7A72]">{s.label}</p>
              <p className="font-display text-3xl font-bold leading-tight">{s.value}</p>
              <p className="text-xs text-[#8A9890]">{s.note}</p>
            </div>
            <ChevronRight size={18} className="text-[#B6C2BB] transition-transform group-hover:translate-x-0.5" />
          </Link>
        ))}
      </section>

      {/* Bottom row */}
      <div className="mt-6 grid gap-6 lg:grid-cols-3">
        {/* Activity timeline */}
        <section className="rounded-3xl border border-[#E3E8E4] bg-white p-6 md:p-8 lg:col-span-2">
          <div className="mb-6 flex items-center justify-between">
            <h2 className="font-display text-xl font-bold">Recent medical activity</h2>
            <button className="text-sm font-semibold text-[#0F4C3A] hover:underline">View all</button>
          </div>

          <ol className="relative space-y-6 before:absolute before:bottom-2 before:left-5 before:top-2 before:w-px before:bg-[#E3E8E4]">
            {activity.map((a) => (
              <li key={a.title} className="relative flex gap-4">
                <span className={`relative z-10 flex h-10 w-10 flex-shrink-0 items-center justify-center rounded-full ring-4 ring-white ${a.tone}`}>
                  <a.icon size={19} />
                </span>
                <div className="min-w-0 pt-0.5">
                  <p className="font-semibold">{a.title}</p>
                  <p className="text-sm text-[#5B6B63]">{a.detail}</p>
                  <p className="mt-1 text-xs text-[#8A9890]">{a.time}</p>
                </div>
              </li>
            ))}
          </ol>
        </section>

        {/* Medications + tips */}
        <div className="space-y-6">
          <section className="rounded-3xl border border-[#E3E8E4] bg-white p-6">
            <h2 className="font-display text-xl font-bold">Your medication</h2>
            <ul className="mt-5 space-y-5">
              {medications.map((m) => {
                const pct = Math.round((m.refillsLeft / m.refillsTotal) * 100);
                return (
                  <li key={m.name}>
                    <div className="flex items-baseline justify-between gap-3">
                      <p className="font-semibold">
                        {m.name} <span className="font-normal text-[#6B7A72]">{m.dose}</span>
                      </p>
                      <p className="text-xs text-[#6B7A72]">{m.refillsLeft} refills left</p>
                    </div>
                    <p className="text-sm text-[#5B6B63]">{m.schedule}</p>
                    <div
                      className="mt-2 h-1.5 overflow-hidden rounded-full bg-[#E6F1EC]"
                      role="progressbar"
                      aria-valuenow={m.refillsLeft}
                      aria-valuemin={0}
                      aria-valuemax={m.refillsTotal}
                      aria-label={`${m.name} refills remaining`}
                    >
                      <div className="h-full rounded-full bg-[#0F4C3A]" style={{ width: `${pct}%` }} />
                    </div>
                  </li>
                );
              })}
            </ul>
          </section>

          <section className="rounded-3xl bg-[#E6F1EC] p-6">
            <h2 className="font-display text-xl font-bold">Health tips</h2>
            <ul className="mt-4 space-y-4">
              <li className="flex gap-3">
                <Droplets size={20} className="mt-0.5 flex-shrink-0 text-[#0F4C3A]" />
                <p className="text-sm leading-relaxed text-[#2F463C]">
                  <span className="font-semibold">Stay hydrated.</span> Aim for about 8 glasses of water a day.
                </p>
              </li>
              <li className="flex gap-3">
                <Dumbbell size={20} className="mt-0.5 flex-shrink-0 text-[#0F4C3A]" />
                <p className="text-sm leading-relaxed text-[#2F463C]">
                  <span className="font-semibold">Move daily.</span> 30 minutes of moderate exercise supports your immune system.
                </p>
              </li>
            </ul>
          </section>
        </div>
      </div>
    </DashboardLayout>
  );
}