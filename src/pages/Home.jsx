import { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { 
  HeartPulse, ShieldCheck, Activity, Stethoscope, ArrowRight, Phone, Mail, MapPin, 
  CheckCircle2, Award, Users, Building2, Calendar, Clock, Star, ChevronRight
} from 'lucide-react';

// Background Images Array 
const heroImages = [
  "https://images.unsplash.com/photo-1519494026892-80bbd2d6fd0d?q=80&w=2053&auto=format&fit=crop",
  "https://images.unsplash.com/photo-1538108149393-fbbd81895907?q=80&w=2000&auto=format&fit=crop",
  "https://images.unsplash.com/photo-1551076805-e1869043e560?q=80&w=2000&auto=format&fit=crop"
];

export default function Home() {
  const [currentImage, setCurrentImage] = useState(0);

  // img change timer
  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentImage((prev) => (prev + 1) % heroImages.length);
    }, 5000);
    return () => clearInterval(interval);
  }, []);

  return (
    <div className="min-h-screen bg-[#0A0F1C] text-gray-300 font-sans selection:bg-[#F59E0B] selection:text-white scroll-smooth">
      
      {/* ================= NAVBAR ================= */}
      <nav className="fixed top-0 w-full z-50 bg-[#0A0F1C]/90 backdrop-blur-md border-b border-white/10">
        <div className="max-w-7xl mx-auto px-6 h-20 flex items-center justify-between">
          <Link to="/" className="flex items-center gap-3">
            <div className="bg-[#F59E0B] p-2 rounded-lg">
              <HeartPulse className="text-[#0A0F1C]" size={28} />
            </div>
            <div>
              <h1 className="text-xl font-bold text-white tracking-wide">ST. MARY'S</h1>
              <p className="text-[10px] text-gray-400 tracking-widest uppercase">General Hospital</p>
            </div>
          </Link>

          <div className="hidden lg:flex items-center gap-6 text-sm font-medium">
            <a href="#home" className="text-white hover:text-[#F59E0B] transition-colors">Home</a>
            <a href="#about" className="text-gray-300 hover:text-[#F59E0B] transition-colors">About Us</a>
            <a href="#departments" className="text-gray-300 hover:text-[#F59E0B] transition-colors">Departments</a>
            <a href="#doctors" className="text-gray-300 hover:text-[#F59E0B] transition-colors">Doctors</a>
            <a href="#services" className="text-gray-300 hover:text-[#F59E0B] transition-colors">Services</a>
            <a href="#news" className="text-gray-300 hover:text-[#F59E0B] transition-colors">News</a>
            <a href="#contact" className="text-gray-300 hover:text-[#F59E0B] transition-colors">Contact</a>
          </div>

          {/* Staff Portal Link */}
          <Link 
            to="/login" 
            state={{ role: 'staff' }}
            className="flex items-center gap-2 bg-transparent border border-[#F59E0B] text-[#F59E0B] px-5 py-2.5 rounded-md text-sm font-semibold hover:bg-[#F59E0B] hover:text-[#0A0F1C] transition-all"
          >
            <ShieldCheck size={18} /> Staff Portal <ArrowRight size={16} />
          </Link>
        </div>
      </nav>

      {/* ================= HERO SECTION ================= */}
      <section id="home" className="relative pt-32 pb-20 lg:pt-48 lg:pb-32 overflow-hidden bg-[#0F4C3A]">
        <div className="absolute inset-0 z-0">
          {heroImages.map((img, index) => (
            <img 
              key={index}
              src={img} 
              alt="Hospital Background" 
              className={`absolute inset-0 w-full h-full object-cover transition-opacity duration-1000 ${
                index === currentImage ? 'opacity-100' : 'opacity-0'
              }`}
            />
          ))}
          <div className="absolute inset-0 bg-gradient-to-b from-[#0F4C3A]/80 via-[#0F4C3A]/70 to-[#0A0F1C]"></div>
        </div>

        <div className="relative z-10 max-w-5xl mx-auto px-6 text-center mt-10">
         
          
          <h1 className="text-5xl md:text-7xl font-extrabold text-white leading-tight mb-6 drop-shadow-lg">
            Compassionate Care.<br />
            <span className="text-[#F59E0B]">World-Class</span> Medicine.
          </h1>
          
          <p className="text-lg md:text-xl text-gray-200 max-w-3xl mx-auto mb-10 drop-shadow-md">
            From emergency trauma care to advanced surgical procedures, we combine cutting-edge technology with a dedicated team of specialists to heal and protect our community.
          </p>

          <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
            {/* Patient Portal Link */}
            <Link 
              to="/login" 
              state={{ role: 'patient' }}
              className="w-full sm:w-auto bg-[#F59E0B] text-[#0A0F1C] px-8 py-4 rounded-md font-bold text-lg hover:bg-yellow-500 transition-colors flex items-center justify-center gap-2 shadow-xl shadow-yellow-500/20"
            >
              Book an Appointment <ArrowRight size={20} />
            </Link>
            <a href="#services" className="w-full sm:w-auto border border-white/40 text-white px-8 py-4 rounded-md font-medium text-lg hover:bg-white/10 backdrop-blur-sm transition-colors">
              Explore Services
            </a>
          </div>
        </div>
      </section>

      {/* ================= TRUST BAR ================= */}
      <section className="relative z-10 -mt-10 mb-20">
        <div className="max-w-6xl mx-auto px-6">
          <div className="bg-[#111827] border border-gray-800 rounded-2xl p-8 flex flex-col md:flex-row justify-between items-center gap-8 shadow-2xl">
            <div className="flex items-center gap-4">
              <div className="p-3 bg-blue-500/10 rounded-xl text-blue-500"><Users size={28} /></div>
              <div>
                <p className="text-2xl font-bold text-white">50,000+</p>
                <p className="text-sm text-gray-400">Patients Treated Annually</p>
              </div>
            </div>
            <div className="hidden md:block w-px h-12 bg-gray-800"></div>
            <div className="flex items-center gap-4">
              <div className="p-3 bg-green-500/10 rounded-xl text-green-500"><Stethoscope size={28} /></div>
              <div>
                <p className="text-2xl font-bold text-white">150+</p>
                <p className="text-sm text-gray-400">Expert Specialists</p>
              </div>
            </div>
            <div className="hidden md:block w-px h-12 bg-gray-800"></div>
            <div className="flex items-center gap-4">
              <div className="p-3 bg-purple-500/10 rounded-xl text-purple-500"><Building2 size={28} /></div>
              <div>
                <p className="text-2xl font-bold text-white">24/7</p>
                <p className="text-sm text-gray-400">Emergency & Trauma Care</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ================= ABOUT US SECTION ================= */}
      <section id="about" className="py-20 bg-[#0A0F1C]">
        <div className="max-w-7xl mx-auto px-6 grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
          <div className="relative">
            <div className="absolute -inset-4 bg-[#F59E0B]/20 rounded-3xl blur-2xl"></div>
            <img 
              src="https://images.unsplash.com/photo-1587351021355-a479a299d2f9?q=80&w=2070&auto=format&fit=crop" 
              alt="About Hospital" 
              className="relative rounded-3xl shadow-2xl border border-gray-800 w-full object-cover h-[500px]"
            />
            <div className="absolute -bottom-6 -right-6 bg-[#111827] border border-gray-800 p-6 rounded-2xl shadow-xl flex items-center gap-4">
              <div className="bg-[#F59E0B] p-3 rounded-full text-[#0A0F1C]">
                <Award size={32} />
              </div>
              <div>
                <p className="text-2xl font-bold text-white">35+ Years</p>
                <p className="text-sm text-gray-400">of Excellence</p>
              </div>
            </div>
          </div>

          <div>
            <span className="text-[#F59E0B] text-sm font-bold tracking-widest uppercase mb-2 block">About St. Mary's</span>
            <h2 className="text-4xl font-bold text-white mb-6 leading-tight">We Are Committed To Your Health And Well-Being</h2>
            <p className="text-gray-400 mb-6 leading-relaxed">
              Since 1985, St. Mary's General Hospital has been a beacon of hope and healing in our community. We are dedicated to providing exceptional medical care with compassion, respect, and integrity.
            </p>
            <p className="text-gray-400 mb-8 leading-relaxed">
              Our state-of-the-art facilities, combined with our team of highly skilled physicians and nurses, ensure that you receive the best possible treatment close to home.
            </p>
            
            <div className="grid grid-cols-2 gap-6 mb-8">
              <div className="flex items-center gap-3">
                <CheckCircle2 className="text-[#F59E0B]" size={24} />
                <span className="text-white font-medium">Advanced Technology</span>
              </div>
              <div className="flex items-center gap-3">
                <CheckCircle2 className="text-[#F59E0B]" size={24} />
                <span className="text-white font-medium">24/7 Emergency Care</span>
              </div>
              <div className="flex items-center gap-3">
                <CheckCircle2 className="text-[#F59E0B]" size={24} />
                <span className="text-white font-medium">Expert Specialists</span>
              </div>
              <div className="flex items-center gap-3">
                <CheckCircle2 className="text-[#F59E0B]" size={24} />
                <span className="text-white font-medium">Patient-Centered Approach</span>
              </div>
            </div>

            <Link to="/login" state={{ role: 'patient' }} className="inline-flex items-center gap-2 bg-[#F59E0B] text-[#0A0F1C] px-6 py-3 rounded-md font-bold hover:bg-yellow-500 transition-colors">
              Learn More About Us <ArrowRight size={18} />
            </Link>
          </div>
        </div>
      </section>

      {/* ================= DEPARTMENTS SECTION ================= */}
      <section id="departments" className="py-20 bg-[#05080F]">
        <div className="max-w-7xl mx-auto px-6">
          <div className="text-center mb-16">
            <span className="text-[#F59E0B] text-sm font-bold tracking-widest uppercase mb-2 block">Our Departments</span>
            <h2 className="text-4xl font-bold text-white mb-4">Centers of Excellence</h2>
            <p className="text-gray-400 max-w-2xl mx-auto">Our specialized departments are equipped with the latest technology and staffed by leading experts in their fields.</p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            <div className="bg-[#111827] border border-gray-800 rounded-2xl p-6 hover:-translate-y-2 transition-transform duration-300 shadow-lg group">
              <div className="w-12 h-12 bg-orange-500/10 text-orange-500 rounded-xl flex items-center justify-center mb-4 group-hover:scale-110 transition-transform">
                <HeartPulse size={24} />
              </div>
              <h3 className="text-lg font-bold text-white mb-2">Cardiology</h3>
              <p className="text-gray-400 text-sm mb-4">Comprehensive heart care from prevention to advanced surgery.</p>
              <a href="#" className="text-[#F59E0B] text-sm font-medium flex items-center gap-1 hover:gap-2 transition-all">Read More <ChevronRight size={16} /></a>
            </div>
            <div className="bg-[#111827] border border-gray-800 rounded-2xl p-6 hover:-translate-y-2 transition-transform duration-300 shadow-lg group">
              <div className="w-12 h-12 bg-blue-500/10 text-blue-500 rounded-xl flex items-center justify-center mb-4 group-hover:scale-110 transition-transform">
                <Activity size={24} />
              </div>
              <h3 className="text-lg font-bold text-white mb-2">Neurology</h3>
              <p className="text-gray-400 text-sm mb-4">Expert care for disorders of the brain, spine, and nervous system.</p>
              <a href="#" className="text-[#F59E0B] text-sm font-medium flex items-center gap-1 hover:gap-2 transition-all">Read More <ChevronRight size={16} /></a>
            </div>
            <div className="bg-[#111827] border border-gray-800 rounded-2xl p-6 hover:-translate-y-2 transition-transform duration-300 shadow-lg group">
              <div className="w-12 h-12 bg-green-500/10 text-green-500 rounded-xl flex items-center justify-center mb-4 group-hover:scale-110 transition-transform">
                <Stethoscope size={24} />
              </div>
              <h3 className="text-lg font-bold text-white mb-2">Orthopedics</h3>
              <p className="text-gray-400 text-sm mb-4">Treatment for bone, joint, and muscle conditions and injuries.</p>
              <a href="#" className="text-[#F59E0B] text-sm font-medium flex items-center gap-1 hover:gap-2 transition-all">Read More <ChevronRight size={16} /></a>
            </div>
            <div className="bg-[#111827] border border-gray-800 rounded-2xl p-6 hover:-translate-y-2 transition-transform duration-300 shadow-lg group">
              <div className="w-12 h-12 bg-purple-500/10 text-purple-500 rounded-xl flex items-center justify-center mb-4 group-hover:scale-110 transition-transform">
                <Users size={24} />
              </div>
              <h3 className="text-lg font-bold text-white mb-2">Pediatrics</h3>
              <p className="text-gray-400 text-sm mb-4">Compassionate healthcare for infants, children, and adolescents.</p>
              <a href="#" className="text-[#F59E0B] text-sm font-medium flex items-center gap-1 hover:gap-2 transition-all">Read More <ChevronRight size={16} /></a>
            </div>
          </div>
        </div>
      </section>

      {/* ================= DOCTORS SECTION ================= */}
      <section id="doctors" className="py-20 bg-[#0A0F1C]">
        <div className="max-w-7xl mx-auto px-6">
          <div className="flex flex-col md:flex-row justify-between items-end mb-12">
            <div>
              <span className="text-[#F59E0B] text-sm font-bold tracking-widest uppercase mb-2 block">Our Team</span>
              <h2 className="text-4xl font-bold text-white mb-4">Meet Our Specialists</h2>
              <p className="text-gray-400 max-w-2xl">Dedicated professionals committed to providing you with the highest quality of care.</p>
            </div>
            <a href="#" className="text-[#F59E0B] font-medium flex items-center gap-1 mt-4 md:mt-0 hover:gap-2 transition-all">View All Doctors <ArrowRight size={18} /></a>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div className="bg-[#111827] rounded-2xl overflow-hidden border border-gray-800 group">
              <div className="relative h-72 overflow-hidden">
                <img src="https://images.unsplash.com/photo-1612349317150-e413f6a5b16d?q=80&w=2070&auto=format&fit=crop" alt="Doctor" className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500" />
                <div className="absolute inset-0 bg-gradient-to-t from-[#111827] to-transparent"></div>
              </div>
              <div className="p-6 relative -mt-10">
                <div className="flex gap-2 mb-4">
                  <span className="bg-[#F59E0B]/20 text-[#F59E0B] text-xs font-bold px-3 py-1 rounded-full backdrop-blur-md">Cardiology</span>
                </div>
                <h3 className="text-xl font-bold text-white mb-1">Dr. Sarah Smith</h3>
                <p className="text-gray-400 text-sm mb-4">Senior Consultant Cardiologist</p>
                <div className="flex items-center gap-2 text-sm text-[#F59E0B]">
                  <Star size={16} fill="currentColor" /> <Star size={16} fill="currentColor" /> <Star size={16} fill="currentColor" /> <Star size={16} fill="currentColor" /> <Star size={16} fill="currentColor" />
                  <span className="text-gray-400 ml-2">(120+ Reviews)</span>
                </div>
              </div>
            </div>

            <div className="bg-[#111827] rounded-2xl overflow-hidden border border-gray-800 group">
              <div className="relative h-72 overflow-hidden">
                <img src="https://images.unsplash.com/photo-1537368910025-700350fe46c7?q=80&w=2070&auto=format&fit=crop" alt="Doctor" className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500" />
                <div className="absolute inset-0 bg-gradient-to-t from-[#111827] to-transparent"></div>
              </div>
              <div className="p-6 relative -mt-10">
                <div className="flex gap-2 mb-4">
                  <span className="bg-blue-500/20 text-blue-400 text-xs font-bold px-3 py-1 rounded-full backdrop-blur-md">Neurology</span>
                </div>
                <h3 className="text-xl font-bold text-white mb-1">Dr. James Wilson</h3>
                <p className="text-gray-400 text-sm mb-4">Chief of Neurology</p>
                <div className="flex items-center gap-2 text-sm text-[#F59E0B]">
                  <Star size={16} fill="currentColor" /> <Star size={16} fill="currentColor" /> <Star size={16} fill="currentColor" /> <Star size={16} fill="currentColor" /> <Star size={16} fill="currentColor" />
                  <span className="text-gray-400 ml-2">(95+ Reviews)</span>
                </div>
              </div>
            </div>

            <div className="bg-[#111827] rounded-2xl overflow-hidden border border-gray-800 group">
              <div className="relative h-72 overflow-hidden">
                <img src="https://images.unsplash.com/photo-1594824476967-48c8b964273f?q=80&w=2070&auto=format&fit=crop" alt="Doctor" className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500" />
                <div className="absolute inset-0 bg-gradient-to-t from-[#111827] to-transparent"></div>
              </div>
              <div className="p-6 relative -mt-10">
                <div className="flex gap-2 mb-4">
                  <span className="bg-green-500/20 text-green-400 text-xs font-bold px-3 py-1 rounded-full backdrop-blur-md">Pediatrics</span>
                </div>
                <h3 className="text-xl font-bold text-white mb-1">Dr. Emily Chen</h3>
                <p className="text-gray-400 text-sm mb-4">Pediatric Specialist</p>
                <div className="flex items-center gap-2 text-sm text-[#F59E0B]">
                  <Star size={16} fill="currentColor" /> <Star size={16} fill="currentColor" /> <Star size={16} fill="currentColor" /> <Star size={16} fill="currentColor" /> <Star size={16} fill="currentColor" />
                  <span className="text-gray-400 ml-2">(150+ Reviews)</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

            {/* ================= SERVICES SECTION ================= */}
      <section id="services" className="py-20 bg-[#05080F]">
        <div className="max-w-7xl mx-auto px-6">
          <div className="text-center mb-16">
            <span className="text-[#F59E0B] text-sm font-bold tracking-widest uppercase mb-2 block">Our Services</span>
            <h2 className="text-4xl font-bold text-white mb-4">Comprehensive Medical Services</h2>
            <p className="text-gray-400 max-w-2xl mx-auto">We offer a full spectrum of medical services, from routine checkups to complex surgical interventions.</p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            <div className="bg-[#111827] border border-gray-800 rounded-2xl p-8 hover:border-[#F59E0B]/50 transition-colors group">
              <div className="w-14 h-14 bg-orange-500/10 text-orange-500 rounded-xl flex items-center justify-center mb-6 group-hover:scale-110 transition-transform">
                <Activity size={28} />
              </div>
              <h3 className="text-xl font-bold text-white mb-3">Emergency Care</h3>
              <p className="text-gray-400 mb-6 text-sm leading-relaxed">
                24/7 emergency services with rapid response teams and state-of-the-art trauma centers.
              </p>
            </div>

            <div className="bg-[#111827] border border-gray-800 rounded-2xl p-8 hover:border-[#F59E0B]/50 transition-colors group">
              <div className="w-14 h-14 bg-blue-500/10 text-blue-500 rounded-xl flex items-center justify-center mb-6 group-hover:scale-110 transition-transform">
                <Stethoscope size={28} />
              </div>
              <h3 className="text-xl font-bold text-white mb-3">Surgical Services</h3>
              <p className="text-gray-400 mb-6 text-sm leading-relaxed">
                Minimally invasive and robotic-assisted surgeries for faster recovery and better outcomes.
              </p>
            </div>

            <div className="bg-[#111827] border border-gray-800 rounded-2xl p-8 hover:border-[#F59E0B]/50 transition-colors group">
              <div className="w-14 h-14 bg-green-500/10 text-green-500 rounded-xl flex items-center justify-center mb-6 group-hover:scale-110 transition-transform">
                <HeartPulse size={28} />
              </div>
              <h3 className="text-xl font-bold text-white mb-3">Diagnostic Imaging</h3>
              <p className="text-gray-400 mb-6 text-sm leading-relaxed">
                Advanced MRI, CT scans, X-rays, and ultrasound services for accurate diagnosis.
              </p>
            </div>

            <div className="bg-[#111827] border border-gray-800 rounded-2xl p-8 hover:border-[#F59E0B]/50 transition-colors group">
              <div className="w-14 h-14 bg-red-500/10 text-red-500 rounded-xl flex items-center justify-center mb-6 group-hover:scale-110 transition-transform">
                <HeartPulse size={28} />
              </div>
              <h3 className="text-xl font-bold text-white mb-3">Cardiology</h3>
              <p className="text-gray-400 mb-6 text-sm leading-relaxed">
                Comprehensive heart care, including angioplasty, bypass surgery, and preventive programs.
              </p>
            </div>

            <div className="bg-[#111827] border border-gray-800 rounded-2xl p-8 hover:border-[#F59E0B]/50 transition-colors group">
              <div className="w-14 h-14 bg-purple-500/10 text-purple-500 rounded-xl flex items-center justify-center mb-6 group-hover:scale-110 transition-transform">
                <Activity size={28} />
              </div>
              <h3 className="text-xl font-bold text-white mb-3">Neurology</h3>
              <p className="text-gray-400 mb-6 text-sm leading-relaxed">
                Expert diagnosis and treatment for disorders of the brain, spine, and nervous system.
              </p>
            </div>

            <div className="bg-[#111827] border border-gray-800 rounded-2xl p-8 hover:border-[#F59E0B]/50 transition-colors group">
              <div className="w-14 h-14 bg-yellow-500/10 text-yellow-500 rounded-xl flex items-center justify-center mb-6 group-hover:scale-110 transition-transform">
                <Users size={28} />
              </div>
              <h3 className="text-xl font-bold text-white mb-3">Pediatrics</h3>
              <p className="text-gray-400 mb-6 text-sm leading-relaxed">
                Compassionate healthcare for infants, children, and adolescents, from checkups to specialized care.
              </p>
            </div>
          </div>
        </div>
      </section>

      
            {/* ================= NEWS SECTION ================= */}
      <section id="news" className="py-20 bg-[#0A0F1C]">
        <div className="max-w-7xl mx-auto px-6">
          <div className="flex flex-col md:flex-row justify-between items-end mb-12">
            <div>
              <span className="text-[#F59E0B] text-sm font-bold tracking-widest uppercase mb-2 block">Latest Updates</span>
              <h2 className="text-4xl font-bold text-white mb-4">Hospital News & Articles</h2>
            </div>
            <a href="#" className="text-[#F59E0B] font-medium flex items-center gap-1 mt-4 md:mt-0 hover:gap-2 transition-all">View All News <ArrowRight size={18} /></a>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            
            {/* News 1 */}
            <div className="bg-[#111827] rounded-2xl overflow-hidden border border-gray-800 group cursor-pointer hover:border-[#F59E0B]/50 transition-colors">
              <div className="h-48 overflow-hidden">
                <img src="https://images.unsplash.com/photo-1581056771107-24ca5f033842?q=80&w=2070&auto=format&fit=crop" alt="News" className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500" />
              </div>
              <div className="p-6">
                <div className="flex items-center gap-4 text-xs text-gray-400 mb-3">
                  <span className="flex items-center gap-1"><Calendar size={14} /> Nov 25, 2025</span>
                  <span className="flex items-center gap-1"><Clock size={14} /> 5 min read</span>
                </div>
                <h3 className="text-lg font-bold text-white mb-2 group-hover:text-[#F59E0B] transition-colors">New State-of-the-Art Cancer Center Opens</h3>
                <p className="text-gray-400 text-sm">St. Mary's unveils a new comprehensive cancer care facility with advanced radiation therapy.</p>
              </div>
            </div>

            {/* News 2 */}
            <div className="bg-[#111827] rounded-2xl overflow-hidden border border-gray-800 group cursor-pointer hover:border-[#F59E0B]/50 transition-colors">
              <div className="h-48 overflow-hidden">
                <img src="https://images.unsplash.com/photo-1579684385127-1ef15d508118?q=80&w=2080&auto=format&fit=crop" alt="News" className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500" />
              </div>
              <div className="p-6">
                <div className="flex items-center gap-4 text-xs text-gray-400 mb-3">
                  <span className="flex items-center gap-1"><Calendar size={14} /> Nov 18, 2025</span>
                  <span className="flex items-center gap-1"><Clock size={14} /> 3 min read</span>
                </div>
                <h3 className="text-lg font-bold text-white mb-2 group-hover:text-[#F59E0B] transition-colors">Annual Health & Wellness Fair Announced</h3>
                <p className="text-gray-400 text-sm">Join us for free health screenings, wellness workshops, and family activities next month.</p>
              </div>
            </div>

            {/* News 3 */}
            <div className="bg-[#111827] rounded-2xl overflow-hidden border border-gray-800 group cursor-pointer hover:border-[#F59E0B]/50 transition-colors">
              <div className="h-48 overflow-hidden">
                <img src="https://images.unsplash.com/photo-1631815589968-fdb09a223b1e?q=80&w=2070&auto=format&fit=crop" alt="News" className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500" />
              </div>
              <div className="p-6">
                <div className="flex items-center gap-4 text-xs text-gray-400 mb-3">
                  <span className="flex items-center gap-1"><Calendar size={14} /> Nov 10, 2025</span>
                  <span className="flex items-center gap-1"><Clock size={14} /> 4 min read</span>
                </div>
                <h3 className="text-lg font-bold text-white mb-2 group-hover:text-[#F59E0B] transition-colors">Telemedicine Services Expanded</h3>
                <p className="text-gray-400 text-sm">Access quality healthcare from the comfort of your home with our new virtual visit platform.</p>
              </div>
            </div>

            {/* News 4*/}
            <div className="bg-[#111827] rounded-2xl overflow-hidden border border-gray-800 group cursor-pointer hover:border-[#F59E0B]/50 transition-colors">
              <div className="h-48 overflow-hidden">
                <img src="https://images.unsplash.com/photo-1576091160399-112ba8d25d1d?q=80&w=2070&auto=format&fit=crop" alt="News" className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500" />
              </div>
              <div className="p-6">
                <div className="flex items-center gap-4 text-xs text-gray-400 mb-3">
                  <span className="flex items-center gap-1"><Calendar size={14} /> Nov 05, 2025</span>
                  <span className="flex items-center gap-1"><Clock size={14} /> 6 min read</span>
                </div>
                <h3 className="text-lg font-bold text-white mb-2 group-hover:text-[#F59E0B] transition-colors">Robotic Surgery Milestone Reached</h3>
                <p className="text-gray-400 text-sm">Our surgical team successfully completes 1,000 robotic-assisted procedures with excellent outcomes.</p>
              </div>
            </div>

            {/* News 5  */}
            <div className="bg-[#111827] rounded-2xl overflow-hidden border border-gray-800 group cursor-pointer hover:border-[#F59E0B]/50 transition-colors">
              <div className="h-48 overflow-hidden">
                <img src="https://images.unsplash.com/photo-1581594693702-fbdc51b2763b?q=80&w=2070&auto=format&fit=crop" alt="News" className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500" />
              </div>
              <div className="p-6">
                <div className="flex items-center gap-4 text-xs text-gray-400 mb-3">
                  <span className="flex items-center gap-1"><Calendar size={14} /> Oct 28, 2025</span>
                  <span className="flex items-center gap-1"><Clock size={14} /> 2 min read</span>
                </div>
                <h3 className="text-lg font-bold text-white mb-2 group-hover:text-[#F59E0B] transition-colors">New MRI Scanner Installed</h3>
                <p className="text-gray-400 text-sm">The latest generation MRI scanner offers faster scan times and higher resolution imaging.</p>
              </div>
            </div>

            {/* News 6  */}
            <div className="bg-[#111827] rounded-2xl overflow-hidden border border-gray-800 group cursor-pointer hover:border-[#F59E0B]/50 transition-colors">
              <div className="h-48 overflow-hidden">
                <img src="https://images.unsplash.com/photo-1559839734-2b71ea197ec2?q=80&w=2070&auto=format&fit=crop" alt="News" className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500" />
              </div>
              <div className="p-6">
                <div className="flex items-center gap-4 text-xs text-gray-400 mb-3">
                  <span className="flex items-center gap-1"><Calendar size={14} /> Oct 15, 2025</span>
                  <span className="flex items-center gap-1"><Clock size={14} /> 4 min read</span>
                </div>
                <h3 className="text-lg font-bold text-white mb-2 group-hover:text-[#F59E0B] transition-colors">Nursing Team Wins National Award</h3>
                <p className="text-gray-400 text-sm">Our dedicated nursing staff recognized for excellence in patient care and safety.</p>
              </div>
            </div>

            {/* News 7  */}
            <div className="bg-[#111827] rounded-2xl overflow-hidden border border-gray-800 group cursor-pointer hover:border-[#F59E0B]/50 transition-colors">
              <div className="h-48 overflow-hidden">
                <img src="https://images.unsplash.com/photo-1512678080530-7760d81faba6?q=80&w=2071&auto=format&fit=crop" alt="News" className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500" />
              </div>
              <div className="p-6">
                <div className="flex items-center gap-4 text-xs text-gray-400 mb-3">
                  <span className="flex items-center gap-1"><Calendar size={14} /> Oct 02, 2025</span>
                  <span className="flex items-center gap-1"><Clock size={14} /> 3 min read</span>
                </div>
                <h3 className="text-lg font-bold text-white mb-2 group-hover:text-[#F59E0B] transition-colors">Community Blood Drive Success</h3>
                <p className="text-gray-400 text-sm">Thanks to our donors, we collected over 500 units of blood to help save lives in our community.</p>
              </div>
            </div>

          </div>
        </div>
      </section>

      {/* ================= CONTACT / FOOTER SECTION ================= */}
      <footer id="contact" className="bg-[#05080F] border-t border-gray-800 pt-16 pb-8 relative">
        <div className="max-w-7xl mx-auto px-6">
          <div className="bg-[#111827] border border-gray-800 rounded-3xl p-8 md:p-12 mb-16 flex flex-col md:flex-row items-center justify-between shadow-2xl relative overflow-hidden">
            <div className="absolute top-0 right-0 w-64 h-64 bg-[#F59E0B]/10 rounded-full blur-3xl"></div>
            <div className="md:w-1/2 mb-8 md:mb-0 relative z-10">
              <h3 className="text-3xl font-bold text-white mb-4">Need Medical Assistance?</h3>
              <p className="text-gray-400">Our team is available 24/7 to answer your questions and provide the care you need.</p>
            </div>
            <div className="md:w-1/2 flex justify-end gap-4 relative z-10 w-full">
              <a href="tel:911" className="flex-1 md:flex-none bg-[#F59E0B] text-[#0A0F1C] px-8 py-4 rounded-xl font-bold flex items-center justify-center gap-2 hover:bg-yellow-500 transition-colors shadow-lg shadow-yellow-500/20">
                <Phone size={20} /> Emergency: 911
              </a>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-4 gap-12 mb-12">
            <div className="md:col-span-2">
              <div className="flex items-center gap-3 mb-6">
                <div className="bg-[#F59E0B] p-2 rounded-lg">
                  <HeartPulse className="text-[#0A0F1C]" size={24} />
                </div>
                <h2 className="text-2xl font-bold text-white">St. Mary's</h2>
              </div>
              <p className="text-gray-400 mb-6 max-w-sm">
                Providing compassionate, world-class healthcare to our community since 1985.
              </p>
              <div className="flex gap-4">
                <div className="w-10 h-10 bg-gray-800 rounded-full flex items-center justify-center hover:bg-[#F59E0B] hover:text-[#0A0F1C] cursor-pointer transition-colors text-white">f</div>
                <div className="w-10 h-10 bg-gray-800 rounded-full flex items-center justify-center hover:bg-[#F59E0B] hover:text-[#0A0F1C] cursor-pointer transition-colors text-white">x</div>
                <div className="w-10 h-10 bg-gray-800 rounded-full flex items-center justify-center hover:bg-[#F59E0B] hover:text-[#0A0F1C] cursor-pointer transition-colors text-white">in</div>
              </div>
            </div>
            
            <div>
              <h4 className="text-white font-bold mb-4">Quick Links</h4>
              <ul className="space-y-3 text-sm text-gray-400">
                <li><a href="#about" className="hover:text-[#F59E0B]">About Us</a></li>
                <li><a href="#doctors" className="hover:text-[#F59E0B]">Find a Doctor</a></li>
                <li><a href="#departments" className="hover:text-[#F59E0B]">Departments</a></li>
                <li><a href="#news" className="hover:text-[#F59E0B]">News & Articles</a></li>
                <li><Link to="/login" state={{ role: 'staff' }} className="hover:text-[#F59E0B]">Staff Portal</Link></li>
              </ul>
            </div>

            <div>
              <h4 className="text-white font-bold mb-4">Contact Us</h4>
              <ul className="space-y-3 text-sm text-gray-400">
                <li className="flex items-start gap-3"><MapPin size={18} className="text-[#F59E0B] mt-0.5" /> 123 Health Ave, Medical District, NY 10001</li>
                <li className="flex items-center gap-3"><Phone size={18} className="text-[#F59E0B]" /> (555) 014-2200</li>
                <li className="flex items-center gap-3"><Mail size={18} className="text-[#F59E0B]" /> info@stmarys.com</li>
              </ul>
            </div>
          </div>

          <div className="pt-8 border-t border-gray-800 flex flex-col md:flex-row justify-between items-center text-sm text-gray-500">
            <p>© 2025 St. Mary's General Hospital. All rights reserved.</p>
            <div className="flex gap-4 mt-4 md:mt-0">
              <a href="#" className="hover:text-white">Privacy Policy</a>
              <a href="#" className="hover:text-white">Terms of Service</a>
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
}