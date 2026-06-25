import React, { useState, useEffect } from "react";
import { PetProfile, Language, User, Vaccination } from "../types";
import { UI_TRANSLATIONS } from "./LanguageSelector";
import {
  LineChart,
  Line,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer
} from "recharts";
import {
  Heart,
  Plus,
  Activity,
  AlertTriangle,
  CheckCircle,
  Calendar,
  Sparkles,
  ChevronRight,
  Info,
  X,
  ClipboardList
} from "lucide-react";

interface Props {
  language: Language;
  user: User | null;
  onOpenAuth: () => void;
}

export const PetsDashboardView: React.FC<Props> = ({ language, user, onOpenAuth }) => {
  const [pets, setPets] = useState<PetProfile[]>([]);
  const [selectedPet, setSelectedPet] = useState<PetProfile | null>(null);
  const [loading, setLoading] = useState(true);

  // New Pet Form Modal
  const [isFormOpen, setIsFormOpen] = useState(false);
  const [name, setName] = useState("");
  const [category, setCategory] = useState<any>("Dog");
  const [breed, setBreed] = useState("");
  const [age, setAge] = useState("");
  const [weight, setWeight] = useState("");
  const [allergies, setAllergies] = useState("");

  const t = UI_TRANSLATIONS[language];

  // Weight tracking mock logs for selected pet
  const mockWeightData = [
    { month: "Jan", weight: 22.4 },
    { month: "Feb", weight: 23.1 },
    { month: "Mar", weight: 23.8 },
    { month: "Apr", weight: 24.5 },
    { month: "May", weight: 25.2 },
    { month: "Jun", weight: 26.0 }
  ];

  const fetchPets = async () => {
    if (!user) return;
    setLoading(true);
    try {
      const res = await fetch(`/api/pets?email=${user.email}`);
      const data = await res.json();
      setPets(data);
      if (data.length > 0) {
        setSelectedPet(data[0]);
      }
    } catch (err) {
      console.error("Error fetching pets, fallback:", err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    if (user) {
      fetchPets();
    } else {
      setPets([]);
      setSelectedPet(null);
      setLoading(false);
    }
  }, [user]);

  const handleCreatePet = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!user) {
      onOpenAuth();
      return;
    }

    const defaultVaccinations: Vaccination[] = [
      { name: "Rabies", date: "2026-02-15", status: "Completed" },
      { name: "Core Booster", date: "2026-10-10", status: "Upcoming" }
    ];

    try {
      const res = await fetch("/api/pets", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          userEmail: user.email,
          name,
          category,
          breed,
          age,
          weight: `${weight} kg`,
          allergies: allergies || "None",
          vaccinations: defaultVaccinations
        })
      });
      const data = await res.json();
      if (data.success) {
        fetchPets();
        setIsFormOpen(false);
        // Clear inputs
        setName("");
        setBreed("");
        setAge("");
        setWeight("");
        setAllergies("");
      }
    } catch (err) {
      console.error("Pet profiles fallback save:", err);
      // Fallback
      const fallbackPet: PetProfile = {
        id: `pet-${Date.now()}`,
        name,
        category,
        breed,
        age,
        weight: `${weight} kg`,
        allergies: allergies || "None",
        vaccinations: defaultVaccinations
      };
      setPets((prev) => [...prev, fallbackPet]);
      setSelectedPet(fallbackPet);
      setIsFormOpen(false);
    }
  };

  if (!user) {
    return (
      <div className="text-center py-24 max-w-md mx-auto space-y-6" id="no-auth-pets-panel">
        <Heart className="w-16 h-16 text-rose-500 mx-auto animate-pulse" />
        <div className="space-y-2">
          <h2 className="text-2xl font-bold font-display text-slate-900 dark:text-white">Secure Pet Health Dashboard</h2>
          <p className="text-xs text-slate-500 dark:text-slate-400">
            Log in to create pet profiles, configure weight logs, view vaccination schedules, and receive medical reminders.
          </p>
        </div>
        <button
          onClick={onOpenAuth}
          className="py-2.5 px-6 bg-slate-950 text-white font-bold text-xs rounded-xl"
          id="pets-login-prompt-btn"
        >
          Access Health Dashboard
        </button>
      </div>
    );
  }

  return (
    <div className="space-y-8 py-4" id="pets-dashboard-container">
      {/* Header */}
      <div className="flex justify-between items-center border-b border-slate-100 dark:border-slate-800 pb-6">
        <div className="space-y-1">
          <h2 className="text-2xl font-bold font-display text-slate-900 dark:text-white flex items-center space-x-2">
            <Activity className="w-6 h-6 text-emerald-500" />
            <span>Pet Health & Diagnostics</span>
          </h2>
          <p className="text-xs text-slate-500 dark:text-slate-400">
            Track weights, check immunization records, and preview growth diagnostics dynamically.
          </p>
        </div>

        <button
          onClick={() => setIsFormOpen(true)}
          id="add-new-pet-btn"
          className="py-2 px-4 bg-emerald-500 hover:bg-emerald-600 text-white font-bold text-xs rounded-xl flex items-center space-x-1 shadow-lg shadow-emerald-500/10 cursor-pointer"
        >
          <Plus className="w-4 h-4" />
          <span>Add New Pet</span>
        </button>
      </div>

      {loading ? (
        <div className="text-center py-16 text-xs text-slate-500 font-medium">
          Loading synchronized pet records...
        </div>
      ) : pets.length === 0 ? (
        <div className="text-center py-20 bg-slate-50 dark:bg-slate-900 rounded-3xl border border-slate-100 dark:border-slate-800 space-y-4" id="empty-pets-state">
          <ClipboardList className="w-12 h-12 text-slate-400 mx-auto opacity-40" />
          <h3 className="text-sm font-bold text-slate-800 dark:text-slate-200">No Pet Profiles Found</h3>
          <p className="text-xs text-slate-500 max-w-sm mx-auto">Create your first pet profile to access smart checklists and custom vaccine trackers.</p>
          <button onClick={() => setIsFormOpen(true)} className="py-2 px-4 bg-slate-950 text-white text-xs font-bold rounded-xl">Register My Pet</button>
        </div>
      ) : (
        <div className="grid lg:grid-cols-12 gap-8" id="pets-dashboard-grid">
          {/* LEFT: Quick pet toggle cards list */}
          <div className="lg:col-span-4 space-y-3" id="pet-toggle-panel">
            <p className="text-[10px] text-slate-400 font-bold uppercase tracking-wider">My Registered Companions:</p>
            {pets.map((p) => (
              <div
                key={p.id}
                onClick={() => setSelectedPet(p)}
                className={`p-4 border rounded-2xl cursor-pointer transition-all flex items-center justify-between ${
                  selectedPet?.id === p.id
                    ? "bg-emerald-500/5 border-emerald-400 text-slate-900"
                    : "bg-white dark:bg-slate-900 border-slate-200 hover:bg-slate-50 text-slate-800 dark:text-slate-200"
                }`}
              >
                <div className="flex items-center space-x-3">
                  <div className="w-10 h-10 rounded-full bg-slate-100 dark:bg-slate-800 flex items-center justify-center font-bold font-display text-emerald-500">
                    {p.name[0]}
                  </div>
                  <div>
                    <h4 className="text-xs font-bold text-slate-900 dark:text-white">{p.name}</h4>
                    <p className="text-[10px] text-slate-500 dark:text-slate-400">{p.breed} • {p.age}</p>
                  </div>
                </div>
                <ChevronRight className="w-4 h-4 text-slate-400" />
              </div>
            ))}
          </div>

          {/* RIGHT: Selected Pet Detailed Health diagnostics */}
          {selectedPet && (
            <div className="lg:col-span-8 space-y-6 animate-in fade-in slide-in-from-right-3" id="pet-details-panel">
              {/* Pet Info Banner */}
              <div className="p-6 bg-white dark:bg-slate-900 border border-slate-100 dark:border-slate-800 rounded-3xl flex flex-col sm:flex-row justify-between gap-4">
                <div className="space-y-1">
                  <span className="text-[9px] bg-slate-100 text-slate-600 px-2 py-0.5 rounded-full font-bold uppercase">{selectedPet.category}</span>
                  <h3 className="text-xl font-bold font-display text-slate-900 dark:text-white">{selectedPet.name}</h3>
                  <p className="text-xs text-slate-500">{selectedPet.breed} • {selectedPet.age} • {selectedPet.weight}</p>
                </div>
                <div className="bg-rose-500/5 border border-rose-500/10 p-3 rounded-2xl text-xs max-w-xs self-start">
                  <span className="text-[9px] text-rose-500 font-bold uppercase tracking-wider block mb-0.5">Known Allergies:</span>
                  <p className="font-semibold text-rose-600 dark:text-rose-400">{selectedPet.allergies || "None declared"}</p>
                </div>
              </div>

              {/* Grid: Growth tracking & immunization timeline */}
              <div className="grid md:grid-cols-2 gap-6">
                
                {/* Growth Track Line Chart */}
                <div className="p-5 bg-white dark:bg-slate-900 border border-slate-100 dark:border-slate-800 rounded-3xl space-y-4">
                  <div className="space-y-1">
                    <h4 className="text-xs font-bold text-slate-900 dark:text-white flex items-center space-x-1">
                      <Activity className="w-4 h-4 text-emerald-500" />
                      <span>Growth Weight Tracker</span>
                    </h4>
                    <p className="text-[10px] text-slate-400">Weight log analytics over the last 6 months.</p>
                  </div>

                  <div className="h-44 text-[10px]" id="growth-chart-box">
                    <ResponsiveContainer width="100%" height="100%">
                      <LineChart data={mockWeightData} margin={{ top: 5, right: 10, left: -20, bottom: 5 }}>
                        <CartesianGrid strokeDasharray="3 3" stroke="rgba(156, 163, 175, 0.1)" />
                        <XAxis dataKey="month" stroke="#9ca3af" />
                        <YAxis stroke="#9ca3af" />
                        <Tooltip />
                        <Line type="monotone" dataKey="weight" stroke="#00C896" strokeWidth={2.5} dot={{ r: 4 }} />
                      </LineChart>
                    </ResponsiveContainer>
                  </div>
                </div>

                {/* Immunization timeline */}
                <div className="p-5 bg-white dark:bg-slate-900 border border-slate-100 dark:border-slate-800 rounded-3xl space-y-4">
                  <div className="space-y-1">
                    <h4 className="text-xs font-bold text-slate-900 dark:text-white flex items-center space-x-1">
                      <Calendar className="w-4 h-4 text-emerald-500" />
                      <span>Immunization Schedule</span>
                    </h4>
                    <p className="text-[10px] text-slate-400">Core vaccines timeline, status & notifications.</p>
                  </div>

                  {/* Vaccine timeline list */}
                  <div className="space-y-2" id="vaccine-timeline-list">
                    {(selectedPet.vaccinations || []).map((v, i) => (
                      <div
                        key={i}
                        className={`p-3 rounded-2xl border text-xs flex items-center justify-between ${
                          v.status === "Completed"
                            ? "bg-slate-50 dark:bg-slate-800/40 border-slate-100"
                            : "bg-amber-500/5 border-amber-300 dark:border-amber-900/30 text-amber-800 dark:text-amber-400"
                        }`}
                      >
                        <div className="space-y-0.5">
                          <p className="font-bold">{v.name} Shot</p>
                          <p className="text-[10px] text-slate-400 font-medium">Due Date: {v.date}</p>
                        </div>
                        {v.status === "Completed" ? (
                          <span className="text-[9px] bg-emerald-500/10 text-emerald-600 px-2 py-0.5 rounded-full font-bold flex items-center space-x-1">
                            <CheckCircle className="w-3 h-3 mr-0.5" />
                            <span>Completed</span>
                          </span>
                        ) : (
                          <span className="text-[9px] bg-amber-500/10 text-amber-600 dark:text-amber-400 px-2 py-0.5 rounded-full font-bold flex items-center space-x-1">
                            <AlertTriangle className="w-3 h-3 mr-0.5 animate-bounce" />
                            <span>Due Soon</span>
                          </span>
                        )}
                      </div>
                    ))}
                  </div>
                </div>

              </div>

              {/* Medication Reminder Banner Alerts */}
              <div className="p-4 bg-rose-500/5 border border-rose-500/10 rounded-2xl flex items-center space-x-3 text-rose-800 dark:text-rose-400" id="medication-reminders">
                <AlertTriangle className="w-5 h-5 text-rose-500 flex-shrink-0 animate-pulse" />
                <div className="text-[11px] font-medium leading-normal">
                  <strong>Medication Reminder:</strong> De-worming syrup dose is scheduled for <strong>{selectedPet.name}</strong> on June 28, 2026. Keep clean water accessible.
                </div>
              </div>
            </div>
          )}
        </div>
      )}

      {/* Register Pet form popup modal */}
      {isFormOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/60 backdrop-blur-xs" id="pet-form-overlay">
          <div className="bg-white dark:bg-slate-900 rounded-3xl w-full max-w-md p-6 border border-slate-100 dark:border-slate-800 shadow-2xl relative animate-in zoom-in-95" id="pet-form-box">
            <button
              onClick={() => setIsFormOpen(false)}
              className="absolute top-4 right-4 p-1.5 rounded-full hover:bg-slate-100 dark:hover:bg-slate-800 text-slate-400"
            >
              <X className="w-4 h-4" />
            </button>

            <form onSubmit={handleCreatePet} className="space-y-4" id="pet-register-form">
              <div className="space-y-1">
                <h3 className="text-lg font-bold text-slate-900 dark:text-white font-display">Register Companion Profile</h3>
                <p className="text-xs text-slate-400">Configure weight progress metrics and diagnostic timelines.</p>
              </div>

              <div className="space-y-1.5">
                <label className="text-xs font-semibold text-slate-700 dark:text-slate-300">Companion Name</label>
                <input
                  id="pet-form-name"
                  type="text"
                  required
                  placeholder="e.g. Luna"
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  className="w-full text-xs bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-xl py-2 px-3 focus:ring-2 focus:ring-emerald-500 text-slate-800 dark:text-slate-100"
                />
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div className="space-y-1.5">
                  <label className="text-xs font-semibold text-slate-700 dark:text-slate-300">Category</label>
                  <select
                    id="pet-form-category"
                    value={category}
                    onChange={(e) => setCategory(e.target.value)}
                    className="w-full text-xs bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-xl py-2 px-3 focus:ring-2 focus:ring-emerald-500 text-slate-800 dark:text-slate-100"
                  >
                    <option value="Dog">Dog</option>
                    <option value="Cat">Cat</option>
                    <option value="Bird">Bird</option>
                    <option value="Rabbit">Rabbit</option>
                    <option value="Fish">Fish</option>
                    <option value="Horse">Horse</option>
                    <option value="Reptile">Reptile</option>
                  </select>
                </div>

                <div className="space-y-1.5">
                  <label className="text-xs font-semibold text-slate-700 dark:text-slate-300">Breed</label>
                  <input
                    id="pet-form-breed"
                    type="text"
                    required
                    placeholder="e.g. Beagle"
                    value={breed}
                    onChange={(e) => setBreed(e.target.value)}
                    className="w-full text-xs bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-xl py-2 px-3 focus:ring-2 focus:ring-emerald-500 text-slate-800 dark:text-slate-100"
                  />
                </div>
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div className="space-y-1.5">
                  <label className="text-xs font-semibold text-slate-700 dark:text-slate-300">Age</label>
                  <input
                    id="pet-form-age"
                    type="text"
                    required
                    placeholder="e.g. 1.5 Years"
                    value={age}
                    onChange={(e) => setAge(e.target.value)}
                    className="w-full text-xs bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-xl py-2 px-3 focus:ring-2 focus:ring-emerald-500 text-slate-800 dark:text-slate-100"
                  />
                </div>

                <div className="space-y-1.5">
                  <label className="text-xs font-semibold text-slate-700 dark:text-slate-300">Weight (in kg)</label>
                  <input
                    id="pet-form-weight"
                    type="number"
                    step="0.1"
                    required
                    placeholder="e.g. 14.5"
                    value={weight}
                    onChange={(e) => setWeight(e.target.value)}
                    className="w-full text-xs bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-xl py-2 px-3 focus:ring-2 focus:ring-emerald-500 text-slate-800 dark:text-slate-100"
                  />
                </div>
              </div>

              <div className="space-y-1.5">
                <label className="text-xs font-semibold text-slate-700 dark:text-slate-300">Known Allergies (Optional)</label>
                <input
                  id="pet-form-allergies"
                  type="text"
                  placeholder="e.g. Wheat, Pollen, None"
                  value={allergies}
                  onChange={(e) => setAllergies(e.target.value)}
                  className="w-full text-xs bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-xl py-2 px-3 focus:ring-2 focus:ring-emerald-500 text-slate-800 dark:text-slate-100"
                />
              </div>

              <button
                type="submit"
                id="pet-submit-btn"
                className="w-full py-2.5 bg-emerald-500 hover:bg-emerald-600 text-white font-bold text-xs rounded-xl shadow-lg shadow-emerald-500/15"
              >
                Register Pet Companion
              </button>
            </form>
          </div>
        </div>
      )}

    </div>
  );
};
