import React, { useState, useRef } from "react";
import { Language, BreedDetail } from "../types";
import { UI_TRANSLATIONS } from "./LanguageSelector";
import {
  Sparkles,
  Send,
  Upload,
  AlertCircle,
  FileImage,
  Loader2,
  Trash2,
  ShieldCheck,
  Heart,
  Clock,
  Activity,
  UserCheck,
  Camera
} from "lucide-react";

interface Props {
  language: Language;
}

interface ChatMessage {
  role: "user" | "assistant";
  content: string;
}

export const AiAssistantView: React.FC<Props> = ({ language }) => {
  const [messages, setMessages] = useState<ChatMessage[]>([
    {
      role: "assistant",
      content: `Hello! I am **PetCare AI**, your veterinary health, nutrition, and training companion. 🐾\n\nHow can I help you care for your pet today? Feel free to ask about:\n- 🏥 **Symptoms & Health Concerns**\n- 🥩 **Diet and Feeding Plans**\n- ✂️ **Grooming Routines**\n- 🐕 **Training, Aggression, or Anxiety relief**\n- 🍼 **Breeding & Newborn Care**\n\n*(You can also use the **Breed Scanner** below to identify any pet and receive detailed, breed-specific guidelines!)*`
    }
  ]);
  const [inputText, setInputText] = useState("");
  const [chatLoading, setChatLoading] = useState(false);

  // Vision scanner states
  const [imageFile, setImageFile] = useState<string | null>(null);
  const [visionLoading, setVisionLoading] = useState(false);
  const [breedResult, setBreedResult] = useState<BreedDetail | null>(null);
  const [visionError, setVisionError] = useState("");

  const fileInputRef = useRef<HTMLInputElement>(null);
  const chatEndRef = useRef<HTMLDivElement>(null);

  const t = UI_TRANSLATIONS[language];

  // Quick prompt suggestions
  const suggestionPrompts = [
    { label: "🐶 Puppy vaccinations?", text: "What is the recommended core vaccination schedule for a newborn puppy?" },
    { label: "🐈 Cat hairball remedies?", text: "My Persian cat is shedding hair and vomiting hairballs. What home remedies or diet should I provide?" },
    { label: "🐠 Fish water quality?", text: "How often should I change aquarium water and check nitrogen levels for goldfishes?" },
    { label: "🥗 Dog diet guide?", text: "Can you design a balanced diet plan for a 2-year old Golden Retriever dog?" }
  ];

  // Test images so the user can try breed identification instantly
  const demoImages = [
    {
      name: "Golden Retriever Dog",
      url: "https://images.unsplash.com/photo-1552053831-71594a27632d?w=500&auto=format&fit=crop&q=60"
    },
    {
      name: "Persian Cat",
      url: "https://images.unsplash.com/photo-1618826411640-d6df44dd3f7a?w=500&auto=format&fit=crop&q=60"
    }
  ];

  const handleSendMessage = async (e?: React.FormEvent, customText?: string) => {
    if (e) e.preventDefault();
    const query = customText || inputText;
    if (!query.trim()) return;

    const userMsg: ChatMessage = { role: "user", content: query };
    const newMessages = [...messages, userMsg];
    setMessages(newMessages);
    setInputText("");
    setChatLoading(true);

    // Scroll to bottom
    setTimeout(() => chatEndRef.current?.scrollIntoView({ behavior: "smooth" }), 50);

    try {
      const response = await fetch("/api/chat", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          message: query,
          history: newMessages.slice(0, -1).map(m => ({ role: m.role === "user" ? "user" : "assistant", content: m.content })),
          language: language
        })
      });
      const data = await response.json();
      if (data.text) {
        setMessages((prev) => [...prev, { role: "assistant", content: data.text }]);
      } else {
        setMessages((prev) => [...prev, { role: "assistant", content: "Sorry, I had trouble parsing the response." }]);
      }
    } catch (err) {
      setMessages((prev) => [
        ...prev,
        { role: "assistant", content: "Error communicating with the pet care backend. Please try again." }
      ]);
    } finally {
      setChatLoading(false);
      setTimeout(() => chatEndRef.current?.scrollIntoView({ behavior: "smooth" }), 50);
    }
  };

  const clearChat = () => {
    setMessages([
      {
        role: "assistant",
        content: `Chat history cleared. I am ready for your pet care questions in **${language}**!`
      }
    ]);
  };

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      convertToBase64(file);
    }
  };

  const convertToBase64 = (file: File) => {
    const reader = new FileReader();
    reader.readAsDataURL(file);
    reader.onload = () => {
      setImageFile(reader.result as string);
      setBreedResult(null);
      setVisionError("");
    };
    reader.onerror = () => {
      setVisionError("Could not parse file. Try another format.");
    };
  };

  const handleSelectDemoImage = async (url: string) => {
    setVisionLoading(true);
    setVisionError("");
    setImageFile(url);
    try {
      // Fetch image from unsplash and convert to base64
      const res = await fetch(url);
      const blob = await res.blob();
      const reader = new FileReader();
      reader.readAsDataURL(blob);
      reader.onloadend = () => {
        setImageFile(reader.result as string);
        setVisionLoading(false);
      };
    } catch (err) {
      setVisionError("Failed to load demo image base64 conversion. Please upload a local file instead.");
      setVisionLoading(false);
    }
  };

  const handleAnalyzeImage = async () => {
    if (!imageFile) return;
    setVisionLoading(true);
    setVisionError("");

    try {
      const response = await fetch("/api/identify-breed", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          image: imageFile,
          language: language
        })
      });
      const data = await response.json();
      if (data.breed) {
        setBreedResult(data);
      } else {
        setVisionError("Analysis complete, but could not retrieve standard structured properties.");
      }
    } catch (err) {
      setVisionError("Error processing image analysis. Standard system timeout.");
    } finally {
      setVisionLoading(false);
    }
  };

  return (
    <div className="grid lg:grid-cols-12 gap-8 py-4" id="ai-assistant-container">
      {/* LEFT: Complete PetCare AI Conversational Assistant */}
      <div className="lg:col-span-7 flex flex-col h-[650px] bg-white dark:bg-slate-900 border border-slate-100 dark:border-slate-800 rounded-3xl overflow-hidden shadow-xs" id="chat-card-panel">
        <div className="p-4 bg-slate-900 text-white flex items-center justify-between">
          <div className="flex items-center space-x-3">
            <div className="p-2 bg-emerald-500 rounded-xl">
              <Sparkles className="w-5 h-5 text-white animate-spin-slow" />
            </div>
            <div>
              <h3 className="text-sm font-bold font-display">PetCare Intelligent AI</h3>
              <p className="text-[10px] text-emerald-400 font-semibold flex items-center">
                <span className="w-2 h-2 rounded-full bg-emerald-400 mr-1.5 animate-pulse"></span>
                <span>Active • Online Veterinary Core</span>
              </p>
            </div>
          </div>
          <button
            onClick={clearChat}
            className="p-2 rounded-lg hover:bg-slate-800 text-slate-400 hover:text-white transition-colors"
            title="Clear Chat History"
            id="clear-chat-btn"
          >
            <Trash2 className="w-4 h-4" />
          </button>
        </div>

        {/* Chat Bubbles */}
        <div className="flex-1 overflow-y-auto p-4 space-y-4 custom-scrollbar" id="chat-messages-box">
          {messages.map((m, i) => (
            <div key={i} className={`flex ${m.role === "user" ? "justify-end" : "justify-start"}`}>
              <div
                className={`max-w-[85%] rounded-2xl p-4 text-xs leading-relaxed shadow-xs ${
                  m.role === "user"
                    ? "bg-emerald-500 text-white rounded-br-none"
                    : "bg-slate-50 dark:bg-slate-800/80 text-slate-800 dark:text-slate-100 rounded-bl-none border border-slate-100 dark:border-slate-800"
                }`}
              >
                <div className="whitespace-pre-wrap font-sans">
                  {m.content.split("\n\n").map((para, pIdx) => {
                    // Match basic bold identifiers
                    let rendered = para;
                    const matches = para.match(/\*\*(.*?)\*\*/g);
                    if (matches) {
                      matches.forEach((match) => {
                        const cleanText = match.replace(/\*\*/g, "");
                        rendered = rendered.replace(match, `<strong>${cleanText}</strong>`);
                      });
                    }

                    return (
                      <p
                        key={pIdx}
                        className="mb-2 last:mb-0"
                        dangerouslySetInnerHTML={{ __html: rendered }}
                      ></p>
                    );
                  })}
                </div>
              </div>
            </div>
          ))}

          {chatLoading && (
            <div className="flex justify-start">
              <div className="bg-slate-50 dark:bg-slate-800 rounded-2xl rounded-bl-none p-4 text-xs text-slate-500 dark:text-slate-400 border border-slate-100 dark:border-slate-800 flex items-center space-x-2">
                <Loader2 className="w-4 h-4 animate-spin text-emerald-500" />
                <span>PetCare AI is formulating veterinary guidelines...</span>
              </div>
            </div>
          )}
          <div ref={chatEndRef} />
        </div>

        {/* Suggestion Prompts */}
        {messages.length <= 1 && (
          <div className="p-3 border-t border-slate-50 dark:border-slate-800/50 bg-slate-50/50 dark:bg-slate-900/50" id="chat-suggestions">
            <p className="text-[10px] text-slate-400 font-bold uppercase tracking-wider mb-2">Suggested Topics:</p>
            <div className="grid grid-cols-2 gap-2">
              {suggestionPrompts.map((p, idx) => (
                <button
                  key={idx}
                  id={`chat-suggestion-btn-${idx}`}
                  onClick={() => handleSendMessage(undefined, p.text)}
                  className="text-left text-[11px] p-2 rounded-xl bg-white dark:bg-slate-800 hover:bg-slate-100 dark:hover:bg-slate-700 text-slate-700 dark:text-slate-300 border border-slate-200 dark:border-slate-700 font-medium transition-colors line-clamp-1"
                >
                  {p.label}
                </button>
              ))}
            </div>
          </div>
        )}

        {/* Input Form */}
        <form onSubmit={handleSendMessage} className="p-4 border-t border-slate-100 dark:border-slate-800 flex items-center space-x-2 bg-slate-50/30" id="chat-input-form">
          <input
            id="chat-text-input"
            type="text"
            placeholder={`Ask about vaccinations, symptoms, home care in ${language}...`}
            value={inputText}
            onChange={(e) => setInputText(e.target.value)}
            disabled={chatLoading}
            className="flex-1 bg-white dark:bg-slate-800 text-slate-800 dark:text-slate-100 text-sm py-2.5 px-4 rounded-xl border border-slate-200 dark:border-slate-700 focus:outline-none focus:ring-2 focus:ring-emerald-500/50"
          />
          <button
            type="submit"
            id="chat-send-btn"
            disabled={chatLoading || !inputText.trim()}
            className="p-2.5 bg-emerald-500 hover:bg-emerald-600 disabled:bg-slate-200 dark:disabled:bg-slate-800 disabled:text-slate-400 text-white rounded-xl shadow-md shadow-emerald-500/10 active:scale-95 transition-all"
          >
            <Send className="w-4 h-4" />
          </button>
        </form>

        <div className="p-2.5 bg-rose-500/5 border-t border-rose-500/10 text-[9px] text-rose-600/90 dark:text-rose-400/90 text-center flex items-center justify-center space-x-1.5 font-medium">
          <AlertCircle className="w-3.5 h-3.5 flex-shrink-0 text-rose-500" />
          <span>This information is educational and should not replace professional veterinary advice. Contact a veterinarian for emergencies.</span>
        </div>
      </div>

      {/* RIGHT: AI breed identification scanner */}
      <div className="lg:col-span-5 space-y-6" id="breed-scanner-panel">
        <div className="p-6 bg-white dark:bg-slate-900 border border-slate-100 dark:border-slate-800 rounded-3xl shadow-xs space-y-5">
          <div className="space-y-1">
            <h3 className="text-base font-bold font-display text-slate-900 dark:text-white flex items-center space-x-2">
              <Camera className="w-5 h-5 text-emerald-500" />
              <span>AI Breed Identification Scanner</span>
            </h3>
            <p className="text-xs text-slate-500 dark:text-slate-400">
              Drag and drop or upload a high-quality pet photo to detect likely breed, lifespans, characteristics, and custom dietary rules.
            </p>
          </div>

          {/* Upload Box */}
          <div
            id="drag-drop-zone"
            onClick={() => fileInputRef.current?.click()}
            className="border-2 border-dashed border-slate-200 dark:border-slate-800 hover:border-emerald-400 rounded-2xl p-6 text-center cursor-pointer bg-slate-50/50 dark:bg-slate-950/20 hover:bg-emerald-50/10 transition-all group"
          >
            <input
              type="file"
              ref={fileInputRef}
              onChange={handleFileChange}
              accept="image/*"
              className="hidden"
              id="breed-file-input"
            />

            {imageFile ? (
              <div className="space-y-3 relative">
                <img
                  src={imageFile}
                  alt="Pet preview"
                  referrerPolicy="no-referrer"
                  className="max-h-48 mx-auto rounded-xl object-cover shadow-md border"
                />
                <p className="text-[11px] text-slate-500 font-medium">Click to replace photo</p>
              </div>
            ) : (
              <div className="space-y-2 py-4">
                <Upload className="w-8 h-8 text-slate-400 group-hover:text-emerald-500 mx-auto transition-colors" />
                <p className="text-xs font-bold text-slate-700 dark:text-slate-200">Drag & Drop or Click to Upload</p>
                <p className="text-[10px] text-slate-400">PNG, JPG or JPEG (Maximum 10MB)</p>
              </div>
            )}
          </div>

          {/* Test demo photos */}
          {!imageFile && (
            <div className="space-y-2" id="demo-photos-container">
              <p className="text-[10px] text-slate-400 font-bold uppercase tracking-wider">No Photo? Try these demo pets:</p>
              <div className="grid grid-cols-2 gap-3">
                {demoImages.map((img, i) => (
                  <button
                    key={i}
                    id={`demo-photo-btn-${i}`}
                    onClick={() => handleSelectDemoImage(img.url)}
                    className="flex items-center space-x-2 p-1.5 border border-slate-200 dark:border-slate-800 hover:border-emerald-400 rounded-xl bg-slate-50/30 text-left hover:bg-slate-50 transition-all group"
                  >
                    <img src={img.url} alt={img.name} className="w-10 h-10 rounded-lg object-cover" />
                    <span className="text-[10px] font-bold text-slate-700 dark:text-slate-300 group-hover:text-emerald-600 dark:group-hover:text-emerald-400 truncate">{img.name}</span>
                  </button>
                ))}
              </div>
            </div>
          )}

          {/* Error Banner */}
          {visionError && (
            <div className="p-3 text-xs text-red-600 bg-red-50 dark:bg-red-950/20 border border-red-200 dark:border-red-900/30 rounded-xl">
              {visionError}
            </div>
          )}

          {/* Actions */}
          {imageFile && !breedResult && (
            <button
              onClick={handleAnalyzeImage}
              disabled={visionLoading}
              id="analyze-image-btn"
              className="w-full py-2.5 bg-emerald-500 hover:bg-emerald-600 disabled:bg-slate-200 text-white font-semibold text-sm rounded-xl shadow-lg shadow-emerald-500/15 active:scale-98 transition-all flex items-center justify-center space-x-2"
            >
              {visionLoading ? (
                <>
                  <Loader2 className="w-4 h-4 animate-spin" />
                  <span>AI breed identification parsing...</span>
                </>
              ) : (
                <>
                  <Sparkles className="w-4.5 h-4.5" />
                  <span>Identify Likely Breed</span>
                </>
              )}
            </button>
          )}

          {/* Breed Analysis Report Card */}
          {breedResult && (
            <div className="space-y-4 pt-2 border-t border-slate-100 dark:border-slate-800/80 animate-in fade-in slide-in-from-top-3 duration-200" id="breed-result-card">
              <div className="flex items-center justify-between">
                <div>
                  <span className="text-[10px] bg-emerald-500/10 text-emerald-600 dark:text-emerald-400 font-bold uppercase tracking-widest px-2.5 py-1 rounded-full">
                    {breedResult.petType} Breed detected
                  </span>
                  <h4 className="text-lg font-bold font-display text-slate-950 dark:text-white mt-1.5">{breedResult.breed}</h4>
                </div>
                <div className="text-right">
                  <div className="text-2xl font-black font-display text-emerald-500">{breedResult.confidence}%</div>
                  <span className="text-[9px] text-slate-400 font-bold uppercase">Confidence</span>
                </div>
              </div>

              {/* Confidence visual bar */}
              <div className="w-full h-2 bg-slate-100 dark:bg-slate-800 rounded-full overflow-hidden">
                <div className="h-full bg-emerald-500 rounded-full" style={{ width: `${breedResult.confidence}%` }}></div>
              </div>

              <div className="grid grid-cols-2 gap-3" id="breed-highlights-grid">
                <div className="p-3 bg-slate-50 dark:bg-slate-800/50 rounded-xl border border-slate-100 dark:border-slate-800">
                  <span className="text-[9px] text-slate-400 font-bold uppercase block mb-1">Lifespan</span>
                  <div className="text-xs font-bold text-slate-800 dark:text-slate-200 flex items-center space-x-1.5">
                    <Clock className="w-3.5 h-3.5 text-blue-500" />
                    <span>{breedResult.lifespan}</span>
                  </div>
                </div>

                <div className="p-3 bg-slate-50 dark:bg-slate-800/50 rounded-xl border border-slate-100 dark:border-slate-800">
                  <span className="text-[9px] text-slate-400 font-bold uppercase block mb-1">Health Risks</span>
                  <div className="text-xs font-bold text-slate-800 dark:text-slate-200 flex items-center space-x-1.5">
                    <Activity className="w-3.5 h-3.5 text-rose-500" />
                    <span className="truncate">{breedResult.healthIssues?.[0] || "None"}</span>
                  </div>
                </div>
              </div>

              <div className="space-y-2">
                <h5 className="text-[11px] text-slate-400 font-bold uppercase tracking-wider flex items-center space-x-1.5">
                  <UserCheck className="w-3.5 h-3.5 text-emerald-500" />
                  <span>Key Characteristics</span>
                </h5>
                <div className="flex flex-wrap gap-1.5">
                  {(breedResult.characteristics || []).map((c, i) => (
                    <span key={i} className="text-[10px] font-semibold bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-300 px-2.5 py-1 rounded-lg">
                      {c}
                    </span>
                  ))}
                </div>
              </div>

              <div className="space-y-1.5">
                <h5 className="text-[11px] text-slate-400 font-bold uppercase tracking-wider flex items-center space-x-1.5">
                  <Heart className="w-3.5 h-3.5 text-amber-500" />
                  <span>Recommended Diet Plan</span>
                </h5>
                <p className="text-xs text-slate-600 dark:text-slate-300 leading-relaxed font-medium bg-slate-50 dark:bg-slate-800/30 p-3 rounded-xl border border-slate-100/50 dark:border-slate-800">
                  {breedResult.diet}
                </p>
              </div>

              <div className="space-y-1.5">
                <h5 className="text-[11px] text-slate-400 font-bold uppercase tracking-wider flex items-center space-x-1.5">
                  <ShieldCheck className="w-3.5 h-3.5 text-blue-500" />
                  <span>Grooming Recommendations</span>
                </h5>
                <p className="text-xs text-slate-600 dark:text-slate-300 leading-relaxed font-medium bg-slate-50 dark:bg-slate-800/30 p-3 rounded-xl border border-slate-100/50 dark:border-slate-800">
                  {breedResult.grooming}
                </p>
              </div>

              <button
                onClick={() => {
                  setImageFile(null);
                  setBreedResult(null);
                }}
                id="reset-scanner-btn"
                className="w-full py-2 border border-slate-200 dark:border-slate-800 text-slate-600 dark:text-slate-400 font-medium text-xs rounded-xl hover:bg-slate-50 dark:hover:bg-slate-800 transition-colors"
              >
                Scan Another Pet
              </button>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};
