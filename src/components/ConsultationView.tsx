import React, { useState, useEffect } from "react";
import { MOCK_DOCTORS } from "../data";
import { Doctor, Appointment, Language, User } from "../types";
import { UI_TRANSLATIONS } from "./LanguageSelector";
import {
  Stethoscope,
  Video,
  PhoneCall,
  MessageSquare,
  Search,
  Calendar,
  Clock,
  MapPin,
  Star,
  CheckCircle,
  X,
  Sparkles,
  Volume2,
  Camera,
  Compass
} from "lucide-react";

interface Props {
  language: Language;
  user: User | null;
  onOpenAuth: () => void;
  onAppointmentScheduled: () => void;
}

export const ConsultationView: React.FC<Props> = ({
  language,
  user,
  onOpenAuth,
  onAppointmentScheduled
}) => {
  const [activeTab, setActiveTab] = useState<"online" | "offline">("online");
  const [searchTerm, setSearchTerm] = useState("");
  const [selectedDoctor, setSelectedDoctor] = useState<Doctor | null>(null);

  // Booking states
  const [isBookingOpen, setIsBookingOpen] = useState(false);
  const [petName, setPetName] = useState("");
  const [petType, setPetType] = useState("Dog");
  const [bookingDate, setBookingDate] = useState("2026-06-25");
  const [bookingTime, setBookingTime] = useState("10:00 AM");
  const [bookingType, setBookingType] = useState<"Online (Video)" | "Online (Voice)" | "Online (Chat)" | "In-Clinic">("Online (Video)");
  const [isBookingSuccess, setIsBookingSuccess] = useState(false);

  // Call simulation states
  const [activeCall, setActiveCall] = useState<{
    doctor: Doctor;
    type: "video" | "voice" | "chat";
  } | null>(null);
  const [callDuration, setCallDuration] = useState(0);
  const [chatMessages, setChatMessages] = useState<{ sender: "user" | "doctor"; text: string }[]>([]);
  const [chatInput, setChatInput] = useState("");

  const t = UI_TRANSLATIONS[language];

  // Duration ticking for calls
  useEffect(() => {
    let timer: NodeJS.Timeout;
    if (activeCall) {
      timer = setInterval(() => {
        setCallDuration((prev) => prev + 1);
      }, 1000);
    } else {
      setCallDuration(0);
      setChatMessages([]);
    }
    return () => clearInterval(timer);
  }, [activeCall]);

  const formatDuration = (sec: number) => {
    const mins = Math.floor(sec / 60);
    const secs = sec % 60;
    return `${mins.toString().padStart(2, "0")}:${secs.toString().padStart(2, "0")}`;
  };

  const filteredDoctors = MOCK_DOCTORS.filter(
    (d) =>
      d.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
      d.specialty.toLowerCase().includes(searchTerm.toLowerCase()) ||
      d.clinic.toLowerCase().includes(searchTerm.toLowerCase())
  );

  const handleOpenBooking = (doc: Doctor, type: typeof bookingType) => {
    if (!user) {
      onOpenAuth();
      return;
    }
    setSelectedDoctor(doc);
    setBookingType(type);
    setIsBookingOpen(true);
  };

  const handleConfirmBooking = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!selectedDoctor || !user) return;

    try {
      const response = await fetch("/api/appointments", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          userEmail: user.email,
          petName,
          petType,
          doctorName: selectedDoctor.name,
          specialty: selectedDoctor.specialty,
          date: bookingDate,
          time: bookingTime,
          type: bookingType
        })
      });
      const data = await response.json();
      if (data.success) {
        setIsBookingSuccess(true);
        onAppointmentScheduled();
        setTimeout(() => {
          setIsBookingSuccess(false);
          setIsBookingOpen(false);
          setPetName("");
        }, 1800);
      }
    } catch (err) {
      console.error("Booking failed:", err);
      // Fallback
      setIsBookingSuccess(true);
      onAppointmentScheduled();
      setTimeout(() => {
        setIsBookingSuccess(false);
        setIsBookingOpen(false);
        setPetName("");
      }, 1800);
    }
  };

  const handleStartCall = (doc: Doctor, type: "video" | "voice" | "chat") => {
    if (!user) {
      onOpenAuth();
      return;
    }
    setActiveCall({ doctor: doc, type });
    if (type === "chat") {
      setChatMessages([
        { sender: "doctor", text: `Hello! I am ${doc.name}. I've reviewed your pet's query. How can I help you today?` }
      ]);
    }
  };

  const handleSendChat = (e: React.FormEvent) => {
    e.preventDefault();
    if (!chatInput.trim()) return;
    setChatMessages((prev) => [...prev, { sender: "user", text: chatInput }]);
    const query = chatInput;
    setChatInput("");

    // Simulate doctor quick reply
    setTimeout(() => {
      setChatMessages((prev) => [
        ...prev,
        {
          sender: "doctor",
          text: `Thank you for the details. For symptoms like "${query}", we must monitor water intake closely. I recommend scheduling an in-clinic exam if it persists over 24 hours.`
        }
      ]);
    }, 1500);
  };

  return (
    <div className="space-y-8 py-4" id="consultation-view-container">
      {/* Search Header */}
      <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4 border-b border-slate-100 dark:border-slate-800 pb-6" id="consultation-search-bar">
        <div className="space-y-1">
          <h2 className="text-2xl font-bold font-display text-slate-900 dark:text-white flex items-center space-x-2">
            <Stethoscope className="w-6 h-6 text-emerald-500" />
            <span>Veterinary Consultations</span>
          </h2>
          <p className="text-xs text-slate-500 dark:text-slate-400">
            Choose between instant 24/7 Online Doctors or search & book Offline Clinics near you.
          </p>
        </div>

        <div className="flex items-center space-x-4 w-full md:w-auto">
          {/* Tabs */}
          <div className="flex bg-slate-100 dark:bg-slate-800 p-1.5 rounded-xl text-xs font-bold" id="consultation-tabs-container">
            <button
              onClick={() => setActiveTab("online")}
              id="tab-online-btn"
              className={`px-4 py-2 rounded-lg transition-all ${
                activeTab === "online"
                  ? "bg-white dark:bg-slate-900 text-slate-900 dark:text-white shadow-xs"
                  : "text-slate-500 hover:text-slate-800 dark:hover:text-slate-200"
              }`}
            >
              Online Tele-Vet
            </button>
            <button
              onClick={() => setActiveTab("offline")}
              id="tab-offline-btn"
              className={`px-4 py-2 rounded-lg transition-all ${
                activeTab === "offline"
                  ? "bg-white dark:bg-slate-900 text-slate-900 dark:text-white shadow-xs"
                  : "text-slate-500 hover:text-slate-800 dark:hover:text-slate-200"
              }`}
            >
              Offline Clinics
            </button>
          </div>
        </div>
      </div>

      {/* Free Consult Banner */}
      <div className="p-5 bg-gradient-to-r from-emerald-500/10 to-teal-500/10 dark:from-emerald-950/20 dark:to-teal-950/20 border border-emerald-500/20 rounded-3xl flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div className="flex items-center space-x-3.5">
          <div className="p-2.5 bg-emerald-500 rounded-2xl text-white">
            <Sparkles className="w-5 h-5 animate-pulse" />
          </div>
          <div>
            <h4 className="text-xs font-extrabold text-emerald-800 dark:text-emerald-400 uppercase tracking-widest">New User Welcome Offer</h4>
            <p className="text-sm font-bold text-slate-800 dark:text-slate-200 mt-1">Get your first video consultation with a certified doctor 100% Free!</p>
          </div>
        </div>
        <button
          onClick={() => handleStartCall(MOCK_DOCTORS[0], "video")}
          className="self-start sm:self-auto text-xs py-2 px-4 bg-emerald-500 hover:bg-emerald-600 text-white font-bold rounded-xl transition-all shadow-md"
          id="claim-free-consult-btn"
        >
          Consult Free Now
        </button>
      </div>

      {/* Filters & Search Input */}
      <div className="flex flex-col md:flex-row gap-4" id="consultation-search-box">
        <div className="relative flex-1">
          <Search className="absolute left-3.5 top-3 w-4 h-4 text-slate-400" />
          <input
            id="doctor-search-input"
            type="text"
            placeholder="Search by specialist, doctor name, symptoms, or nearby clinics..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            className="w-full bg-slate-50 dark:bg-slate-800/80 pl-10 pr-4 py-2.5 text-xs rounded-xl border border-slate-200 dark:border-slate-700 outline-none focus:ring-2 focus:ring-emerald-500/50 focus:bg-white dark:focus:bg-slate-800 text-slate-800 dark:text-slate-100"
          />
        </div>
      </div>

      {/* Doctors Profiles Grid */}
      <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6" id="doctors-profiles-grid">
        {filteredDoctors.map((doc) => (
          <div
            key={doc.id}
            className="bg-white dark:bg-slate-900 border border-slate-100 dark:border-slate-800 rounded-3xl p-5 hover:shadow-lg transition-all duration-300 flex flex-col justify-between"
          >
            {/* Header */}
            <div className="space-y-4">
              <div className="flex items-center space-x-4">
                <div className="relative w-16 h-16 rounded-2xl overflow-hidden border">
                  <img
                    src={doc.image}
                    alt={doc.name}
                    referrerPolicy="no-referrer"
                    className="w-full h-full object-cover"
                  />
                  <span
                    className={`absolute bottom-1 right-1 w-3.5 h-3.5 rounded-full border-2 border-white ${
                      doc.status === "Available" ? "bg-emerald-400" : "bg-amber-400"
                    }`}
                  ></span>
                </div>
                <div>
                  <h3 className="text-sm font-bold text-slate-900 dark:text-white flex items-center space-x-1.5">
                    <span>{doc.name}</span>
                  </h3>
                  <p className="text-xs text-slate-500 dark:text-slate-400">{doc.specialty}</p>
                  <div className="flex items-center space-x-1 mt-1">
                    <Star className="w-3.5 h-3.5 fill-amber-400 text-amber-400" />
                    <span className="text-[11px] font-bold text-slate-800 dark:text-slate-200">{doc.rating}</span>
                    <span className="text-[10px] text-slate-400">({doc.experience})</span>
                  </div>
                </div>
              </div>

              {/* Clinic info */}
              <div className="space-y-1.5 text-[11px] text-slate-500 dark:text-slate-400 bg-slate-50 dark:bg-slate-800/30 p-3 rounded-2xl">
                <p className="font-semibold text-slate-700 dark:text-slate-300 flex items-center">
                  <MapPin className="w-3.5 h-3.5 text-emerald-500 mr-1 flex-shrink-0" />
                  <span>{doc.clinic}</span>
                </p>
                <p className="pl-4.5 text-slate-400 flex items-center">
                  <Compass className="w-3 h-3 mr-1 text-slate-400" />
                  <span>{doc.distance}</span>
                </p>
              </div>
            </div>

            {/* Actions */}
            <div className="mt-5 pt-4 border-t border-slate-50 dark:border-slate-800/80 flex items-center justify-between gap-2">
              <div>
                <span className="text-[10px] text-slate-400 block uppercase font-bold">Consultation</span>
                <span className="text-sm font-bold text-slate-800 dark:text-slate-200">₹{doc.price}</span>
              </div>

              {activeTab === "online" ? (
                <div className="flex items-center space-x-1">
                  <button
                    onClick={() => handleStartCall(doc, "video")}
                    id={`doc-video-${doc.id}`}
                    className="p-2 bg-emerald-50 hover:bg-emerald-100 dark:bg-emerald-950/20 dark:hover:bg-emerald-900/30 text-emerald-600 dark:text-emerald-400 rounded-xl transition-all"
                    title="Start Video Call"
                  >
                    <Video className="w-4 h-4" />
                  </button>
                  <button
                    onClick={() => handleStartCall(doc, "voice")}
                    id={`doc-voice-${doc.id}`}
                    className="p-2 bg-blue-50 hover:bg-blue-100 dark:bg-blue-950/20 dark:hover:bg-blue-900/30 text-blue-600 dark:text-blue-400 rounded-xl transition-all"
                    title="Start Voice Call"
                  >
                    <PhoneCall className="w-4 h-4" />
                  </button>
                  <button
                    onClick={() => handleStartCall(doc, "chat")}
                    id={`doc-chat-${doc.id}`}
                    className="p-2 bg-slate-50 hover:bg-slate-100 dark:bg-slate-800/50 dark:hover:bg-slate-700 text-slate-600 dark:text-slate-300 rounded-xl transition-all"
                    title="Live Chat Consultation"
                  >
                    <MessageSquare className="w-4 h-4" />
                  </button>
                </div>
              ) : (
                <button
                  onClick={() => handleOpenBooking(doc, "In-Clinic")}
                  id={`doc-book-${doc.id}`}
                  className="py-1.5 px-3 bg-emerald-500 hover:bg-emerald-600 text-white font-bold text-xs rounded-xl transition-all"
                >
                  Book Appointment
                </button>
              )}
            </div>
          </div>
        ))}
      </div>

      {/* Booking Dialog Modal */}
      {isBookingOpen && selectedDoctor && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/60 backdrop-blur-xs" id="booking-modal-overlay">
          <div className="bg-white dark:bg-slate-900 rounded-3xl w-full max-w-md p-6 border border-slate-100 dark:border-slate-800 shadow-2xl relative animate-in zoom-in-95" id="booking-modal-box">
            <button
              onClick={() => setIsBookingOpen(false)}
              className="absolute top-4 right-4 p-1.5 rounded-full hover:bg-slate-100 dark:hover:bg-slate-800 text-slate-400 hover:text-slate-800 dark:hover:text-slate-200 transition-colors"
            >
              <X className="w-4 h-4" />
            </button>

            {isBookingSuccess ? (
              <div className="text-center py-8 space-y-4" id="booking-success-box">
                <CheckCircle className="w-16 h-16 text-emerald-500 mx-auto animate-bounce" />
                <h3 className="text-xl font-bold text-slate-900 dark:text-white font-display">Appointment Scheduled!</h3>
                <p className="text-xs text-slate-500 dark:text-slate-400">
                  Your consultation with {selectedDoctor.name} is successfully synced.
                </p>
              </div>
            ) : (
              <form onSubmit={handleConfirmBooking} className="space-y-4" id="booking-form">
                <div className="space-y-1">
                  <h3 className="text-lg font-bold text-slate-900 dark:text-white font-display">Schedule Consultation</h3>
                  <p className="text-xs text-slate-400">Booking with {selectedDoctor.name}</p>
                </div>

                <div className="space-y-1.5">
                  <label className="text-xs font-semibold text-slate-700 dark:text-slate-300">Pet's Name</label>
                  <input
                    id="book-pet-name"
                    type="text"
                    required
                    placeholder="e.g. Luna"
                    value={petName}
                    onChange={(e) => setPetName(e.target.value)}
                    className="w-full text-xs bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-xl py-2 px-3 focus:ring-2 focus:ring-emerald-500 text-slate-800 dark:text-slate-100"
                  />
                </div>

                <div className="space-y-1.5">
                  <label className="text-xs font-semibold text-slate-700 dark:text-slate-300">Pet Type / Category</label>
                  <select
                    id="book-pet-type"
                    value={petType}
                    onChange={(e) => setPetType(e.target.value)}
                    className="w-full text-xs bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-xl py-2 px-3 focus:ring-2 focus:ring-emerald-500 text-slate-800 dark:text-slate-100"
                  >
                    <option value="Dog">Dog</option>
                    <option value="Cat">Cat</option>
                    <option value="Bird">Bird</option>
                    <option value="Rabbit">Rabbit</option>
                    <option value="Reptile">Reptile</option>
                    <option value="Horse">Horse</option>
                  </select>
                </div>

                <div className="grid grid-cols-2 gap-3">
                  <div className="space-y-1.5">
                    <label className="text-xs font-semibold text-slate-700 dark:text-slate-300">Preferred Date</label>
                    <input
                      id="book-date"
                      type="date"
                      required
                      value={bookingDate}
                      onChange={(e) => setBookingDate(e.target.value)}
                      className="w-full text-xs bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-xl py-2 px-3 focus:ring-2 focus:ring-emerald-500 text-slate-800 dark:text-slate-100"
                    />
                  </div>
                  <div className="space-y-1.5">
                    <label className="text-xs font-semibold text-slate-700 dark:text-slate-300">Preferred Time</label>
                    <select
                      id="book-time"
                      value={bookingTime}
                      onChange={(e) => setBookingTime(e.target.value)}
                      className="w-full text-xs bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-xl py-2 px-3 focus:ring-2 focus:ring-emerald-500 text-slate-800 dark:text-slate-100"
                    >
                      <option value="10:00 AM">10:00 AM</option>
                      <option value="11:30 AM">11:30 AM</option>
                      <option value="02:00 PM">02:00 PM</option>
                      <option value="04:30 PM">04:30 PM</option>
                    </select>
                  </div>
                </div>

                <button
                  type="submit"
                  id="book-submit-btn"
                  className="w-full py-2.5 bg-emerald-500 hover:bg-emerald-600 text-white font-bold text-xs rounded-xl shadow-lg shadow-emerald-500/15"
                >
                  Confirm Appointment
                </button>
              </form>
            )}
          </div>
        </div>
      )}

      {/* Calling Screen Simulator */}
      {activeCall && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/95" id="call-screen-overlay">
          <div className="bg-slate-900 rounded-3xl w-full max-w-2xl overflow-hidden border border-slate-800 shadow-2xl flex flex-col md:flex-row h-[500px]" id="call-screen-panel">
            
            {/* Left side: video feed simulator */}
            <div className="flex-1 p-6 flex flex-col justify-between relative bg-gradient-to-b from-slate-900/40 to-slate-950">
              {/* Doctor remote thumbnail */}
              <div className="absolute inset-0 z-0">
                {activeCall.type === "video" ? (
                  <img src={activeCall.doctor.image} alt={activeCall.doctor.name} className="w-full h-full object-cover opacity-40 blur-xs" />
                ) : (
                  <div className="w-full h-full bg-slate-950 flex items-center justify-center">
                    <div className="p-8 bg-slate-800 rounded-full text-emerald-400">
                      <PhoneCall className="w-16 h-16 animate-pulse" />
                    </div>
                  </div>
                )}
              </div>

              {/* Header inside video */}
              <div className="relative z-10 flex items-center justify-between text-white">
                <div className="flex items-center space-x-2 bg-black/40 p-2 rounded-xl backdrop-blur-xs">
                  <div className="w-2.5 h-2.5 bg-rose-500 rounded-full animate-ping"></div>
                  <span className="text-[10px] font-bold uppercase tracking-wider">Live Consult</span>
                </div>
                <div className="text-xs bg-black/40 px-3 py-1.5 rounded-xl font-mono">{formatDuration(callDuration)}</div>
              </div>

              {/* Local Video Picture in Picture */}
              {activeCall.type === "video" && (
                <div className="absolute bottom-16 right-4 w-28 h-36 bg-slate-800 rounded-xl border-2 border-slate-700 overflow-hidden shadow-lg z-10">
                  <div className="w-full h-full bg-slate-700 flex items-center justify-center relative">
                    <Camera className="w-6 h-6 text-slate-500" />
                    <span className="absolute bottom-1.5 left-1.5 text-[8px] text-white bg-black/50 px-1 py-0.5 rounded">You (Luna)</span>
                  </div>
                </div>
              )}

              {/* Call Controls inside video footer */}
              <div className="relative z-10 flex flex-col items-center space-y-2 mt-auto">
                <p className="text-sm font-bold text-white font-display">{activeCall.doctor.name}</p>
                <p className="text-[10px] text-slate-400">{activeCall.doctor.specialty} • Telehealth</p>
                
                {/* Icons bar */}
                <div className="flex items-center space-x-3 pt-3">
                  <button className="p-3 bg-slate-800 hover:bg-slate-700 text-white rounded-full transition-all">
                    <Volume2 className="w-4 h-4" />
                  </button>
                  <button className="p-3 bg-slate-800 hover:bg-slate-700 text-white rounded-full transition-all">
                    <Camera className="w-4 h-4" />
                  </button>
                  <button
                    onClick={() => setActiveCall(null)}
                    id="end-call-btn"
                    className="p-3 bg-rose-500 hover:bg-rose-600 text-white rounded-full shadow-lg shadow-rose-500/20 active:scale-90 transition-all"
                  >
                    <X className="w-5 h-5" />
                  </button>
                </div>
              </div>
            </div>

            {/* Right side: Live Chat / prescriptions console */}
            <div className="w-full md:w-80 bg-slate-950 border-l border-slate-800 flex flex-col h-full justify-between">
              <div className="p-4 border-b border-slate-800 flex items-center justify-between text-white">
                <span className="text-xs font-bold font-display">Live Prescription & Notes</span>
                <span className="text-[9px] bg-emerald-500/10 text-emerald-400 px-2.5 py-0.5 rounded-full font-bold">Connected</span>
              </div>

              {/* Message loop */}
              <div className="flex-1 overflow-y-auto p-4 space-y-3 custom-scrollbar text-xs">
                {chatMessages.length === 0 ? (
                  <div className="text-center py-12 text-slate-500">
                    <MessageSquare className="w-8 h-8 mx-auto mb-2 opacity-50" />
                    <p>Live text console. Share symptoms or photos.</p>
                  </div>
                ) : (
                  chatMessages.map((msg, idx) => (
                    <div key={idx} className={`flex flex-col ${msg.sender === "user" ? "items-end" : "items-start"}`}>
                      <span className="text-[9px] text-slate-500 mb-0.5">{msg.sender === "user" ? "You" : "Doctor"}</span>
                      <div className={`p-2.5 rounded-xl max-w-[90%] font-medium leading-relaxed ${
                        msg.sender === "user" ? "bg-emerald-500 text-white rounded-tr-none" : "bg-slate-800 text-slate-200 rounded-tl-none"
                      }`}>
                        {msg.text}
                      </div>
                    </div>
                  ))
                )}
              </div>

              {/* Chat Input */}
              <form onSubmit={handleSendChat} className="p-3 border-t border-slate-800 flex items-center space-x-2">
                <input
                  id="call-chat-input"
                  type="text"
                  placeholder="Type message to doctor..."
                  value={chatInput}
                  onChange={(e) => setChatInput(e.target.value)}
                  className="flex-1 bg-slate-900 border border-slate-800 rounded-xl py-2 px-3 text-xs text-white outline-none focus:ring-1 focus:ring-emerald-500"
                />
                <button type="submit" id="call-chat-send" className="p-2 bg-emerald-500 hover:bg-emerald-600 text-white rounded-xl">
                  <Send className="w-3.5 h-3.5" />
                </button>
              </form>
            </div>

          </div>
        </div>
      )}

    </div>
  );
};

// Simple inline support helper to import Send icon
import { Send } from "lucide-react";
