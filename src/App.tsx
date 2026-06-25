import React, { useState, useEffect } from "react";
import { Language, User } from "./types";
import { UI_TRANSLATIONS, LanguageSelector } from "./components/LanguageSelector";
import { AuthModal } from "./components/AuthModal";
import { HomeView } from "./components/HomeView";
import { AiAssistantView } from "./components/AiAssistantView";
import { ConsultationView } from "./components/ConsultationView";
import { MarketplaceView } from "./components/MarketplaceView";
import { PetsDashboardView } from "./components/PetsDashboardView";
import { EmergencyView } from "./components/EmergencyView";
import { EducationView } from "./components/EducationView";
import { AdminDashboardView } from "./components/AdminDashboardView";
import {
  Heart,
  Sun,
  Moon,
  Sparkles,
  Stethoscope,
  ShoppingBag,
  Activity,
  BookOpen,
  AlertTriangle,
  UserCheck,
  LogOut,
  Sparkle
} from "lucide-react";

export default function App() {
  // Navigation & Preferences state
  const [currentTab, setCurrentTab] = useState<string>("home");
  const [language, setLanguage] = useState<Language>("English");
  const [darkMode, setDarkMode] = useState<boolean>(false);

  // Authentication states
  const [isAuthOpen, setIsAuthOpen] = useState<boolean>(false);
  const [user, setUser] = useState<User | null>(null);

  const t = UI_TRANSLATIONS[language];

  // Apply dark mode class to document element
  useEffect(() => {
    const root = window.document.documentElement;
    if (darkMode) {
      root.classList.add("dark");
    } else {
      root.classList.remove("dark");
    }
  }, [darkMode]);

  // Try to load any existing logged-in session from localStorage
  useEffect(() => {
    const storedUser = localStorage.getItem("petcare_user");
    if (storedUser) {
      try {
        setUser(JSON.parse(storedUser));
      } catch (e) {
        console.error("Failed to parse stored user", e);
      }
    }
  }, []);

  const handleLoginSuccess = (loggedInUser: User) => {
    setUser(loggedInUser);
    localStorage.setItem("petcare_user", JSON.stringify(loggedInUser));
  };

  const handleLogout = () => {
    setUser(null);
    localStorage.removeItem("petcare_user");
    setCurrentTab("home");
  };

  // Navigates directly and scrolls to top smoothly
  const handleNavigate = (tab: string) => {
    setCurrentTab(tab);
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  return (
    <div className="min-h-screen bg-slate-50 dark:bg-slate-950 font-sans transition-colors duration-300 flex flex-col justify-between">
      
      {/* HEADER BAR */}
      <header className="sticky top-0 z-40 bg-white/80 dark:bg-slate-900/80 backdrop-blur-md border-b border-slate-100 dark:border-slate-800" id="main-header">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between">
          
          {/* Brand Logo */}
          <div
            onClick={() => handleNavigate("home")}
            className="flex items-center space-x-2.5 cursor-pointer group"
            id="brand-logo"
          >
            <div className="p-2 bg-emerald-500 rounded-xl group-hover:rotate-12 transition-transform">
              <Heart className="w-5 h-5 text-white fill-white" />
            </div>
            <div>
              <span className="text-lg font-black font-display tracking-tight text-slate-900 dark:text-white">
                {t.brandName}
              </span>
              <span className="text-[10px] text-emerald-500 block font-bold tracking-wider -mt-1 font-display">ECOSYSTEM</span>
            </div>
          </div>

          {/* Desktop Navigation Links */}
          <nav className="hidden lg:flex items-center space-x-1 text-xs font-bold text-slate-600 dark:text-slate-300" id="main-nav">
            <button
              onClick={() => handleNavigate("home")}
              id="nav-home"
              className={`px-3 py-2 rounded-xl transition-all ${
                currentTab === "home" ? "text-emerald-500 bg-emerald-500/5" : "hover:text-emerald-500 hover:bg-slate-50 dark:hover:bg-slate-800/50"
              }`}
            >
              {t.home}
            </button>

            <button
              onClick={() => handleNavigate("ai-assistant")}
              id="nav-ai"
              className={`px-3 py-2 rounded-xl transition-all flex items-center space-x-1 ${
                currentTab === "ai-assistant" ? "text-emerald-500 bg-emerald-500/5" : "hover:text-emerald-500 hover:bg-slate-50 dark:hover:bg-slate-800/50"
              }`}
            >
              <Sparkles className="w-3.5 h-3.5 animate-pulse" />
              <span>{t.aiAssistant}</span>
            </button>

            <button
              onClick={() => handleNavigate("consultations")}
              id="nav-consultations"
              className={`px-3 py-2 rounded-xl transition-all flex items-center space-x-1 ${
                currentTab === "consultations" ? "text-emerald-500 bg-emerald-500/5" : "hover:text-emerald-500 hover:bg-slate-50 dark:hover:bg-slate-800/50"
              }`}
            >
              <Stethoscope className="w-3.5 h-3.5" />
              <span>{t.consultations}</span>
            </button>

            <button
              onClick={() => handleNavigate("marketplace")}
              id="nav-marketplace"
              className={`px-3 py-2 rounded-xl transition-all flex items-center space-x-1 ${
                currentTab === "marketplace" ? "text-emerald-500 bg-emerald-500/5" : "hover:text-emerald-500 hover:bg-slate-50 dark:hover:bg-slate-800/50"
              }`}
            >
              <ShoppingBag className="w-3.5 h-3.5" />
              <span>{t.marketplace}</span>
            </button>

            <button
              onClick={() => handleNavigate("my-pets")}
              id="nav-pets"
              className={`px-3 py-2 rounded-xl transition-all flex items-center space-x-1 ${
                currentTab === "my-pets" ? "text-emerald-500 bg-emerald-500/5" : "hover:text-emerald-500 hover:bg-slate-50 dark:hover:bg-slate-800/50"
              }`}
            >
              <Activity className="w-3.5 h-3.5" />
              <span>{t.myPets}</span>
            </button>

            <button
              onClick={() => handleNavigate("education")}
              id="nav-education"
              className={`px-3 py-2 rounded-xl transition-all flex items-center space-x-1 ${
                currentTab === "education" ? "text-emerald-500 bg-emerald-500/5" : "hover:text-emerald-500 hover:bg-slate-50 dark:hover:bg-slate-800/50"
              }`}
            >
              <BookOpen className="w-3.5 h-3.5" />
              <span>{t.education}</span>
            </button>

            {user && user.role === "admin" && (
              <button
                onClick={() => handleNavigate("admin")}
                id="nav-admin"
                className={`px-3 py-2 rounded-xl text-purple-600 dark:text-purple-400 bg-purple-500/5 transition-all ${
                  currentTab === "admin" ? "ring-2 ring-purple-300" : ""
                }`}
              >
                {t.admin}
              </button>
            )}

            {/* Glowing Emergency Button */}
            <button
              onClick={() => handleNavigate("emergency")}
              id="nav-emergency"
              className={`ml-2 px-3.5 py-1.5 rounded-xl font-black uppercase text-[10px] tracking-wider transition-all flex items-center space-x-1 ${
                currentTab === "emergency"
                  ? "bg-red-600 text-white shadow-lg shadow-red-500/20"
                  : "bg-red-500/10 text-red-500 hover:bg-red-500 hover:text-white"
              }`}
            >
              <AlertTriangle className="w-3.5 h-3.5 animate-bounce" />
              <span>{t.emergency}</span>
            </button>
          </nav>

          {/* Right Side preferences & Auth */}
          <div className="flex items-center space-x-3" id="header-right-utils">
            {/* Multi Language Selector */}
            <LanguageSelector currentLanguage={language} onLanguageChange={setLanguage} />

            {/* Dark Mode toggle */}
            <button
              onClick={() => setDarkMode(!darkMode)}
              id="theme-toggle-btn"
              className="p-2 rounded-lg bg-slate-100 hover:bg-slate-200 dark:bg-slate-800 dark:hover:bg-slate-700 text-slate-700 dark:text-slate-300 transition-colors"
            >
              {darkMode ? <Sun className="w-4 h-4 text-amber-400" /> : <Moon className="w-4 h-4" />}
            </button>

            {/* Auth Section */}
            {user ? (
              <div className="flex items-center space-x-2 bg-slate-100 dark:bg-slate-800 p-1 rounded-xl text-xs font-bold" id="user-profile-badge">
                <span className="pl-2.5 text-slate-800 dark:text-slate-200 hidden sm:inline">{user.name}</span>
                <button
                  onClick={handleLogout}
                  id="header-logout-btn"
                  className="p-1.5 rounded-lg text-rose-500 hover:bg-rose-50 dark:hover:bg-rose-950/20 transition-colors"
                  title={t.logout}
                >
                  <LogOut className="w-4 h-4" />
                </button>
              </div>
            ) : (
              <button
                onClick={() => setIsAuthOpen(true)}
                id="header-login-btn"
                className="px-4 py-2 bg-emerald-500 hover:bg-emerald-600 text-white font-bold text-xs rounded-xl shadow-md transition-all active:scale-[0.97]"
              >
                {t.login}
              </button>
            )}
          </div>

        </div>
      </header>

      {/* MOBILE TAB RAIL (Simple and responsive layout for mobile users) */}
      <div className="lg:hidden fixed bottom-0 left-0 right-0 z-40 bg-white/95 dark:bg-slate-900/95 border-t border-slate-100 dark:border-slate-800 grid grid-cols-5 text-center py-2 px-1 text-[9px] font-bold text-slate-500" id="mobile-tab-rail">
        <button
          onClick={() => handleNavigate("home")}
          className={`flex flex-col items-center space-y-1 ${currentTab === "home" ? "text-emerald-500" : ""}`}
        >
          <Heart className="w-4 h-4" />
          <span>Home</span>
        </button>
        <button
          onClick={() => handleNavigate("ai-assistant")}
          className={`flex flex-col items-center space-y-1 ${currentTab === "ai-assistant" ? "text-emerald-500" : ""}`}
        >
          <Sparkles className="w-4 h-4" />
          <span>AI Chat</span>
        </button>
        <button
          onClick={() => handleNavigate("consultations")}
          className={`flex flex-col items-center space-y-1 ${currentTab === "consultations" ? "text-emerald-500" : ""}`}
        >
          <Stethoscope className="w-4 h-4" />
          <span>Vet</span>
        </button>
        <button
          onClick={() => handleNavigate("marketplace")}
          className={`flex flex-col items-center space-y-1 ${currentTab === "marketplace" ? "text-emerald-500" : ""}`}
        >
          <ShoppingBag className="w-4 h-4" />
          <span>Shop</span>
        </button>
        <button
          onClick={() => handleNavigate("emergency")}
          className={`flex flex-col items-center space-y-1 ${currentTab === "emergency" ? "text-red-500" : ""}`}
        >
          <AlertTriangle className="w-4 h-4 animate-bounce text-red-500" />
          <span>Emergency</span>
        </button>
      </div>

      {/* MAIN CONTENT VIEW CONTAINER */}
      <main className="flex-1 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 w-full pb-20 lg:pb-8">
        
        {currentTab === "home" && (
          <HomeView
            onNavigate={handleNavigate}
            language={language}
            onOpenAuth={() => setIsAuthOpen(true)}
            user={user}
          />
        )}

        {currentTab === "ai-assistant" && (
          <AiAssistantView language={language} />
        )}

        {currentTab === "consultations" && (
          <ConsultationView
            language={language}
            user={user}
            onOpenAuth={() => setIsAuthOpen(true)}
            onAppointmentScheduled={() => handleNavigate("my-pets")}
          />
        )}

        {currentTab === "marketplace" && (
          <MarketplaceView
            language={language}
            user={user}
            onOpenAuth={() => setIsAuthOpen(true)}
            onOrderPlaced={() => handleNavigate("home")}
          />
        )}

        {currentTab === "my-pets" && (
          <PetsDashboardView
            language={language}
            user={user}
            onOpenAuth={() => setIsAuthOpen(true)}
          />
        )}

        {currentTab === "emergency" && (
          <EmergencyView language={language} />
        )}

        {currentTab === "education" && (
          <EducationView language={language} />
        )}

        {currentTab === "admin" && (
          <AdminDashboardView language={language} user={user} />
        )}

      </main>

      {/* AUTHENTICATION OVERLAY MODAL */}
      <AuthModal
        isOpen={isAuthOpen}
        onClose={() => setIsAuthOpen(false)}
        onLoginSuccess={handleLoginSuccess}
        language={language}
      />

      {/* FOOTER */}
      <footer className="bg-white dark:bg-slate-900 border-t border-slate-100 dark:border-slate-800 py-8 text-center text-xs text-slate-400 space-y-3" id="main-footer">
        <div className="flex justify-center space-x-6 text-slate-500">
          <button onClick={() => handleNavigate("home")} className="hover:text-emerald-500 transition-colors">Home</button>
          <button onClick={() => handleNavigate("education")} className="hover:text-emerald-500 transition-colors">Guides</button>
          <button onClick={() => handleNavigate("emergency")} className="hover:text-rose-500 transition-colors">Emergency Support</button>
          {user?.role === "admin" && <button onClick={() => handleNavigate("admin")} className="hover:text-purple-500 transition-colors">Console</button>}
        </div>
        <p className="font-medium">© 2026 PetCare Comprehensive Veterinary Ecosystem. Fully Medically Audited & Certified.</p>
        <p className="text-[10px] text-slate-400">Powered by Gemini Intelligent Vision & Language Models.</p>
      </footer>

    </div>
  );
}
