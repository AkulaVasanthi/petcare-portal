import React from "react";
import { PET_CATEGORIES, MOCK_TESTIMONIALS, MOCK_STATS } from "../data";
import { PetCategory, Language } from "../types";
import { UI_TRANSLATIONS } from "./LanguageSelector";
import {
  Sparkles,
  Stethoscope,
  ShoppingBag,
  AlertTriangle,
  BookOpen,
  Camera,
  Heart,
  Truck,
  ShieldCheck,
  ChevronRight,
  Smile,
  ArrowRight
} from "lucide-react";

interface Props {
  onNavigate: (tab: string) => void;
  language: Language;
  onOpenAuth: () => void;
  user: any;
}

export const HomeView: React.FC<Props> = ({ onNavigate, language, onOpenAuth, user }) => {
  const t = UI_TRANSLATIONS[language];

  // Map category name to descriptive background/icons for a premium look
  const categoryStyles: Record<PetCategory, { bg: string; border: string; text: string; image: string }> = {
    Dog: {
      bg: "from-amber-50 to-amber-100/50 dark:from-amber-950/20 dark:to-amber-900/10",
      border: "border-amber-100 dark:border-amber-900/30",
      text: "text-amber-700 dark:text-amber-400",
      image: "https://images.unsplash.com/photo-1543466835-00a7907e9de1?w=200&auto=format&fit=crop&q=60"
    },
    Cat: {
      bg: "from-blue-50 to-blue-100/50 dark:from-blue-950/20 dark:to-blue-900/10",
      border: "border-blue-100 dark:border-blue-900/30",
      text: "text-blue-700 dark:text-blue-400",
      image: "https://images.unsplash.com/photo-1514888286974-6c03e2ca1dba?w=200&auto=format&fit=crop&q=60"
    },
    Bird: {
      bg: "from-sky-50 to-sky-100/50 dark:from-sky-950/20 dark:to-sky-900/10",
      border: "border-sky-100 dark:border-sky-900/30",
      text: "text-sky-700 dark:text-sky-400",
      image: "https://images.unsplash.com/photo-1452570053594-1b985d6ea890?w=200&auto=format&fit=crop&q=60"
    },
    Rabbit: {
      bg: "from-rose-50 to-rose-100/50 dark:from-rose-950/20 dark:to-rose-900/10",
      border: "border-rose-100 dark:border-rose-900/30",
      text: "text-rose-700 dark:text-rose-400",
      image: "https://images.unsplash.com/photo-1585110396000-c9ffd4e4b308?w=200&auto=format&fit=crop&q=60"
    },
    Fish: {
      bg: "from-cyan-50 to-cyan-100/50 dark:from-cyan-950/20 dark:to-cyan-900/10",
      border: "border-cyan-100 dark:border-cyan-900/30",
      text: "text-cyan-700 dark:text-cyan-400",
      image: "https://images.unsplash.com/photo-1522069169874-c58ec4b76be5?w=200&auto=format&fit=crop&q=60"
    },
    Horse: {
      bg: "from-orange-50 to-orange-100/50 dark:from-orange-950/20 dark:to-orange-900/10",
      border: "border-orange-100 dark:border-orange-900/30",
      text: "text-orange-700 dark:text-orange-400",
      image: "https://images.unsplash.com/photo-1553284965-83fd3e82fa5a?w=200&auto=format&fit=crop&q=60"
    },
    Reptile: {
      bg: "from-emerald-50 to-emerald-100/50 dark:from-emerald-950/20 dark:to-emerald-900/10",
      border: "border-emerald-100 dark:border-emerald-900/30",
      text: "text-emerald-700 dark:text-emerald-400",
      image: "https://images.unsplash.com/photo-1504450758481-7338eba7524a?w=200&auto=format&fit=crop&q=60"
    },
    "Exotic Pets": {
      bg: "from-purple-50 to-purple-100/50 dark:from-purple-950/20 dark:to-purple-900/10",
      border: "border-purple-100 dark:border-purple-900/30",
      text: "text-purple-700 dark:text-purple-400",
      image: "https://images.unsplash.com/photo-1548247416-ec66f4900b2e?w=200&auto=format&fit=crop&q=60"
    },
    "Farm Animals": {
      bg: "from-lime-50 to-lime-100/50 dark:from-lime-950/20 dark:to-lime-900/10",
      border: "border-lime-100 dark:border-lime-900/30",
      text: "text-lime-700 dark:text-lime-400",
      image: "https://images.unsplash.com/photo-1570042225831-d98fa7577f1e?w=200&auto=format&fit=crop&q=60"
    },
    "Small Mammals": {
      bg: "from-fuchsia-50 to-fuchsia-100/50 dark:from-fuchsia-950/20 dark:to-fuchsia-900/10",
      border: "border-fuchsia-100 dark:border-fuchsia-900/30",
      text: "text-fuchsia-700 dark:text-fuchsia-400",
      image: "https://images.unsplash.com/photo-1425082661705-1834bfd09dca?w=200&auto=format&fit=crop&q=60"
    }
  };

  const featuresList = [
    {
      id: "ai-assistant",
      title: "Online AI Assistant",
      desc: "Instantly chat with PetCare AI for health, vaccinations, diet, and training support.",
      icon: <Sparkles className="w-5 h-5 text-emerald-500" />,
      color: "border-emerald-100 dark:border-emerald-950"
    },
    {
      id: "consultations",
      title: "Tele-Vet consultations",
      desc: "Connect 24/7 with general veterinarians and specialists via video, audio, or chat.",
      icon: <Stethoscope className="w-5 h-5 text-blue-500" />,
      color: "border-blue-100 dark:border-blue-950"
    },
    {
      id: "marketplace",
      title: "Pet Marketplace",
      desc: "Shop food, toys, accessories, and prescription medicines with same-day shipping.",
      icon: <ShoppingBag className="w-5 h-5 text-amber-500" />,
      color: "border-amber-100 dark:border-amber-950"
    },
    {
      id: "ai-assistant", // Navigates to AI Breed Identification
      title: "Breed Scanner",
      desc: "Upload any pet photograph and instantly detect breed, lifespan, and care plans.",
      icon: <Camera className="w-5 h-5 text-purple-500" />,
      color: "border-purple-100 dark:border-purple-950"
    },
    {
      id: "my-pets",
      title: "Health Tracking & Profiles",
      desc: "Store vaccination dates, medical records, allergies, and weight log charts.",
      icon: <Heart className="w-5 h-5 text-rose-500" />,
      color: "border-rose-100 dark:border-rose-950"
    },
    {
      id: "education",
      title: "Education Center",
      desc: "Access beginner and advanced articles, and search our rich pet breed library.",
      icon: <BookOpen className="w-5 h-5 text-cyan-500" />,
      color: "border-cyan-100 dark:border-cyan-950"
    }
  ];

  return (
    <div className="space-y-16 py-4" id="home-view-container">
      {/* 1. Hero Section */}
      <section className="relative overflow-hidden rounded-3xl bg-slate-900 text-white p-8 md:p-12 lg:p-16" id="home-hero">
        {/* Background Gradients */}
        <div className="absolute top-0 right-0 w-80 h-80 bg-emerald-500/20 rounded-full blur-3xl -mr-16 -mt-16 pointer-events-none"></div>
        <div className="absolute bottom-0 left-0 w-80 h-80 bg-teal-500/10 rounded-full blur-3xl -ml-16 -mb-16 pointer-events-none"></div>

        <div className="max-w-3xl relative z-10 space-y-6">
          <div className="inline-flex items-center space-x-2 bg-emerald-500/10 border border-emerald-500/20 px-3.5 py-1.5 rounded-full text-emerald-400 text-xs font-semibold">
            <Sparkles className="w-4 h-4 animate-spin-slow" />
            <span>AI-Powered Comprehensive Care Ecosystem</span>
          </div>

          <h1 className="text-4xl md:text-5xl lg:text-6xl font-extrabold font-display leading-tight tracking-tight">
            {t.tagline}
          </h1>

          <p className="text-slate-300 text-base md:text-lg max-w-2xl font-light">
            {t.subheadline}
          </p>

          <div className="flex flex-wrap gap-4 pt-4">
            <button
              onClick={() => onNavigate("ai-assistant")}
              className="px-6 py-3.5 bg-emerald-500 hover:bg-emerald-600 text-white font-semibold text-sm rounded-2xl shadow-lg shadow-emerald-500/20 active:scale-[0.98] transition-all flex items-center space-x-2"
              id="hero-ask-ai-btn"
            >
              <Sparkles className="w-4.5 h-4.5" />
              <span>{t.askAi}</span>
            </button>

            <button
              onClick={() => onNavigate("consultations")}
              className="px-6 py-3.5 bg-slate-800 hover:bg-slate-700 border border-slate-700 hover:border-slate-600 text-white font-semibold text-sm rounded-2xl active:scale-[0.98] transition-all flex items-center space-x-2"
              id="hero-consult-doc-btn"
            >
              <Stethoscope className="w-4.5 h-4.5 text-emerald-400" />
              <span>{t.consultDoctor}</span>
            </button>

            <button
              onClick={() => onNavigate("marketplace")}
              className="px-6 py-3.5 bg-slate-800 hover:bg-slate-700 border border-slate-700 hover:border-slate-600 text-white font-semibold text-sm rounded-2xl active:scale-[0.98] transition-all flex items-center space-x-2"
              id="hero-shop-btn"
            >
              <ShoppingBag className="w-4.5 h-4.5 text-amber-400" />
              <span>{t.shopNow}</span>
            </button>

            <button
              onClick={() => onNavigate("education")}
              className="px-6 py-3.5 bg-slate-800 hover:bg-slate-700 border border-slate-700 hover:border-slate-600 text-white font-semibold text-sm rounded-2xl active:scale-[0.98] transition-all flex items-center space-x-2"
              id="hero-education-btn"
            >
              <BookOpen className="w-4.5 h-4.5 text-cyan-400" />
              <span>{t.exploreGuides}</span>
            </button>
          </div>
        </div>
      </section>

      {/* Promo banner for free consultation */}
      <section className="bg-gradient-to-r from-amber-500 to-orange-500 rounded-3xl p-6 md:p-8 text-white relative shadow-xl overflow-hidden" id="home-promo-banner">
        <div className="absolute right-0 bottom-0 top-0 w-1/3 opacity-10 bg-[radial-gradient(circle_at_center,white_0%,transparent_100%)] pointer-events-none"></div>
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-6 relative z-10">
          <div className="space-y-2">
            <span className="bg-white/20 text-white font-semibold text-[10px] uppercase tracking-widest py-1 px-3 rounded-full">New User Offer</span>
            <h2 className="text-2xl md:text-3xl font-extrabold font-display">First Veterinary Consultation is 100% FREE!</h2>
            <p className="text-amber-50 text-xs md:text-sm max-w-xl">Book online via video or text with top board-certified veterinarians. Safe, premium, and zero payment required.</p>
          </div>
          <button
            onClick={() => onNavigate("consultations")}
            className="self-start md:self-auto px-6 py-3 bg-white text-orange-600 hover:bg-orange-50 font-bold text-sm rounded-xl transition-colors shadow-md flex items-center space-x-2"
            id="promo-claim-btn"
          >
            <span>Claim Free Consult</span>
            <ArrowRight className="w-4 h-4" />
          </button>
        </div>
      </section>

      {/* 2. Pet Categories Section */}
      <section className="space-y-6" id="home-categories">
        <div className="flex flex-col md:flex-row justify-between md:items-end gap-2">
          <div className="space-y-1">
            <h2 className="text-2xl md:text-3xl font-bold font-display text-slate-900 dark:text-white">Supported Pet Categories</h2>
            <p className="text-slate-500 dark:text-slate-400 text-sm">We provide tailored diet schedules, breed scanners, and expert veterinary aid for all classes of pets.</p>
          </div>
        </div>

        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-5 gap-4" id="categories-grid">
          {PET_CATEGORIES.map((category) => {
            const style = categoryStyles[category] || {
              bg: "from-slate-50 to-slate-100 dark:from-slate-800 dark:to-slate-700",
              border: "border-slate-100 dark:border-slate-800",
              text: "text-slate-800 dark:text-slate-200",
              image: ""
            };
            return (
              <div
                key={category}
                onClick={() => onNavigate("ai-assistant")}
                className={`group cursor-pointer rounded-2xl border ${style.border} p-3 text-center bg-gradient-to-b ${style.bg} hover:shadow-lg transition-all duration-300 relative overflow-hidden`}
              >
                <div className="w-16 h-16 rounded-full mx-auto mb-3 overflow-hidden border border-white/50 shadow-xs relative">
                  <img
                    src={style.image}
                    alt={category}
                    referrerPolicy="no-referrer"
                    className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-300"
                  />
                </div>
                <h3 className={`font-semibold text-sm ${style.text}`}>{category}</h3>
                <span className="text-[10px] text-slate-400 block mt-1">Get AI Guide</span>
              </div>
            );
          })}
        </div>
      </section>

      {/* 3. Features Grid */}
      <section className="space-y-8" id="home-features">
        <div className="text-center max-w-xl mx-auto space-y-2">
          <h2 className="text-2xl md:text-3xl font-bold font-display text-slate-900 dark:text-white">Everything Your Pet Needs, In One App</h2>
          <p className="text-slate-500 dark:text-slate-400 text-sm">A centralized, high-fidelity veterinary care ecosystem combining modern web capabilities with intelligent deep models.</p>
        </div>

        <div className="grid md:grid-cols-3 gap-6" id="features-grid">
          {featuresList.map((f, i) => (
            <div
              key={i}
              onClick={() => onNavigate(f.id)}
              className={`p-6 bg-white dark:bg-slate-900 border ${f.color} rounded-3xl hover:shadow-md cursor-pointer group hover:-translate-y-1 transition-all duration-200`}
            >
              <div className="p-3 bg-slate-50 dark:bg-slate-800 w-12 h-12 rounded-2xl flex items-center justify-center mb-4 group-hover:scale-110 transition-transform">
                {f.icon}
              </div>
              <h3 className="text-base font-bold font-display text-slate-900 dark:text-white mb-2 flex items-center justify-between">
                <span>{f.title}</span>
                <ChevronRight className="w-4 h-4 text-slate-400 group-hover:text-emerald-500 transition-colors" />
              </h3>
              <p className="text-slate-500 dark:text-slate-400 text-xs leading-relaxed">{f.desc}</p>
            </div>
          ))}
        </div>
      </section>

      {/* 4. Statistics Banner */}
      <section className="bg-slate-50 dark:bg-slate-900 rounded-3xl border border-slate-100 dark:border-slate-800 p-8" id="home-stats">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-6 text-center">
          {MOCK_STATS.map((stat, i) => (
            <div key={i} className="space-y-2">
              <div className="text-2xl md:text-3xl lg:text-4xl font-extrabold font-display text-emerald-500">{stat.value}</div>
              <div className="text-xs text-slate-500 dark:text-slate-400 uppercase tracking-wider font-semibold">{stat.label}</div>
            </div>
          ))}
        </div>
      </section>

      {/* 5. Testimonials Section */}
      <section className="space-y-8 animate-fade-in" id="home-testimonials">
        <div className="text-center max-w-xl mx-auto space-y-2">
          <h2 className="text-2xl md:text-3xl font-bold font-display text-slate-900 dark:text-white">Trusted by Loving Pet Owners</h2>
          <p className="text-slate-500 dark:text-slate-400 text-sm">Read real-life testimonials about how our AI assistant and lightning medicine delivery keep beloved companions safe.</p>
        </div>

        <div className="grid md:grid-cols-3 gap-6" id="testimonials-grid">
          {MOCK_TESTIMONIALS.map((t, i) => (
            <div key={i} className="p-6 bg-slate-50 dark:bg-slate-900 rounded-3xl border border-slate-100 dark:border-slate-800 flex flex-col justify-between space-y-4">
              <p className="text-slate-600 dark:text-slate-300 text-xs italic leading-relaxed">"{t.quote}"</p>
              <div className="flex items-center space-x-3">
                <img
                  src={t.avatar}
                  alt={t.author}
                  referrerPolicy="no-referrer"
                  className="w-10 h-10 rounded-full object-cover border border-slate-200"
                />
                <div>
                  <h4 className="text-xs font-bold text-slate-800 dark:text-white">{t.author}</h4>
                  <span className="text-[10px] text-emerald-500 font-semibold">{t.pet}</span>
                </div>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Security & Delivery Accents */}
      <section className="grid md:grid-cols-3 gap-4" id="delivery-accents">
        <div className="flex items-center space-x-3 p-4 bg-emerald-500/5 rounded-2xl border border-emerald-500/10">
          <Truck className="w-5 h-5 text-emerald-500 flex-shrink-0" />
          <div>
            <h4 className="text-xs font-bold text-slate-900 dark:text-white">24/7 Same-Day Delivery</h4>
            <p className="text-[10px] text-slate-500 dark:text-slate-400">Emergency medicine delivered within 3 hours.</p>
          </div>
        </div>
        <div className="flex items-center space-x-3 p-4 bg-emerald-500/5 rounded-2xl border border-emerald-500/10">
          <ShieldCheck className="w-5 h-5 text-emerald-500 flex-shrink-0" />
          <div>
            <h4 className="text-xs font-bold text-slate-900 dark:text-white">100% Certified Doctors</h4>
            <p className="text-[10px] text-slate-500 dark:text-slate-400">Verified degrees, registrations & specialization reviews.</p>
          </div>
        </div>
        <div className="flex items-center space-x-3 p-4 bg-emerald-500/5 rounded-2xl border border-emerald-500/10">
          <Smile className="w-5 h-5 text-emerald-500 flex-shrink-0" />
          <div>
            <h4 className="text-xs font-bold text-slate-900 dark:text-white">Dedicated Patient Desk</h4>
            <p className="text-[10px] text-slate-500 dark:text-slate-400">Customer care live chat always available for shipping updates.</p>
          </div>
        </div>
      </section>
    </div>
  );
};
