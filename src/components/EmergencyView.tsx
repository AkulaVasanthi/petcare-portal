import React, { useState } from "react";
import { Language } from "../types";
import {
  AlertOctagon,
  Phone,
  MapPin,
  Heart,
  Activity,
  Truck,
  Compass,
  CheckCircle,
  X,
  Clock,
  ShieldCheck,
  Zap
} from "lucide-react";

interface Props {
  language: Language;
}

export const EmergencyView: React.FC<Props> = ({ language }) => {
  const [isCalling, setIsCalling] = useState(false);
  const [ambulanceStep, setAmbulanceStep] = useState<"idle" | "requesting" | "dispatched">("idle");
  const [ambulanceLocation, setAmbulanceLocation] = useState("");
  const [ambulancePetType, setAmbulancePetType] = useState("Dog");

  const [activeFirstAid, setActiveFirstAid] = useState<string>("poisoning");

  const nearbyHospitals = [
    {
      name: "24/7 Apex Veterinary Trauma Center",
      address: "H-4, Sector 15, Near Metro Plaza, Delhi/NCR",
      phone: "+91 91191 19119",
      distance: "0.9 km away",
      rating: "4.9",
      specialty: "Critical care & surgery"
    },
    {
      name: "St. Jude Emergency Animal Hospital",
      address: "Block B, Greater Kailash Lane 3, New Delhi",
      phone: "+91 90000 88888",
      distance: "2.4 km away",
      rating: "4.8",
      specialty: "Oxygen therapy & toxicology"
    },
    {
      name: "Maxcare Veterinary Intensive Care Unit",
      address: "Shop No 12, Parkview Complex, Bangalore",
      phone: "+91 88888 77777",
      distance: "4.1 km away",
      rating: "4.7",
      specialty: "Fracture fixing & trauma"
    }
  ];

  const firstAidGuides: Record<string, { title: string; steps: string[]; warning: string }> = {
    poisoning: {
      title: "Accidental Poisoning First Aid",
      steps: [
        "Do NOT induce vomiting unless explicitly instructed by a veterinarian or toxicologist.",
        "Identify the toxic agent (e.g. chocolate, grapes, lily flower, rat poison, household cleaners).",
        "Keep a sample of the packaging or material to show the doctor.",
        "Rinse their paws and mouth gently with fresh water if they brushed against chemicals."
      ],
      warning: "Never give human antidotes or medicines like activated charcoal without dosage guidelines."
    },
    choking: {
      title: "Choking & Airway Obstruction",
      steps: [
        "Open their mouth carefully to look for objects. Be cautious, as a choking pet may bite out of panic.",
        "Gently swipe your finger inside the throat to remove soft blockages.",
        "For small dogs/cats: Hold them upside down by their hind legs and gently shake to dislodge.",
        "For large dogs: Apply sudden firm pressure under the rib cage from behind (modified Heimlich Maneuver)."
      ],
      warning: "Ensure your fingers don't push the object deeper into the windpipe."
    },
    heatstroke: {
      title: "Heatstroke & Overheating Relief",
      steps: [
        "Move the pet to a cool, shaded area with plenty of ventilation or air conditioning.",
        "Pour lukewarm water over their body. Do NOT use freezing ice water, as it constricts blood vessels.",
        "Place cool damp towels around their groin, armpits, and paws.",
        "Provide small sips of cool water, but do not force them to drink."
      ],
      warning: "Take their temperature if possible. If above 104°F (40°C), they require immediate vet fluids."
    },
    bleeding: {
      title: "Severe Bleeding & Cuts Management",
      steps: [
        "Apply firm, direct pressure on the wound using a clean towel or sterile gauze.",
        "Elevate the bleeding limb if possible to slow blood circulation.",
        "Keep pressure applied for at least 5-10 minutes without lifting the cloth to check.",
        "Apply a temporary tight wrap above the wound if bleeding is arterial (squirting bright red)."
      ],
      warning: "Do not use tourniquets for more than 15 minutes to avoid tissue decay."
    }
  };

  const handleAmbulanceDispatch = (e: React.FormEvent) => {
    e.preventDefault();
    if (!ambulanceLocation.trim()) return;
    setAmbulanceStep("requesting");
    setTimeout(() => {
      setAmbulanceStep("dispatched");
    }, 2000);
  };

  return (
    <div className="space-y-8 py-4 animate-in fade-in duration-300" id="emergency-view-container">
      {/* 1. Large Glowing Emergency Center Panel */}
      <div className="p-8 bg-rose-500/10 border border-rose-500/20 rounded-3xl text-center space-y-6 relative overflow-hidden" id="emergency-panic-panel">
        <div className="absolute top-0 right-0 w-48 h-48 bg-rose-500/20 rounded-full blur-2xl -mr-12 -mt-12"></div>
        <div className="absolute bottom-0 left-0 w-48 h-48 bg-red-500/10 rounded-full blur-2xl -ml-12 -mb-12"></div>

        <div className="max-w-md mx-auto space-y-4 relative z-10">
          <AlertOctagon className="w-16 h-16 text-rose-500 mx-auto animate-pulse" />
          <div className="space-y-1">
            <h2 className="text-2xl md:text-3xl font-extrabold font-display text-slate-900 dark:text-white">Emergency Pet Services</h2>
            <p className="text-xs text-slate-500 dark:text-slate-400">
              One-click panic button instantly connects you to certified veterinary trauma teams.
            </p>
          </div>

          {/* Glowing Red Button */}
          <div className="relative inline-block py-2">
            <button
              onClick={() => {
                setIsCalling(true);
                setTimeout(() => setIsCalling(false), 5000);
              }}
              id="emergency-panic-btn"
              className="relative z-10 w-40 h-40 rounded-full bg-gradient-to-tr from-red-600 to-rose-500 hover:from-red-700 hover:to-rose-600 border-8 border-rose-100 dark:border-rose-950 text-white font-extrabold text-sm uppercase tracking-widest shadow-xl shadow-rose-500/30 active:scale-95 transition-all flex flex-col items-center justify-center space-y-1.5"
            >
              <Zap className="w-6 h-6 animate-bounce" />
              <span>Panic Help</span>
            </button>
            <div className="absolute inset-0 rounded-full bg-rose-500/40 blur-md scale-110 animate-ping opacity-60"></div>
          </div>

          <p className="text-[11px] text-slate-400 font-bold uppercase tracking-wider">
            {isCalling ? "Dialing Nearest Vet Hospital Trauma Line..." : "Press Button To Dial 24/7 Trauma Dispatch"}
          </p>
        </div>
      </div>

      {/* Calling Alert simulation */}
      {isCalling && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/70 backdrop-blur-xs" id="emergency-call-popup">
          <div className="bg-slate-900 text-white rounded-3xl p-6 max-w-sm w-full text-center space-y-4 border border-rose-500/30 shadow-2xl animate-in zoom-in-95">
            <div className="w-16 h-16 rounded-full bg-rose-500 flex items-center justify-center mx-auto animate-pulse text-white">
              <Phone className="w-8 h-8 animate-bounce" />
            </div>
            <div className="space-y-1">
              <h3 className="text-lg font-bold font-display">Connecting Emergency Vet...</h3>
              <p className="text-xs text-rose-400 font-bold uppercase tracking-wider">Dialing Paws & Claws ICU Line</p>
            </div>
            <p className="text-[11px] text-slate-400">Locating coordinates using secure cell towers... Please stay on the line.</p>
            <button
              onClick={() => setIsCalling(false)}
              className="py-2 px-6 bg-rose-600 hover:bg-rose-700 text-white font-bold text-xs rounded-xl transition-colors"
            >
              Cancel Call
            </button>
          </div>
        </div>
      )}

      {/* Grid: 2 columns - Nearby Hospitals List and Ambulance Booking Form */}
      <div className="grid md:grid-cols-2 gap-8" id="emergency-grid-details">
        
        {/* Nearby Pet Hospitals */}
        <div className="p-6 bg-white dark:bg-slate-900 border border-slate-100 dark:border-slate-800 rounded-3xl space-y-4">
          <div className="space-y-1">
            <h3 className="text-base font-bold font-display text-slate-900 dark:text-white flex items-center space-x-1.5">
              <MapPin className="w-5 h-5 text-rose-500" />
              <span>Trauma Centers Near You</span>
            </h3>
            <p className="text-xs text-slate-500">Fastest transit routes to intensive care units.</p>
          </div>

          <div className="space-y-3" id="nearby-hospitals-list">
            {nearbyHospitals.map((h, i) => (
              <div
                key={i}
                className="p-4 border border-slate-100 dark:border-slate-800 rounded-2xl bg-slate-50/50 dark:bg-slate-800/20 hover:shadow-md transition-all flex flex-col justify-between"
              >
                <div className="flex justify-between items-start">
                  <div>
                    <h4 className="text-xs font-bold text-slate-900 dark:text-white">{h.name}</h4>
                    <p className="text-[10px] text-slate-500 mt-1">{h.address}</p>
                  </div>
                  <span className="text-[10px] bg-rose-500/10 text-rose-600 dark:text-rose-400 px-2 py-0.5 rounded-full font-bold">
                    {h.distance}
                  </span>
                </div>

                <div className="flex items-center justify-between mt-3 pt-3 border-t border-slate-200/50 dark:border-slate-800 text-[11px] font-bold">
                  <span className="text-slate-500">Specialty: {h.specialty}</span>
                  <a
                    href={`tel:${h.phone.replace(/ /g, "")}`}
                    className="text-rose-500 hover:underline flex items-center space-x-1"
                  >
                    <Phone className="w-3.5 h-3.5 mr-0.5" />
                    <span>Call ICU</span>
                  </a>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Dispatch Ambulance Request Form */}
        <div className="p-6 bg-white dark:bg-slate-900 border border-slate-100 dark:border-slate-800 rounded-3xl space-y-4">
          <div className="space-y-1">
            <h3 className="text-base font-bold font-display text-slate-900 dark:text-white flex items-center space-x-1.5">
              <Truck className="w-5 h-5 text-rose-500" />
              <span>Emergency Ambulance Request</span>
            </h3>
            <p className="text-xs text-slate-500">Schedule certified oxygen and surgical animal transit units.</p>
          </div>

          {ambulanceStep === "idle" && (
            <form onSubmit={handleAmbulanceDispatch} className="space-y-4" id="ambulance-form">
              <div className="space-y-1.5">
                <label className="text-xs font-semibold text-slate-700 dark:text-slate-300">Transit Pickup Location</label>
                <input
                  id="ambulance-form-location"
                  type="text"
                  required
                  placeholder="Street name, door number, landmarks..."
                  value={ambulanceLocation}
                  onChange={(e) => setAmbulanceLocation(e.target.value)}
                  className="w-full text-xs bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-xl py-2 px-3 outline-none focus:ring-2 focus:ring-rose-500 text-slate-800 dark:text-slate-100"
                />
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div className="space-y-1.5">
                  <label className="text-xs font-semibold text-slate-700 dark:text-slate-300">Animal Category</label>
                  <select
                    id="ambulance-form-pet"
                    value={ambulancePetType}
                    onChange={(e) => setAmbulancePetType(e.target.value)}
                    className="w-full text-xs bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-xl py-2 px-3 outline-none focus:ring-2 focus:ring-rose-500 text-slate-800 dark:text-slate-100"
                  >
                    <option value="Dog">Dog</option>
                    <option value="Cat">Cat</option>
                    <option value="Bird">Bird</option>
                    <option value="Reptile">Reptile</option>
                    <option value="Farm Animals">Farm Animal (Large)</option>
                  </select>
                </div>

                <div className="space-y-1.5">
                  <label className="text-xs font-semibold text-slate-700 dark:text-slate-300">Ambulance Tier</label>
                  <select
                    id="ambulance-form-tier"
                    className="w-full text-xs bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-xl py-2 px-3 outline-none focus:ring-2 focus:ring-rose-500 text-slate-800 dark:text-slate-100"
                  >
                    <option value="critical">Critical Care (Surgical setup)</option>
                    <option value="standard">Standard Transport (Oxygen)</option>
                  </select>
                </div>
              </div>

              <button
                type="submit"
                id="ambulance-dispatch-btn"
                className="w-full py-2.5 bg-rose-600 hover:bg-rose-700 text-white font-bold text-xs rounded-xl shadow-lg shadow-rose-500/15"
              >
                Dispatch Ambulance Unit
              </button>
            </form>
          )}

          {ambulanceStep === "requesting" && (
            <div className="text-center py-12 space-y-4" id="ambulance-requesting-state">
              <Loader2 className="w-12 h-12 text-rose-500 mx-auto animate-spin" />
              <h4 className="text-sm font-bold font-display text-slate-900 dark:text-white">Matching Location with Nearby Vehicles...</h4>
              <p className="text-xs text-slate-400">Verifying nearest available critical care transit trucks.</p>
            </div>
          )}

          {ambulanceStep === "dispatched" && (
            <div className="p-4 bg-emerald-500/5 rounded-2xl border border-emerald-500/15 text-center space-y-4" id="ambulance-dispatched-state">
              <CheckCircle className="w-12 h-12 text-emerald-500 mx-auto animate-bounce" />
              <div className="space-y-1">
                <h4 className="text-sm font-bold font-display text-emerald-800 dark:text-emerald-400">Ambulance Unit Dispatched!</h4>
                <p className="text-xs text-slate-500 dark:text-slate-400">Vehicle #DL-04-A-1088 has dispatched.</p>
              </div>

              <div className="text-xs text-slate-600 dark:text-slate-400 bg-slate-50 dark:bg-slate-800 p-3 rounded-xl border text-left flex justify-between">
                <span>Rider ETA:</span>
                <strong className="text-emerald-600 dark:text-emerald-400 font-mono">14 Minutes</strong>
              </div>

              <button
                type="button"
                id="reset-ambulance-btn"
                onClick={() => setAmbulanceStep("idle")}
                className="text-[11px] font-bold text-slate-400 hover:text-slate-600 underline"
              >
                Cancel or Request New Ambulance
              </button>
            </div>
          )}
        </div>
      </div>

      {/* 2. Educational First-Aid Procedures Tab Bar */}
      <div className="p-6 bg-white dark:bg-slate-900 border border-slate-100 dark:border-slate-800 rounded-3xl space-y-6" id="first-aid-instructions-panel">
        <div className="space-y-1">
          <h3 className="text-base font-bold font-display text-slate-900 dark:text-white flex items-center space-x-1.5">
            <ShieldCheck className="w-5 h-5 text-rose-500" />
            <span>Emergency First Aid Procedures</span>
          </h3>
          <p className="text-xs text-slate-500">Expert-curated, structured instructions for critical moments before arriving at a vet clinic.</p>
        </div>

        {/* First Aid Switchers */}
        <div className="flex flex-wrap gap-2" id="first-aid-tabs">
          {Object.keys(firstAidGuides).map((guideKey) => (
            <button
              key={guideKey}
              onClick={() => setActiveFirstAid(guideKey)}
              id={`first-aid-tab-${guideKey}`}
              className={`text-[11px] font-extrabold py-2 px-4 rounded-xl border transition-all ${
                activeFirstAid === guideKey
                  ? "bg-rose-500/10 text-rose-600 border-rose-300 dark:border-rose-900/40"
                  : "bg-white dark:bg-slate-900 text-slate-500 dark:text-slate-400 border-slate-200 dark:border-slate-800 hover:bg-slate-50"
              }`}
            >
              {firstAidGuides[guideKey].title}
            </button>
          ))}
        </div>

        {/* Active First Aid Content */}
        {activeFirstAid && firstAidGuides[activeFirstAid] && (
          <div className="p-5 bg-slate-50 dark:bg-slate-800/20 rounded-2xl border border-slate-100 dark:border-slate-800/60 space-y-4 animate-in fade-in duration-200" id="first-aid-content-box">
            <h4 className="text-sm font-bold text-slate-900 dark:text-white font-display">
              {firstAidGuides[activeFirstAid].title} Steps:
            </h4>
            <ol className="list-decimal pl-5 space-y-2 text-xs text-slate-600 dark:text-slate-300">
              {firstAidGuides[activeFirstAid].steps.map((step, i) => (
                <li key={i} className="leading-relaxed">{step}</li>
              ))}
            </ol>
            <div className="p-3 bg-rose-500/5 border border-rose-500/10 rounded-xl text-[11px] text-rose-600/90 font-medium">
              🚨 <strong>Disclaimer:</strong> {firstAidGuides[activeFirstAid].warning}
            </div>
          </div>
        )}
      </div>

    </div>
  );
};

// Simple inline loader2 helper to support loader element
import { Loader2 } from "lucide-react";
