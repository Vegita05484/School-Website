import React, { useState, useEffect } from "react";
import { motion } from "motion/react";
import { Mail, Phone, MapPin, Facebook, Instagram, Twitter, BookOpen, GraduationCap, Users, Calendar, ArrowRight, Bell, Search, Menu, X, CheckCircle2, Award, Clock } from "lucide-react";

// --- Types ---
interface NewsItem {
  id: string;
  title: string;
  date: string;
  excerpt: string;
  category: "Announcement" | "Event" | "Academic";
}

interface Course {
  id: string;
  title: string;
  description: string;
  icon: React.ReactNode;
}

interface Campus {
  id: string;
  name: string;
  location: string;
  description: string;
  image: string;
}

// --- Data ---
const newsData: NewsItem[] = [
  { id: "1", title: "Admissions Open for Session 2024-25", date: "May 10, 2024", excerpt: "We are pleased to announce that admissions are now open for all grades. Apply today to join our community and secure a bright future.", category: "Announcement" },
  { id: "2", title: "Annual Science Fair Next Month", date: "May 15, 2024", excerpt: "Get ready for a showcase of innovation and creativity as our students present their groundbreaking science projects and experiments.", category: "Event" },
  { id: "3", title: "Top Results in Board Examinations", date: "May 5, 2024", excerpt: "Rayyan Ali Classic School System celebrates outstanding student achievements in the recent secondary board examinations.", category: "Academic" },
];

const coursesData: Course[] = [
  { id: "1", title: "Primary Foundation", description: "Building strong analytical and linguistic foundations in core subjects with holistic care.", icon: <BookOpen className="w-6 h-6" /> },
  { id: "2", title: "Secondary Excellence", description: "Advanced curriculum focused on prepping students for higher education and competitive fields.", icon: <GraduationCap className="w-6 h-6" /> },
  { id: "3", title: "STEM & Robotics", description: "Engaging students in 21st-century tech skills through practical science and mathematics.", icon: <Users className="w-6 h-6" /> },
  { id: "4", title: "Arts & Creativity", description: "Nurturing creative expression and emotional intelligence through fine arts and literature.", icon: <Award className="w-6 h-6" /> },
];

const campusesData: Campus[] = [
  { id: "1", name: "Main Campus (Downtown)", location: "Lahore, Punjab", description: "Our flagship facility featuring smart classrooms, central library, and premium athletic grounds.", image: "https://images.unsplash.com/photo-1541339907198-e08759dfc3ef?q=80&w=1200&auto=format&fit=crop" },
  { id: "2", name: "Modern Wing (North)", location: "Islamabad, Capital", description: "A high-tech campus dedicated to advanced science programs and research-based learning.", image: "https://images.unsplash.com/photo-1523050353066-1076b6534279?q=80&w=1200&auto=format&fit=crop" },
];

const galleryImages = [
  "https://images.unsplash.com/photo-1524178232363-1fb2b075b655?q=80&w=800&auto=format&fit=crop",
  "https://images.unsplash.com/photo-1509062522246-3755977927d7?q=80&w=800&auto=format&fit=crop",
  "https://images.unsplash.com/photo-1544717297-fa95b3ee51f4?q=80&w=800&auto=format&fit=crop",
  "https://images.unsplash.com/photo-1523580494863-6f3031224c94?q=80&w=800&auto=format&fit=crop",
  "https://images.unsplash.com/photo-1511632765486-a01980e01a18?q=80&w=800&auto=format&fit=crop",
  "https://images.unsplash.com/photo-1503676260728-1c00da094a0b?q=80&w=800&auto=format&fit=crop",
];

// --- Sub-components ---

function SectionHeading({ subtitle, title, centered = false, dark = false }: { subtitle: string; title: string; centered?: boolean; dark?: boolean }) {
  return (
    <div className={`mb-16 ${centered ? "text-center" : ""}`}>
      <motion.p 
        initial={{ opacity: 0, y: 10 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        className="text-amber-700 font-bold uppercase tracking-[0.3em] text-[10px] mb-3"
      >
        {subtitle}
      </motion.p>
      <motion.h2 
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ delay: 0.1 }}
        className={`text-4xl md:text-5xl font-serif italic font-black tracking-tight leading-tight ${dark ? "text-white" : "text-[#1E3A8A]"}`}
      >
        {title}
      </motion.h2>
    </div>
  );
}

