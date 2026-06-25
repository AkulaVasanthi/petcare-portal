import React, { useState } from "react";
import { MOCK_GUIDES, MOCK_BREED_LIBRARY } from "../data";
import { EducationalGuide, Language } from "../types";
import { UI_TRANSLATIONS } from "./LanguageSelector";
import {
  BookOpen,
  Search,
  BookMarked,
  Heart,
  Clock,
  Activity,
  AlertTriangle,
  Zap,
  Sparkles,
  Award
} from "lucide-react";

interface Props {
  language: Language;
}

export const EducationView: React.FC<Props> = ({ language }) => {
  const [activeTab, setActiveTab] = useState<"guides" | "library">("guides");
  const [guideSearch, setGuideSearch] = useState("");
  const [breedSearch, setBreedSearch] = useState("");
  const [expandedGuide, setExpandedGuide] = useState<string | null>(null);

  const t = UI_TRANSLATIONS[language];

  const filteredGuides = MOCK_GUIDES.filter(
    (g) =>
      g.title.toLowerCase().includes(guideSearch.toLowerCase()) ||
      g.petCategory.toLowerCase().includes(guideSearch.toLowerCase()) ||
      g.content.toLowerCase().includes(guideSearch.toLowerCase())
  );

  const filteredBreeds = MOCK_BREED_LIBRARY.filter(
    (b) =>
      b.breed.toLowerCase().includes(breedSearch.toLowerCase()) ||
      b.petType.toLowerCase().includes(breedSearch.toLowerCase())
  );

  return (
    <div className="space-y-8 py-4 animate-in fade-in duration-200" id="education-view-container">
      {/* Header */}
      <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4 border-b border-slate-100 dark:border-slate-800 pb-6" id="education-header">
        <div className="space-y-1">
          <h2 className="text-2xl font-bold font-display text-slate-900 dark:text-white flex items-center space-x-2">
            <BookOpen className="w-6 h-6 text-emerald-500" />
            <span>Pet Education & Knowledge Center</span>
          </h2>
          <p className="text-xs text-slate-500 dark:text-slate-400">
            A comprehensive, expert-reviewed veterinary library containing training, nutrition, and breed health guides.
          </p>
        </div>

        {/* Tab triggers */}
        <div className="flex bg-slate-100 dark:bg-slate-800 p-1.5 rounded-xl text-xs font-bold" id="education-tabs">
          <button
            onClick={() => setActiveTab("guides")}
            id="tab-guides-btn"
            className={`px-4 py-2 rounded-lg transition-all ${
              activeTab === "guides"
                ? "bg-white dark:bg-slate-900 text-slate-900 dark:text-white shadow-xs"
                : "text-slate-500 hover:text-slate-800 dark:hover:text-slate-200"
            }`}
          >
            Guides & Handbooks
          </button>
          <button
            onClick={() => setActiveTab("library")}
            id="tab-library-btn"
            className={`px-4 py-2 rounded-lg transition-all ${
              activeTab === "library"
                ? "bg-white dark:bg-slate-900 text-slate-900 dark:text-white shadow-xs"
                : "text-slate-500 hover:text-slate-800 dark:hover:text-slate-200"
            }`}
          >
            Breed Encyclopedia
          </button>
        </div>
      </div>

      {/* 1. GUIDES & MANUALS TAB */}
      {activeTab === "guides" ? (
        <div className="space-y-6" id="education-guides-panel">
          {/* Search */}
          <div className="relative">
            <Search className="absolute left-3.5 top-3 w-4 h-4 text-slate-400" />
            <input
              id="guide-search-input"
              type="text"
              placeholder="Search dog nutrition, kitten care, heat stress or training..."
              value={guideSearch}
              onChange={(e) => setGuideSearch(e.target.value)}
              className="w-full bg-slate-50 dark:bg-slate-800/80 pl-10 pr-4 py-2.5 text-xs rounded-xl border border-slate-200 dark:border-slate-700 outline-none focus:ring-2 focus:ring-emerald-500/50 text-slate-800 dark:text-slate-100"
            />
          </div>

          {/* Guide list */}
          <div className="grid md:grid-cols-2 gap-6" id="guides-list-grid">
            {filteredGuides.map((guide) => (
              <div
                key={guide.id}
                className="bg-white dark:bg-slate-900 border border-slate-100 dark:border-slate-800 rounded-3xl p-6 hover:shadow-md transition-all duration-300 flex flex-col justify-between"
              >
                <div className="space-y-3">
                  <div className="flex items-center justify-between">
                    <span className="text-[10px] bg-emerald-500/10 text-emerald-600 dark:text-emerald-400 font-bold px-2.5 py-1 rounded-full uppercase tracking-wider">
                      {guide.petCategory} • {guide.category}
                    </span>
                    <span className="text-[10px] text-slate-400 font-semibold flex items-center">
                      <Clock className="w-3.5 h-3.5 mr-1" />
                      {guide.readTime}
                    </span>
                  </div>

                  <h3 className="text-sm font-bold font-display text-slate-950 dark:text-white leading-snug">
                    {guide.title}
                  </h3>

                  <p className="text-xs text-slate-500 dark:text-slate-400 leading-relaxed line-clamp-3">
                    {guide.content}
                  </p>

                  {expandedGuide === guide.id && (
                    <div className="pt-3 border-t border-slate-100 dark:border-slate-800/80 text-xs text-slate-600 dark:text-slate-300 leading-relaxed font-sans space-y-2 animate-in fade-in duration-200">
                      <p>{guide.content}</p>
                      <p className="p-3 bg-slate-50 dark:bg-slate-800 rounded-xl border italic font-medium">
                        This guide has been medically audited by Dr. Ananya Sharma of PetCare Veterinary Core.
                      </p>
                    </div>
                  )}
                </div>

                <div className="pt-4 mt-4 border-t border-slate-50 dark:border-slate-800/80 flex justify-end">
                  <button
                    onClick={() => setExpandedGuide(expandedGuide === guide.id ? null : guide.id)}
                    id={`expand-guide-${guide.id}`}
                    className="text-xs font-bold text-emerald-500 hover:text-emerald-600 flex items-center space-x-1"
                  >
                    <span>{expandedGuide === guide.id ? "Collapse Manual" : "Read Full handbook"}</span>
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>
      ) : (
        /* 2. BREED ENCYCLOPEDIA TAB */
        <div className="space-y-6" id="breed-encyclopedia-panel">
          {/* Search */}
          <div className="relative">
            <Search className="absolute left-3.5 top-3 w-4 h-4 text-slate-400" />
            <input
              id="breed-encyclopedia-search"
              type="text"
              placeholder="Search German Shepherd, Siamese Cat, Cockatiel, Holland Lop..."
              value={breedSearch}
              onChange={(e) => setBreedSearch(e.target.value)}
              className="w-full bg-slate-50 dark:bg-slate-800/80 pl-10 pr-4 py-2.5 text-xs rounded-xl border border-slate-200 dark:border-slate-700 outline-none focus:ring-2 focus:ring-emerald-500/50 text-slate-800 dark:text-slate-100"
            />
          </div>

          {/* Breed cards */}
          <div className="grid md:grid-cols-2 gap-6" id="encyclopedia-grid">
            {filteredBreeds.map((breed, i) => (
              <div
                key={i}
                className="bg-white dark:bg-slate-900 border border-slate-100 dark:border-slate-800 rounded-3xl p-6 space-y-4 hover:shadow-md transition-all duration-300"
              >
                {/* Header */}
                <div className="flex justify-between items-start">
                  <div>
                    <span className="text-[10px] bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-400 font-bold px-2.5 py-0.5 rounded-full uppercase tracking-wider">
                      {breed.petType}
                    </span>
                    <h3 className="text-base font-bold font-display text-slate-900 dark:text-white mt-1.5">{breed.breed}</h3>
                  </div>
                  <div className="text-right">
                    <span className="text-[10px] text-slate-400 block font-bold uppercase tracking-wider">Expected Lifespan</span>
                    <span className="text-xs font-bold text-slate-800 dark:text-slate-200">{breed.lifespan}</span>
                  </div>
                </div>

                {/* Characteristics block */}
                <div className="p-3 bg-slate-50 dark:bg-slate-800/20 rounded-2xl border text-xs text-slate-600 dark:text-slate-300 leading-relaxed font-sans">
                  <strong>Key Traits:</strong> {breed.characteristics}
                </div>

                {/* Grid details */}
                <div className="grid grid-cols-2 gap-4 text-xs" id={`breed-grid-details-${i}`}>
                  <div className="space-y-1">
                    <span className="text-[10px] text-slate-400 font-bold uppercase tracking-wider flex items-center space-x-1">
                      <AlertTriangle className="w-3.5 h-3.5 text-rose-500" />
                      <span>Common Diseases</span>
                    </span>
                    <p className="text-slate-600 dark:text-slate-300 font-medium leading-relaxed">{breed.diseases}</p>
                  </div>

                  <div className="space-y-1">
                    <span className="text-[10px] text-slate-400 font-bold uppercase tracking-wider flex items-center space-x-1">
                      <Heart className="w-3.5 h-3.5 text-emerald-500" />
                      <span>Nutrition Guidelines</span>
                    </span>
                    <p className="text-slate-600 dark:text-slate-300 font-medium leading-relaxed">{breed.nutrition}</p>
                  </div>
                </div>

                {/* Second row details */}
                <div className="grid grid-cols-2 gap-4 text-xs pt-2 border-t" id={`breed-grid-details-row2-${i}`}>
                  <div className="space-y-1">
                    <span className="text-[10px] text-slate-400 font-bold uppercase tracking-wider flex items-center space-x-1">
                      <Zap className="w-3.5 h-3.5 text-amber-500" />
                      <span>Exercise Needs</span>
                    </span>
                    <p className="text-slate-600 dark:text-slate-300 font-medium leading-relaxed">{breed.exercise}</p>
                  </div>

                  <div className="space-y-1">
                    <span className="text-[10px] text-slate-400 font-bold uppercase tracking-wider flex items-center space-x-1">
                      <Award className="w-3.5 h-3.5 text-blue-500" />
                      <span>Grooming Tips</span>
                    </span>
                    <p className="text-slate-600 dark:text-slate-300 font-medium leading-relaxed">{breed.grooming}</p>
                  </div>
                </div>

              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  );
};