// --- Main App Component ---

export default function App() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileMenu, setMobileMenu] = useState(false);

  useEffect(() => {
    const handleScroll = () => setIsScrolled(window.scrollY > 50);
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const navLinks = [
    { name: "About", href: "#about" },
    { name: "Admissions", href: "#admissions" },
    { name: "Programs", href: "#courses" },
    { name: "Campuses", href: "#campuses" },
    { name: "Gallery", href: "#gallery" },
    { name: "News", href: "#news" },
    { name: "Contact", href: "#contact" },
  ];

  return (
    <div className="bg-[#FDFCF8] text-[#1A1A1A] font-sans selection:bg-amber-700 selection:text-white border-[12px] border-double border-[#1E3A8A]">
      {/* Navigation */}
      <nav className={`fixed top-[12px] left-[12px] right-[12px] z-50 transition-all duration-500 border-b-2 border-[#1E3A8A] ${isScrolled ? "bg-white/95 backdrop-blur-xl py-4" : "bg-transparent py-8"}`}>
        <div className="max-w-7xl mx-auto px-6 flex items-center justify-between">
          <a href="#" className="flex items-center gap-4">
            <div className="flex flex-col">
              <span className={`font-serif italic font-black text-2xl leading-none tracking-tight ${isScrolled ? "text-[#1E3A8A]" : "text-white"}`}>Rayyan Ali</span>
              <span className={`text-[10px] font-bold uppercase tracking-[0.4em] ${isScrolled ? "text-amber-700" : "text-amber-500"}`}>Classic School System</span>
            </div>
          </a>

          <div className="hidden lg:flex items-center gap-10">
            {navLinks.map((link) => (
              <a 
                key={link.name} 
                href={link.href} 
                className={`text-[11px] font-bold uppercase tracking-widest transition-all hover:text-amber-700 hover:underline underline-offset-8 decoration-2 ${isScrolled ? "text-slate-800" : "text-white/90"}`}
              >
                {link.name}
              </a>
            ))}
            <button className="bg-[#1E3A8A] text-white px-8 py-3 rounded-none text-[10px] font-bold uppercase tracking-[0.2em] hover:bg-amber-700 transition-all">
              Apply 2024
            </button>
          </div>

          <button className={`${isScrolled ? "text-[#1E3A8A]" : "text-white"} lg:hidden`} onClick={() => setMobileMenu(true)}>
            <Menu className="w-8 h-8" />
          </button>
        </div>
      </nav>

      {/* Mobile Menu */}
      {mobileMenu && (
        <motion.div 
          initial={{ opacity: 0 }} 
          animate={{ opacity: 1 }} 
          className="fixed inset-0 z-[100] bg-[#FDFCF8] p-8 overflow-y-auto border-[12px] border-double border-[#1E3A8A]"
        >
          <div className="flex justify-between items-center mb-12">
            <div className="flex flex-col">
              <span className="font-serif italic font-black text-2xl leading-none tracking-tight text-[#1E3A8A]">Rayyan Ali</span>
              <span className="text-[10px] font-bold uppercase tracking-[0.4em] text-amber-700">Classic School System</span>
            </div>
            <button onClick={() => setMobileMenu(false)} className="w-12 h-12 border-2 border-[#1E3A8A] flex items-center justify-center text-[#1E3A8A]">
              <X className="w-6 h-6" />
            </button>
          </div>
          <div className="flex flex-col gap-6">
            {navLinks.map((link) => (
              <a 
                key={link.name} 
                href={link.href} 
                className="text-5xl font-serif italic font-black text-[#1E3A8A] tracking-tighter hover:text-amber-700 transition-colors"
                onClick={() => setMobileMenu(false)}
              >
                {link.name}
              </a>
            ))}
          </div>
          <button className="w-full bg-[#1E3A8A] text-white py-6 font-bold uppercase tracking-widest text-sm mt-12 hover:bg-amber-700 transition-all">Submit Application →</button>
        </motion.div>
      )}

      {/* Hero */}
      <section className="relative h-[90vh] min-h-[700px] flex items-center overflow-hidden border-b-2 border-[#1E3A8A]">
        <div className="absolute inset-0">
          <img 
            src="https://images.unsplash.com/photo-1541339907198-e08759dfc3ef?q=80&w=2000&auto=format&fit=crop" 
            alt="Hero Background" 
            className="w-full h-full object-cover grayscale"
            referrerPolicy="no-referrer"
          />
          <div className="absolute inset-0 bg-[#1E3A8A]/70 mix-blend-multiply" />
          <div className="absolute inset-0 bg-gradient-to-t from-[#1E3A8A] via-transparent to-transparent opacity-60" />
        </div>

        <div className="relative z-10 max-w-7xl mx-auto px-6 w-full">
          <motion.div 
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1, ease: "easeOut" }}
            className="max-w-4xl"
          >
            <div className="inline-flex items-center gap-3 bg-amber-600 text-white px-3 py-1 mb-10">
              <span className="text-[10px] font-bold uppercase tracking-[0.3em]">Featured Spotlight</span>
            </div>
            <h1 className="text-7xl md:text-9xl font-serif italic font-black text-white leading-[0.8] tracking-tighter mb-10">
              Shaping Minds, <br />Impact Lives.
            </h1>
            <div className="flex items-center gap-6 mb-12">
              <div className="w-16 h-[2px] bg-white/40" />
              <p className="text-xl md:text-2xl text-white/80 italic font-serif">
                A legacy of academic rigor and character building.
              </p>
            </div>
            <div className="flex flex-col sm:flex-row gap-6">
              <button className="bg-white text-[#1E3A8A] px-12 py-5 rounded-none font-bold uppercase tracking-[0.2em] text-[11px] hover:bg-amber-600 hover:text-white transition-all flex items-center justify-center gap-3">
                Admissions <ArrowRight className="w-4 h-4" />
              </button>
              <button className="bg-transparent border-2 border-white/30 text-white px-12 py-5 rounded-none font-bold uppercase tracking-[0.2em] text-[11px] hover:bg-white/10 transition-all">
                The Heritage
              </button>
            </div>
          </motion.div>
        </div>

        {/* Scroll Indicator */}
        <motion.div 
          animate={{ y: [0, 10, 0] }} 
          transition={{ repeat: Infinity, duration: 2 }}
          className="absolute bottom-12 left-1/2 -translate-x-1/2 text-white/40 flex flex-col items-center gap-2"
        >
          <span className="text-[10px] uppercase font-bold tracking-widest text-amber-500">Scroll</span>
          <div className="w-0.5 h-12 bg-[#1E3A8A]" />
        </motion.div>
      </section>

      {/* Featured Stats */}
      <section className="relative z-20 -mt-16 px-6 mb-24">
        <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-0 border-2 border-[#1E3A8A] bg-white divide-x-0 lg:divide-x-2 divide-y-2 lg:divide-y-0 divide-[#1E3A8A]">
          {[
            { icon: <GraduationCap />, val: "100%", label: "Alumni Success" },
            { icon: <Clock />, val: "15+", label: "Academic Years" },
            { icon: <Users />, val: "250+", label: "Staff Members" },
            { icon: <Award />, val: "50+", label: "Regional Awards" },
          ].map((stat, i) => (
            <motion.div 
              key={i}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.1 }}
              className="p-10 flex flex-col items-center text-center group"
            >
              <div className="text-[#1E3A8A] mb-4 scale-150 transform group-hover:text-amber-700 transition-colors">
                {stat.icon}
              </div>
              <div className="text-4xl font-serif italic font-black text-[#1E3A8A] tracking-tighter">{stat.val}</div>
              <div className="text-[10px] font-bold uppercase tracking-[0.2em] text-amber-700 mt-1">{stat.label}</div>
            </motion.div>
          ))}
        </div>
      </section>

      {/* About Us */}
      <section id="about" className="py-24 overflow-hidden border-b border-[#1E3A8A]">
        <div className="max-w-7xl mx-auto px-6 grid lg:grid-cols-2 gap-20 items-center">
          <div className="relative">
            <motion.div 
              initial={{ x: -50, opacity: 0 }}
              whileInView={{ x: 0, opacity: 1 }}
              viewport={{ once: true }}
              className="relative z-10 border-2 border-[#1E3A8A] p-4 bg-white"
            >
              <img 
                src="https://images.unsplash.com/photo-1524178232363-1fb2b075b655?q=80&w=1200&auto=format&fit=crop" 
                alt="Students" 
                className="w-full aspect-[4/5] object-cover grayscale brightness-90 shadow-2xl"
                referrerPolicy="no-referrer"
              />
            </motion.div>
            
            <motion.div 
              initial={{ scale: 0.8, opacity: 0 }}
              whileInView={{ scale: 1, opacity: 1 }}
              viewport={{ once: true }}
              className="absolute -bottom-10 -right-10 bg-amber-50 p-8 border border-amber-200 z-20 max-w-[240px] shadow-xl"
            >
              <div className="text-[10px] font-bold uppercase text-amber-700 mb-3 tracking-widest">Principal's Vision</div>
              <p className="text-sm italic font-serif leading-relaxed text-[#1A1A1A]">"Education is the passport to the future, for tomorrow belongs to those who prepare for it today."</p>
            </motion.div>
          </div>
          <div>
            <SectionHeading subtitle="About Our Heritage" title="A Tradition of Excellence, A Vision for Global Progress." />
            <div className="space-y-8 text-[#1A1A1A] text-lg leading-relaxed font-sans">
              <p className="opacity-80">
                Rayyan Ali Classic School System was founded on the principles of academic rigor and character building. We bridge the gap between traditional values and modern innovation, nurturing the leaders of tomorrow with holistic care.
              </p>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-8 pt-6 border-t border-[#1E3A8A]/10">
                <div className="border-l-4 border-amber-600 pl-6">
                  <h4 className="font-serif italic text-xl text-[#1E3A8A] mb-1">Expert Faculty</h4>
                  <p className="text-xs uppercase tracking-widest font-bold opacity-60">Success via Mentorship</p>
                </div>
                <div className="border-l-4 border-[#1E3A8A] pl-6">
                  <h4 className="font-serif italic text-xl text-[#1E3A8A] mb-1">Global Standards</h4>
                  <p className="text-xs uppercase tracking-widest font-bold opacity-60">Balanced Programs</p>
                </div>
              </div>
              <div className="pt-8">
                <button className="bg-[#1E3A8A] text-white px-10 py-4 font-bold uppercase tracking-widest text-[10px] hover:bg-amber-700 transition-all">
                  Read Our Full Story
                </button>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Programs */}
      <section id="courses" className="py-24 bg-white relative">
        <div className="max-w-7xl mx-auto px-6">
          <SectionHeading subtitle="Academic Pathways" title="Our Educational Programs" centered />
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-0 border-2 border-[#1E3A8A] divide-x-0 md:divide-x-2 divide-y-2 md:divide-y-0 divide-[#1E3A8A]">
            {coursesData.map((course, i) => (
              <motion.div 
                key={course.id}
                initial={{ opacity: 0 }}
                whileInView={{ opacity: 1 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1 }}
                className="group p-12 bg-white hover:bg-amber-50 transition-all duration-300"
              >
                <div className="text-amber-700 mb-8 transform group-hover:scale-110 transition-transform">
                  {course.icon}
                </div>
                <h3 className="text-2xl font-serif italic font-black text-[#1E3A8A] mb-4 tracking-tight">{course.title}</h3>
                <p className="text-slate-600 leading-relaxed mb-8 text-[13px] font-medium">
                  {course.description}
                </p>
                <a href="#" className="inline-flex items-center gap-2 font-bold uppercase text-[10px] tracking-widest text-amber-700 border-b border-amber-700 pb-1">
                  View Syllabus <ArrowRight className="w-3 h-3" />
                </a>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Admissions */}
      <section id="admissions" className="py-32 bg-[#1E3A8A] relative overflow-hidden border-y-[12px] border-double border-white/20">
        <div className="max-w-7xl mx-auto px-6 relative z-10 flex flex-col lg:flex-row items-center gap-24">
          <div className="lg:w-1/2">
            <div className="bg-amber-600 text-white px-3 py-1 text-[10px] font-bold uppercase tracking-widest inline-block mb-8">Limited Seats Available</div>
            <h2 className="text-6xl md:text-8xl font-serif italic font-black text-white leading-[0.8] tracking-tighter mb-10">
              Join the <br />Legacy today.
            </h2>
            <p className="text-blue-100 text-xl font-serif italic leading-relaxed mb-12 opacity-80">
              Admissions for Session 2024 are officially open. We evaluate each student based on character, potential, and passion.
            </p>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-8 text-white/90">
              {["O Levels / A Levels", "Matriculation", "IB Diploma", "Pre-School Wing"].map((item, i) => (
                <div key={i} className="flex items-center gap-3 font-bold text-[11px] uppercase tracking-widest border-b border-white/20 pb-4">
                  <CheckCircle2 className="w-4 h-4 text-amber-500" />
                  {item}
                </div>
              ))}
            </div>
          </div>
          <div className="lg:w-1/2 w-full">
            <div className="bg-[#FDFCF8] p-12 shadow-2xl border-4 border-[#1E3A8A] relative">
              <div className="absolute -top-4 -left-4 bg-amber-600 text-white px-6 py-2 text-[11px] font-bold uppercase tracking-widest">Apply Now</div>
              <h3 className="text-3xl font-serif italic font-black text-[#1E3A8A] mb-8">Admissions Desk</h3>
              <form className="space-y-6">
                <input placeholder="Student Name" type="text" className="w-full px-0 py-4 bg-transparent border-b-2 border-slate-200 focus:border-[#1E3A8A] focus:outline-none transition-all font-bold placeholder:text-slate-300" />
                <input placeholder="WhatsApp/Phone" type="tel" className="w-full px-0 py-4 bg-transparent border-b-2 border-slate-200 focus:border-[#1E3A8A] focus:outline-none transition-all font-bold placeholder:text-slate-300" />
                <select className="w-full px-0 py-4 bg-transparent border-b-2 border-slate-200 focus:border-[#1E3A8A] focus:outline-none transition-all font-bold cursor-pointer text-slate-800">
                  <option>Select Program</option>
                  <option>Secondary Wing</option>
                  <option>Cambridge International</option>
                  <option>Junior Campus</option>
                </select>
                <button className="w-full bg-[#1E3A8A] text-white py-6 font-bold uppercase tracking-widest text-[11px] mt-6 hover:bg-amber-700 transition-all shadow-xl">Submit Application →</button>
              </form>
            </div>
          </div>
        </div>
      </section>

      {/* Campuses */}
      <section id="campuses" className="py-24 bg-white relative">
        <div className="max-w-7xl mx-auto px-6">
          <SectionHeading subtitle="Presence" title="Our Campuses Network" centered />
          <div className="grid md:grid-cols-2 gap-0 border-2 border-[#1E3A8A] divide-x-0 md:divide-x-2 divide-[#1E3A8A]">
            {campusesData.map((campus, i) => (
              <motion.div 
                key={campus.id}
                className="group relative flex flex-col bg-white"
              >
                <div className="h-80 overflow-hidden relative">
                  <img src={campus.image} className="w-full h-full object-cover grayscale transition-all duration-700 group-hover:grayscale-0 group-hover:scale-110" alt={campus.name} referrerPolicy="no-referrer" />
                  <div className="absolute inset-0 bg-[#1E3A8A]/30 opacity-60" />
                  <div className="absolute top-6 left-6 bg-white px-4 py-1 text-[9px] font-bold uppercase tracking-widest border border-[#1E3A8A] text-[#1E3A8A]">
                    {campus.location}
                  </div>
                </div>
                <div className="p-10 flex flex-col items-center text-center">
                  <h3 className="text-2xl font-serif italic font-black text-[#1E3A8A] mb-4">{campus.name}</h3>
                  <p className="text-slate-500 text-xs font-medium leading-relaxed mb-8 opacity-80">{campus.description}</p>
                  <button className="text-[10px] font-bold uppercase tracking-widest text-amber-700 underline underline-offset-8 decoration-2 hover:text-[#1E3A8A] hover:decoration-amber-700 transition-all">Visit Office →</button>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>
      {/* News Feed */}
      <section id="news" className="py-24 bg-[#FDFCF8] border-t-2 border-[#1E3A8A]">
        <div className="max-w-7xl mx-auto px-6">
          <div className="flex flex-col md:flex-row md:items-end justify-between mb-16 border-b border-[#1E3A8A]/20 pb-8">
            <SectionHeading subtitle="Latest Chronicles" title="School Updates" />
            <button className="text-[11px] font-bold uppercase tracking-widest text-[#1E3A8A] italic font-serif border-b-2 border-amber-600 pb-2 hover:text-amber-700 transition-all">View All Archives</button>
          </div>
          <div className="grid md:grid-cols-3 divide-x-0 md:divide-x border-[#1E3A8A]/20 gap-y-12">
            {newsData.map((news, i) => (
              <motion.article 
                key={news.id}
                className="px-0 md:px-10 first:pl-0 last:pr-0 group"
              >
                <div className="mb-6 flex items-center gap-4">
                  <span className="text-amber-700 font-bold uppercase tracking-widest text-[9px]">{news.category}</span>
                  <div className="flex-1 h-[1px] bg-slate-200" />
                  <time className="text-[9px] opacity-40 font-bold uppercase tracking-widest">{news.date}</time>
                </div>
                <h3 className="text-3xl font-serif italic font-black text-[#1E3A8A] mb-6 leading-[1.1] hover:text-amber-700 transition-colors cursor-pointer">{news.title}</h3>
                <p className="text-slate-600 text-sm leading-relaxed mb-8 opacity-80">{news.excerpt}</p>
                <a href="#" className="inline-flex items-center gap-3 text-[10px] font-bold uppercase tracking-widest text-amber-700 underline underline-offset-4">
                  Read Full Story →
                </a>
              </motion.article>
            ))}
          </div>
        </div>
      </section>

      {/* Gallery */}
      <section id="gallery" className="py-24 bg-white border-y-2 border-[#1E3A8A]">
        <div className="max-w-7xl mx-auto px-6">
          <SectionHeading subtitle="Visual Heritage" title="Memories Captured" centered />
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-2 border-4 border-[#1E3A8A] p-2 bg-[#FDFCF8]">
            {galleryImages.map((src, i) => (
              <motion.div 
                key={i}
                className={`group relative overflow-hidden h-64 grayscale hover:grayscale-0 transition-all duration-700 ${i === 0 ? "lg:col-span-2 lg:row-span-2 lg:h-[520px]" : ""}`}
              >
                <img 
                  src={src} 
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-1000" 
                  alt="Gallery" 
                  referrerPolicy="no-referrer"
                />
                <div className="absolute inset-0 bg-[#1E3A8A]/20 opacity-0 group-hover:opacity-100 transition-all flex items-center justify-center">
                  <div className="w-12 h-12 bg-white flex items-center justify-center text-[#1E3A8A]">
                    <Search className="w-6 h-6" />
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
          <p className="text-[10px] mt-6 italic font-serif opacity-60 text-right underline decoration-amber-600 decoration-2 underline-offset-4 cursor-pointer">View full digital archive →</p>
        </div>
      </section>

      {/* Contact */}
      <section id="contact" className="py-24 bg-[#FDFCF8]">
        <div className="max-w-7xl mx-auto px-6">
          <div className="grid lg:grid-cols-12 gap-20 items-stretch">
            <div className="lg:col-span-5 flex flex-col justify-between py-6">
              <div>
                <SectionHeading subtitle="Directory" title="Contact Desk" />
                <div className="space-y-12">
                  {[
                    { title: "Admission Office", info: "+92 (42) 3578-8888", sub: "Admissions helpdesk (8am-4pm)" },
                    { title: "Email Correspondence", info: "info@rayyanaliedu.com", sub: "General Academic Inquiries" },
                    { title: "Regional Campus", info: "78 Gulberg III, Main Blvd Lahore", sub: "Visit our Secretariat" },
                  ].map((item, i) => (
                    <div key={i} className="border-l-2 border-[#1E3A8A] pl-8">
                      <h4 className="text-[10px] font-bold text-amber-700 uppercase tracking-widest mb-2">{item.title}</h4>
                      <p className="text-2xl font-serif italic font-black text-[#1E3A8A] leading-none mb-2">{item.info}</p>
                      <p className="text-xs opacity-50 font-medium">{item.sub}</p>
                    </div>
                  ))}
                </div>
              </div>
              <div className="flex gap-4 mt-16 pt-8 border-t border-[#1E3A8A]/10">
                {[<Facebook />, <Instagram />, <Twitter />].map((icon, i) => (
                  <a key={i} href="#" className="w-12 h-12 border border-[#1E3A8A] text-[#1E3A8A] flex items-center justify-center hover:bg-[#1E3A8A] hover:text-white transition-all">
                    {icon}
                  </a>
                ))}
              </div>
            </div>
            
            <div className="lg:col-span-7 bg-[#1E3A8A] p-12 text-white relative flex flex-col justify-center">
              <div className="mb-10">
                <h3 className="text-4xl font-serif italic font-black mb-4">Inquiry Messenger</h3>
                <p className="text-blue-200 text-sm font-serif italic">Dedicated support for parents and alumni.</p>
              </div>
              <form className="space-y-8">
                <div className="grid sm:grid-cols-2 gap-8">
                  <input placeholder="Full Name" type="text" className="w-full px-0 py-4 bg-transparent border-b border-white/20 focus:border-amber-500 focus:outline-none transition-all font-bold placeholder:text-white/30" />
                  <input placeholder="Email Address" type="email" className="w-full px-0 py-4 bg-transparent border-b border-white/20 focus:border-amber-500 focus:outline-none transition-all font-bold placeholder:text-white/30" />
                </div>
                <input placeholder="Subject Of Interest" type="text" className="w-full px-0 py-4 bg-transparent border-b border-white/20 focus:border-amber-500 focus:outline-none transition-all font-bold placeholder:text-white/30" />
                <textarea placeholder="Message Details..." rows={3} className="w-full px-0 py-4 bg-transparent border-b border-white/20 focus:border-amber-500 focus:outline-none transition-all font-bold placeholder:text-white/30 resize-none"></textarea>
                <button className="bg-amber-600 text-white px-12 py-5 font-bold uppercase tracking-widest text-[11px] hover:bg-white hover:text-[#1E3A8A] transition-all">Transmit Message →</button>
              </form>
            </div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-[#1E3A8A] text-white py-16 border-t-[12px] border-double border-white/10">
        <div className="max-w-7xl mx-auto px-6">
          <div className="flex flex-col md:flex-row justify-between items-center gap-10 opacity-60 text-[9px] uppercase tracking-[0.3em] font-bold">
            <div>© 2024 Rayyan Ali Classic School System. All Heritage Protected.</div>
            <div className="flex gap-10">
              <a href="#" className="hover:text-amber-500 transition-colors">Staff Login</a>
              <a href="#" className="hover:text-amber-500 transition-colors">Alumni Portal</a>
              <a href="#" className="hover:text-amber-500 transition-colors">Privacy Policy</a>
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
}
