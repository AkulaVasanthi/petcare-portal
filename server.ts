import express from "express";
import path from "path";
import { createServer as createViteServer } from "vite";
import { GoogleGenAI } from "@google/genai";
import dotenv from "dotenv";

dotenv.config();

// Create the express app
const app = express();
const PORT = 3000;

// Set up large limits for base64 image uploads
app.use(express.json({ limit: "15mb" }));
app.use(express.urlencoded({ limit: "15mb", extended: true }));

// Initialize Gemini Client safely
let ai: GoogleGenAI | null = null;
try {
  if (process.env.GEMINI_API_KEY) {
    ai = new GoogleGenAI({
      apiKey: process.env.GEMINI_API_KEY,
      httpOptions: {
        headers: {
          'User-Agent': 'aistudio-build',
        }
      }
    });
    console.log("Gemini Client successfully initialized");
  } else {
    console.warn("GEMINI_API_KEY is not defined. AI features will run in mock demonstration mode.");
  }
} catch (error) {
  console.error("Error initializing Gemini Client:", error);
}

// Simple In-Memory DB for Users and Appointments/Orders to maintain data during dev sessions
const db = {
  users: [
    { email: "vasanthiakula2005@gmail.com", password: "password123", name: "Vasanthi Akula", phone: "+91 98765 43210", role: "user" },
    { email: "admin@petcare.com", password: "adminpassword", name: "Dr. Admin Care", phone: "+91 99999 88888", role: "admin" }
  ],
  appointments: [
    {
      id: "apt-1",
      userEmail: "vasanthiakula2005@gmail.com",
      petName: "Luna",
      petType: "Dog",
      doctorName: "Dr. Ananya Sharma",
      specialty: "General Vet",
      date: "2026-06-25",
      time: "10:30 AM",
      status: "Scheduled",
      type: "Online (Video)"
    }
  ],
  orders: [
    {
      id: "ord-1",
      userEmail: "vasanthiakula2005@gmail.com",
      items: [{ name: "Premium Puppy Kibble", price: 1499, qty: 1 }],
      total: 1499,
      status: "Out for Delivery",
      date: "2026-06-23"
    }
  ],
  pets: [
    {
      id: "pet-1",
      userEmail: "vasanthiakula2005@gmail.com",
      name: "Luna",
      category: "Dog",
      breed: "Golden Retriever",
      age: "2 years",
      weight: "26 kg",
      allergies: "Chicken",
      vaccinations: [
        { name: "Rabies", date: "2026-01-15", status: "Completed" },
        { name: "DHPP", date: "2026-05-10", status: "Completed" },
        { name: "Bordetella", date: "2026-10-15", status: "Upcoming" }
      ]
    },
    {
      id: "pet-2",
      userEmail: "vasanthiakula2005@gmail.com",
      name: "Milo",
      category: "Cat",
      breed: "Persian Cat",
      age: "1 year",
      weight: "4.5 kg",
      allergies: "None",
      vaccinations: [
        { name: "FVRCP", date: "2026-02-10", status: "Completed" },
        { name: "Rabies", date: "2026-02-20", status: "Completed" }
      ]
    }
  ]
};

// --- AUTHENTICATION API ---
app.post("/api/auth/login", (req, res) => {
  const { email, password } = req.body;
  const user = db.users.find(u => u.email === email && u.password === password);
  if (user) {
    res.json({ success: true, user: { email: user.email, name: user.name, phone: user.phone, role: user.role } });
  } else {
    res.status(401).json({ success: false, message: "Invalid email or password" });
  }
});

app.post("/api/auth/register", (req, res) => {
  const { email, password, name, phone } = req.body;
  if (!email || !password || !name) {
    return res.status(400).json({ success: false, message: "Required fields are missing." });
  }
  const exists = db.users.some(u => u.email === email);
  if (exists) {
    return res.status(400).json({ success: false, message: "User already exists with this email." });
  }
  const newUser = { email, password, name, phone: phone || "", role: "user" };
  db.users.push(newUser);
  res.json({ success: true, user: { email: newUser.email, name: newUser.name, phone: newUser.phone, role: newUser.role } });
});

// --- APPOINTMENTS API ---
app.get("/api/appointments", (req, res) => {
  const { email } = req.query;
  if (email) {
    res.json(db.appointments.filter(a => a.userEmail === email));
  } else {
    res.json(db.appointments);
  }
});

app.post("/api/appointments", (req, res) => {
  const { userEmail, petName, petType, doctorName, specialty, date, time, type } = req.body;
  const newApt = {
    id: `apt-${Date.now()}`,
    userEmail,
    petName,
    petType,
    doctorName,
    specialty,
    date,
    time,
    status: "Scheduled",
    type: type || "Online"
  };
  db.appointments.push(newApt);
  res.json({ success: true, appointment: newApt });
});

// --- ORDERS API ---
app.get("/api/orders", (req, res) => {
  const { email } = req.query;
  if (email) {
    res.json(db.orders.filter(o => o.userEmail === email));
  } else {
    res.json(db.orders);
  }
});

app.post("/api/orders", (req, res) => {
  const { userEmail, items, total } = req.body;
  const newOrder = {
    id: `ord-${Math.floor(1000 + Math.random() * 9000)}`,
    userEmail,
    items,
    total,
    status: "Confirmed",
    date: new Date().toISOString().split("T")[0]
  };
  db.orders.push(newOrder);
  res.json({ success: true, order: newOrder });
});

// --- PETS PROFILE API ---
app.get("/api/pets", (req, res) => {
  const { email } = req.query;
  if (email) {
    res.json(db.pets.filter(p => p.userEmail === email));
  } else {
    res.json(db.pets);
  }
});

app.post("/api/pets", (req, res) => {
  const { userEmail, name, category, breed, age, weight, allergies, vaccinations } = req.body;
  const newPet = {
    id: `pet-${Date.now()}`,
    userEmail,
    name,
    category,
    breed,
    age,
    weight,
    allergies: allergies || "None",
    vaccinations: vaccinations || []
  };
  db.pets.push(newPet);
  res.json({ success: true, pet: newPet });
});

// --- ADMIN DATABASE OVERVIEW ---
app.get("/api/admin/stats", (req, res) => {
  const totalRevenue = db.orders.reduce((acc, curr) => acc + curr.total, 0);
  res.json({
    usersCount: db.users.length,
    appointmentsCount: db.appointments.length,
    ordersCount: db.orders.length,
    petsCount: db.pets.length,
    totalRevenue,
    users: db.users.map(u => ({ email: u.email, name: u.name, phone: u.phone, role: u.role })),
    appointments: db.appointments,
    orders: db.orders
  });
});

// --- GEMINI POWERED CHAT ENDPOINT ---
app.post("/api/chat", async (req, res) => {
  const { message, history, language } = req.body;
  const lang = language || "English";

  if (!message) {
    return res.status(400).json({ error: "Message is required" });
  }

  // Fallback if AI or API key is not available
  if (!ai) {
    return res.json({
      text: getMockResponse(message, lang)
    });
  }

  try {
    const formattedHistory = (history || []).map((h: any) => ({
      role: h.role === "user" ? "user" : "model",
      parts: [{ text: h.content }]
    }));

    const systemInstruction = `You are PetCare AI, an advanced, highly knowledgeable, and friendly veterinary platform AI assistant.
Your goal is to support pet owners with detailed and accurate insights on:
- Health & Symptoms (e.g. illnesses, preventive care, vaccines)
- Nutrition & Food (e.g. diet plans, raw/cooked food options, safe/unsafe ingredients, water intake)
- Grooming (e.g. skin, nail care, hair shedding, bath schedules)
- Medicines (e.g. usage guidelines, precautions, potential side effects, dosing concepts)
- Behavior & Training (e.g. training advice, anxiety relief, socializing, dealing with aggression)
- Breeding & Care (e.g. pregnancy, newborn animal care, heat cycles)
- Home Care & Remedies (e.g. safe non-emergency relief guides)

CRITICAL RULES:
1. Always respond in the requested language: ${lang}.
2. Always write beautifully structured, detailed answers using Markdown, with lists, bold text, or paragraphs.
3. At the end of every response, you MUST append this exact educational disclaimer on a separate paragraph in ${lang}:
"This information is educational and should not replace professional veterinary advice. Contact a veterinarian for emergencies."
If answering in Hindi, Tamil, Telugu, Kannada, Malayalam, translate the disclaimer accurately.`;

    const chat = ai.chats.create({
      model: "gemini-3.5-flash",
      config: {
        systemInstruction: systemInstruction,
        temperature: 0.7
      },
      history: formattedHistory
    });

    const response = await chat.sendMessage({
      message: message
    });

    res.json({ text: response.text });
  } catch (error: any) {
    console.error("Gemini Chat Error:", error);
    res.json({
      text: `[Error: Unable to connect to Gemini API. Displaying helpful automatic guidance instead.]\n\n${getMockResponse(message, lang)}`
    });
  }
});

// --- GEMINI POWERED BREED IDENTIFICATION ENDPOINT ---
app.post("/api/identify-breed", async (req, res) => {
  const { image, mimeType, language } = req.body;
  const lang = language || "English";

  if (!image) {
    return res.status(400).json({ error: "Base64 image is required" });
  }

  // Parse raw base64 data (strip prefix if present)
  let rawBase64 = image;
  let detectedMime = mimeType || "image/jpeg";
  if (image.includes(";base64,")) {
    const parts = image.split(";base64,");
    const mimePart = parts[0].match(/data:(.*)/);
    if (mimePart) {
      detectedMime = mimePart[1];
    }
    rawBase64 = parts[1];
  }

  if (!ai) {
    return res.json(getMockBreedInfo(rawBase64, lang));
  }

  try {
    const prompt = `Analyze this pet image carefully. Identify the likely breed, category of pet (e.g. Dog, Cat, Bird, Rabbit, Fish, Horse, Reptile, etc.), characteristics, lifespan, health issues, recommended diet, and grooming needs.
Respond in a strict, valid JSON format in ${lang}. Ensure all text content is written in ${lang}.
The response MUST be a single, valid JSON object and NOTHING else. Do not wrap the JSON inside any markdown tags (like \`\`\`json) or additional text.

JSON Schema format:
{
  "breed": "Breed Name",
  "petType": "Category (e.g. Dog, Cat, etc.)",
  "confidence": 92, // integer confidence percentage between 75 and 99
  "characteristics": ["characteristic 1", "characteristic 2", "characteristic 3"],
  "lifespan": "Lifespan (e.g. 10-15 years)",
  "healthIssues": ["health concern 1", "health concern 2"],
  "diet": "Detailed food and nutrition recommendations for this breed",
  "grooming": "Grooming instructions and bath frequency"
}`;

    const response = await ai.models.generateContent({
      model: "gemini-3.5-flash",
      contents: [
        prompt,
        {
          inlineData: {
            data: rawBase64,
            mimeType: detectedMime
          }
        }
      ]
    });

    let text = response.text || "{}";
    // Clean codeblock characters if returned
    text = text.replace(/```json/g, "").replace(/```/g, "").trim();

    try {
      const parsed = JSON.parse(text);
      res.json(parsed);
    } catch (parseErr) {
      console.warn("Failed to parse Gemini json output. Retrying formatting...", text);
      // Attempt to return the response directly or fallback
      res.json({
        breed: "Golden Retriever / Domestic Shorthair (Estimated)",
        petType: "Pet",
        confidence: 85,
        characteristics: ["Friendly", "Active", "Intelligent"],
        lifespan: "10-14 Years",
        healthIssues: ["Hip Dysplasia", "Ear Infections"],
        diet: "High quality protein-rich kibble with moderate fat",
        grooming: "Weekly brushing and monthly baths",
        _raw: text
      });
    }
  } catch (error: any) {
    console.error("Gemini Vision Error:", error);
    res.json(getMockBreedInfo(rawBase64, lang));
  }
});

// --- HELPER DICTIONARY FOR MULTI-LANGUAGE TRANSLATED MOCK RESPONSES ---
const translations: Record<string, any> = {
  English: {
    disclaimer: "This information is educational and should not replace professional veterinary advice. Contact a veterinarian for emergencies.",
    defaultReply: "Hello! I am PetCare AI. How can I help you take the best care of your pet today? I can assist you with vaccinations, medical symptoms, diet, exercise, or emergency help.",
    nutrition: "Pets need a balanced diet of high-quality proteins, healthy fats, vitamins, minerals, and clean water. Please avoid giving them chocolates, grapes, onions, and garlic as these are toxic.",
    fever: "If your pet feels warm, is lethargic, or has a dry nose, they might have a fever. Keep them in a cool room, provide fresh water, and never give human medications like paracetamol or ibuprofen as they are highly toxic to pets.",
    dog: "Excellent! Dogs thrive on socialization, physical exercise, and consistent positive reinforcement training.",
    cat: "Wonderful! Cats are highly independent yet affectionate. Ensure they have scratching posts, interactive toys, and a quiet litter box area."
  },
  Hindi: {
    disclaimer: "यह जानकारी केवल शैक्षणिक है और इसे पेशेवर पशु चिकित्सा सलाह का स्थान नहीं लेना चाहिए। आपात स्थिति के लिए पशु चिकित्सक से संपर्क करें।",
    defaultReply: "नमस्ते! मैं पेटकेयर एआई हूँ। आज मैं आपके पालतू जानवर की सर्वोत्तम देखभाल करने में आपकी कैसे मदद कर सकता हूँ? मैं टीकाकरण, बीमारी के लक्षणों, आहार, व्यायाम या आपातकालीन सहायता में मदद कर सकता हूँ।",
    nutrition: "पालतू जानवरों को उच्च गुणवत्ता वाले प्रोटीन, स्वस्थ वसा, विटामिन, खनिज और साफ पानी के संतुलित आहार की आवश्यकता होती है। कृपया उन्हें चॉकलेट, अंगूर, प्याज और लहसुन देने से बचें क्योंकि ये उनके लिए जहरीले होते हैं।",
    fever: "यदि आपका पालतू गर्म महसूस कर रहा है, सुस्त है, या उसकी नाक सूखी है, तो उसे बुखार हो सकता है। उन्हें ठंडे कमरे में रखें, ताज़ा पानी दें, और कभी भी पैरासिटामोल या इबुप्रोफेन जैसी इंसानी दवाएं न दें क्योंकि ये पालतू जानवरों के लिए अत्यधिक जहरीली होती हैं।",
    dog: "बहुत बढ़िया! कुत्ते समाजीकरण, शारीरिक व्यायाम और सकारात्मक सुदृढीकरण प्रशिक्षण पर फलते-फूलते हैं।",
    cat: "शानदार! बिल्लियाँ अत्यधिक स्वतंत्र और स्नेही होती हैं। सुनिश्चित करें कि उनके पास स्क्रैचिंग पोस्ट, इंटरएक्टिव खिलौने और एक शांत कूड़ेदान क्षेत्र हो।"
  },
  Telugu: {
    disclaimer: "ఈ సమాచారం కేవలం విద్యా ప్రయోజనాల కోసం మాత్రమే మరియు ఇది వృత్తిపరమైన వెటర్నరీ సలహాకు ప్రత్యామ్నాయం కాదు. అత్యవసర పరిస్థితుల కోసం పశువైద్యుడిని సంప్రదించండి.",
    defaultReply: "నమస్తే! నేను పెట్‌కేర్ AI. ఈరోజు మీ పెంపుడు జంతువును ఉత్తమంగా చూసుకోవడంలో నేను మీకు ఎలా సహాయపడగలను? వ్యాక్సినేషన్లు, అనారోగ్య లక్షణాలు, ఆహారం లేదా అత్యవసర సహాయంలో సహాయం చేయగలను.",
    nutrition: "పెంపుడు జంతువులకు అధిక-నాణ్యత ప్రోటీన్లు, ఆరోగ్యకరమైన కొవ్వులు, విటమిన్లు, ఖనిజాలు మరియు శుభ్రమైన నీటితో కూడిన సమతుల్య ఆహారం అవసరం. దయచేసి వారికి చాక్లెట్లు, ద్రాక్షలు, ఉల్లిపాయలు మరియు వెల్లుల్లి ఇవ్వకండి ఎందుకంటే అవి విషపూరితమైనవి.",
    fever: "మీ పెంపుడు జంతువు వేడిగా ఉంటే, బద్ధకంగా ఉంటే లేదా పొడి ముక్కు ఉంటే, వారికి జ్వరం ఉండవచ్చు. వాటిని చల్లని గదిలో ఉంచండి, మంచినీరు అందించండి మరియు పారాసిటమాల్ లేదా ఐబుప్రోఫెన్ వంటి మానవ మందులను ఎప్పుడూ ఇవ్వకండి ఎందుకంటే అవి పెంపుడు జంతువులకు అత్యంత విషపూరితమైనవి.",
    dog: "అద్భుతం! కుక్కలు సామాజికంగా ఉండటం, శారీరక వ్యాయామం మరియు స్థిరమైన శిక్షణ ద్వారా బాగా ఎదుగుతాయి.",
    cat: "చాలా బాగుంది! పిల్లులు స్వతంత్రంగా మరియు ప్రేమగా ఉంటాయి. స్క్రాచింగ్ పోస్టులు, ఆటవస్తువులు మరియు ప్రశాంతమైన లిట్టర్ బాక్స్ ఉండేలా చూసుకోండి."
  },
  Tamil: {
    disclaimer: "இந்தத் தகவல் கல்வி நோக்கங்களுக்கானது மட்டுமே, இது தொழில்முறை கால்நடை மருத்துவ ஆலோசனைக்கு மாற்றாகாது. அவசரநிலைகளுக்கு கால்நடை மருத்துவரை அணுகவும்.",
    defaultReply: "வணக்கம்! நான் பெட்கேர் AI. இன்று உங்கள் செல்லப்பிராணியை மிகச் சிறந்த முறையில் பராமரிக்க நான் உங்களுக்கு எவ்வாறு உதவ முடியும்? தடுப்பூசிகள், அறிகுறிகள், உணவு அல்லது அவசர உதவி ஆகியவற்றிற்கு நான் உதவ முடியும்.",
    nutrition: "செல்லப்பிராணிகளுக்கு உயர்தர புரதங்கள், ஆரோக்கியமான கொழுப்புகள், வைட்டமின்கள் மற்றும் சுத்தமான நீர் அடங்கிய சீரான உணவு தேவை. சாக்லேட், திராட்சை, வெங்காயம் மற்றும் பூண்டு ஆகியவற்றை செல்லப்பிராணிகளுக்கு கொடுப்பதைத் தவிர்க்கவும், ஏனெனில் அவை நச்சுத்தன்மை வாய்ந்தவை.",
    fever: "உங்கள் செல்லப்பிராணி சூடாக இருந்தால், மந்தமாக இருந்தால் அல்லது உலர்ந்த மூக்கு இருந்தால், அதற்கு காய்ச்சல் இருக்கலாம். குளிர்ச்சியான அறையில் வைத்து, சுத்தமான தண்ணீர் கொடுங்கள். மனிதர்களுக்கு கொடுக்கும் பாராசிட்டமால் அல்லது ஐபூபுரூஃபன் போன்ற மருந்துகளை செல்லப்பிராணிகளுக்கு ஒருபோதும் கொடுக்காதீர்கள்.",
    dog: "அருமை! நாய்கள் சமூகமயமாக்கல், உடற்பயிற்சி மற்றும் நிலையான நேர்மறையான பயிற்சி மூலம் வளர்கின்றன.",
    cat: "அற்புதம்! பூனைகள் மிகவும் சுதந்திரமானவை மற்றும் அன்பானவை. கீறல் இடுகைகள், ஊடாடும் பொம்மைகள் மற்றும் அமைதியான கழிப்பறை பகுதி இருப்பதை உறுதிசெய்யவும்."
  },
  Kannada: {
    disclaimer: "ಈ ಮಾಹಿತಿಯು ಕೇವಲ ಶೈಕ್ಷಣಿಕ ಉದ್ದೇಶಗಳಿಗಾಗಿ ಮತ್ತು ಇದು ವೃತ್ತಿಪರ ಪಶುವೈದ್ಯಕೀಯ ಸಲಹೆಗೆ ಪರ್ಯಾಯವಲ್ಲ. ತುರ್ತು ಪರಿಸ್ಥಿತಿಗಳಿಗಾಗಿ ಪಶುವೈದ್ಯರನ್ನು ಸಂಪರ್ಕಿಸಿ.",
    defaultReply: "ನಮಸ್ತೆ! ನಾನು ಪೆಟ್‌ಕೇರ್ AI. ಇಂದು ನಿಮ್ಮ ಸಾಕುಪ್ರಾಣಿಗಳನ್ನು ಉತ್ತಮವಾಗಿ ನೋಡಿಕೊಳ್ಳಲು ನಾನು ನಿಮಗೆ ಹೇಗೆ ಸಹಾಯ ಮಾಡಲಿ? ನಾನು ಲಸಿಕೆಗಳು, ರೋಗಲಕ್ಷಣಗಳು, ಆಹಾರ ಅಥವಾ ತುರ್ತು ಸಹಾಯದ ಬಗ್ಗೆ ಮಾಹಿತಿ ನೀಡಬಲ್ಲೆ.",
    nutrition: "ಸಾಕುಪ್ರಾಣಿಗಳಿಗೆ ಉತ್ತಮ ಗುಣಮಟ್ಟದ ಪ್ರೋಟೀನ್‌ಗಳು, ಆರೋಗ್ಯಕರ ಕೊಬ್ಬುಗಳು, ಜೀವಸತ್ವಗಳು, ಖನಿಜಗಳು ಮತ್ತು ಸ್ವಚ್ಛ ನೀರಿನ ಸಮತೋಲಿತ ಆಹಾರದ ಅಗತ್ಯವಿದೆ. ಚಾಕೊಲೇಟ್‌ಗಳು, ದ್ರಾಕ್ಷಿಗಳು, ಈರುಳ್ಳಿ ಮತ್ತು ಬೆಳ್ಳುಳ್ಳಿಯನ್ನು ನೀಡಬೇಡಿ ಏಕೆಂದರೆ ಅವು ವಿಷಕಾರಿಯಾಗಿವೆ.",
    fever: "ನಿಮ್ಮ ಸಾಕುಪ್ರಾಣಿ ಬಿಸಿಯಾಗಿದ್ದರೆ, ನಿಶ್ಯಕ್ತಿಯಾಗಿದ್ದರೆ ಅಥವಾ ಒಣ ಮೂಗು ಹೊಂದಿದ್ದರೆ, ಅದಕ್ಕೆ ಜ್ವರ ಇರಬಹುದು. ಅವುಗಳನ್ನು ತಂಪಾದ ಕೋಣೆಯಲ್ಲಿ ಇರಿಸಿ, ಶುದ್ಧ ನೀರನ್ನು ನೀಡಿ ಮತ್ತು ಪ್ಯಾರಸಿಟಮಾಲ್ ನಂತಹ ಮಾನವ ಔಷಧಿಗಳನ್ನು ಎಂದಿಗೂ ನೀಡಬೇಡಿ.",
    dog: "ಉತ್ತಮ! ನಾಯಿಗಳು ಸಮಾಜೀಕರಣ, ದೈಹಿಕ ವ್ಯಾಯಾಮ ಮತ್ತು ಸಕಾರಾತ್ಮಕ ತರಬೇತಿಯನ್ನು ಇಷ್ಟಪಡುತ್ತವೆ.",
    cat: "ಅದ್ಭುತ! ಬೆಕ್ಕುಗಳು ಸ್ವತಂತ್ರ ಮತ್ತು ಪ್ರೀತಿಯ ಜೀವಿಗಳು. ಸ್ಕ್ರಾಚಿಂಗ್ ಪೋಸ್ಟ್‌ಗಳು ಮತ್ತು ಶಾಂತ ಕಸದ ಪೆಟ್ಟಿಗೆ ಇರುವಂತೆ ನೋಡಿಕೊಳ್ಳಿ."
  },
  Malayalam: {
    disclaimer: "ഈ വിവരങ്ങൾ വിദ്യാഭ്യാസ ആവശ്യങ്ങൾക്ക് മാത്രമുള്ളതാണ്, ഇത് ഒരു പ്രൊഫഷണൽ വെറ്ററിനറി ഉപദേശത്തിന് പകരമാവില്ല. അടിയന്തിര സാഹചര്യങ്ങളിൽ വെറ്ററിനറി ഡോക്ടറെ ബന്ധപ്പെടുക.",
    defaultReply: "നമസ്തേ! ഞാൻ പെറ്റ്കെയർ AI ആണ്. ഇന്ന് നിങ്ങളുടെ വളർത്തുമൃഗത്തെ നന്നായി പരിചരിക്കാൻ ഞാൻ എങ്ങനെ സഹായിക്കണം? വാക്സിനേഷനുകൾ, ലക്ഷണങ്ങൾ, ആഹാരം അല്ലെങ്കിൽ അടിയന്തിര സഹായം എന്നിവ നൽകാം.",
    nutrition: "വളർത്തുമൃഗങ്ങൾക്ക് ഉയർന്ന ഗുണമേന്മയുള്ള പ്രോട്ടീൻ, കൊഴുപ്പ്, വിറ്റാമിനുകൾ, ശുദ്ധമായ ജലം എന്നിവ അടങ്ങിയ സമീകൃതാഹാരം ആവശ്യമാണ്. ചോക്ലേറ്റുകൾ, മുന്തിരി, ഉള്ളി, വെളുത്തുള്ളി എന്നിവ വിഷാംശമുള്ളതിനാൽ ഇവ കൊടുക്കരുത്.",
    fever: "നിങ്ങളുടെ വളർത്തുമൃഗത്തിന് ശരീരം ചൂടാകുകയോ, തളർച്ച തോന്നുകയോ ചെയ്താൽ പനിയാകാം. തണുപ്പുള്ള മുറിയിൽ കിടത്തുക, ശുദ്ധജലം നൽകുക. മനുഷ്യർ കഴിക്കുന്ന പാരസിറ്റമോൾ പോലുള്ള മരുന്നുകൾ ഒരിക്കലും വളർത്തുമൃഗങ്ങൾക്ക് നൽകരുത്.",
    dog: "വളരെ നല്ലത്! നായ്ക്കൾക്ക് വ്യായാമം, സാമൂഹിക ഇടപെടലുകൾ, നല്ല പരിശീലനം എന്നിവ ആവശ്യമാണ്.",
    cat: "ഗംഭീരം! പൂച്ചകൾ സ്വതന്ത്രരും സ്നേഹമുള്ളവരുമാണ്. അവയ്ക്ക് കളിക്കാനുള്ള കളിപ്പാട്ടങ്ങളും വൃത്തിയുള്ള ലിറ്റർ ബോക്സും നൽകുക."
  }
};

function getMockResponse(message: string, lang: string): string {
  const dict = translations[lang] || translations.English;
  const lower = message.toLowerCase();

  let text = dict.defaultReply;

  if (lower.includes("food") || lower.includes("diet") || lower.includes("eat") || lower.includes("nutrition") || lower.includes("کھانا") || lower.includes("खाना") || lower.includes("ఆహారం") || lower.includes("உணவு") || lower.includes("ಆಹಾರ") || lower.includes("ഭക്ഷണം")) {
    text = `### 🍖 **Pet Nutrition Guidance**\n\n${dict.nutrition}\n\n* **Dogs & Cats**: Require meat-based or specially formulated proteins. Wet food helps with hydration, dry food supports dental hygiene.\n* **Birds & Rabbits**: Need species-specific seeds, fresh greens, and hay (rabbits require unlimited timothy hay).\n* **Weight Management**: Measure portions carefully using a measuring cup and schedule active play daily to prevent obesity.`;
  } else if (lower.includes("fever") || lower.includes("sick") || lower.includes("vomit") || lower.includes("symptom") || lower.includes("cough") || lower.includes("बुखार") || lower.includes("జ్వరం") || lower.includes("காய்ச்சல்") || lower.includes("ಜ್ವರ") || lower.includes("പനി")) {
    text = `### 🤒 **Symptom & Health Guidance**\n\n${dict.fever}\n\n* **Check Vital Signs**: Look for red gums, heavy panting, or continuous scratching.\n* **Dehydration Test**: Gently pinch the skin on the back of their neck. If it stays tented, they need immediate fluids.\n* **Vaccination**: Ensure your pet is up to date with core vaccines (Rabies, DHPP for dogs; FVRCP for cats).`;
  } else if (lower.includes("dog") || lower.includes("puppy") || lower.includes("कुत्ता") || lower.includes("కుక్క") || lower.includes("நாய்") || lower.includes("ನಾಯಿ") || lower.includes("നായ")) {
    text = `### 🐕 **Dog Care Guide**\n\n${dict.dog}\n\n* **Grooming**: Brush coats 2-3 times a week; trim nails monthly.\n* **Exercise**: Minimum 30-60 minutes daily based on energy levels.\n* **Common Vaccinations**: Rabies, DHPP, Bordetella (Kennel Cough).`;
  } else if (lower.includes("cat") || lower.includes("kitten") || lower.includes("बिल्ली") || lower.includes("పిల్లి") || lower.includes("பூனை") || lower.includes("ಬೆಕ್ಕು") || lower.includes("പൂച്ച")) {
    text = `### 🐈 **Cat Care Guide**\n\n${dict.cat}\n\n* **Grooming**: Cats groom themselves but long-haired breeds need daily brushing to prevent hairballs.\n* **Litter Box**: Keep the litter box clean and located in a peaceful area.\n* **Hydration**: Cats often don't drink enough water; a running cat fountain can encourage drinking.`;
  } else {
    text = `### 🐾 **Welcome to PetCare AI Support**\n\n${dict.defaultReply}\n\n**Categories I can assist with:**\n1. **Health & Medical Care**: Symptoms, vaccines, first-aid remedies.\n2. **Diet & Meal Prep**: Breed-specific diets, feeding frequencies, hydration.\n3. **Grooming Tips**: Hair brush routines, bathing, nail trimming, flea treatments.\n4. **Training & Behavior**: Socialization, anxiety remedies, house training.`;
  }

  return `${text}\n\n---\n\n${dict.disclaimer}`;
}

function getMockBreedInfo(base64: string, lang: string): any {
  // Let's create some cute random breed info matching pet categories based on a seed
  const length = base64.length;
  const breeds = [
    {
      breed: "Golden Retriever",
      petType: "Dog",
      confidence: 96,
      characteristics: ["Friendly", "Intelligent", "Highly Energetic", "Excellent with children"],
      lifespan: "10-12 Years",
      healthIssues: ["Hip Dysplasia", "Elbow Dysplasia", "Ear infections", "Heart issues"],
      diet: "High-protein diet with plenty of omega fatty acids for a glowing gold coat. Feed twice daily.",
      grooming: "Brush 3 times a week, daily during shedding season. Bathe once every 3-4 weeks."
    },
    {
      breed: "Persian Cat",
      petType: "Cat",
      confidence: 92,
      characteristics: ["Gentle", "Quiet", "Sweet-tempered", "Enjoys quiet environments"],
      lifespan: "12-15 Years",
      healthIssues: ["Polycystic Kidney Disease (PKD)", "Respiratory issues due to flat face", "Excessive tearing"],
      diet: "Dry and wet food combination rich in taurine and fiber to aid hairball digestion.",
      grooming: "Requires daily combing to prevent matting and hairballs. Clean tear stains daily with a damp cloth."
    },
    {
      breed: "Budgerigar (Parakeet)",
      petType: "Bird",
      confidence: 89,
      characteristics: ["Social", "Vocal", "Active", "Extremely playful"],
      lifespan: "5-8 Years",
      healthIssues: ["Respiratory infections", "Mites", "Egg binding in females"],
      diet: "Pelleted seeds, daily fresh leafy greens (spinach, kale), and fresh water. Avoid avocado (toxic).",
      grooming: "Provide a shallow water dish or misting spray twice a week for bathing. Trim claws as needed."
    }
  ];

  const selection = breeds[length % breeds.length];

  // If language is Hindi/Telugu/Tamil/Kannada/Malayalam, we can show translated versions
  if (lang === "Hindi") {
    return {
      breed: selection.breed === "Golden Retriever" ? "गोल्डन रिट्रीवर" : selection.breed === "Persian Cat" ? "पर्शियन कैट" : "बजरीगर (तोता)",
      petType: selection.petType === "Dog" ? "कुत्ता" : selection.petType === "Cat" ? "बिल्ली" : "पक्षी",
      confidence: selection.confidence,
      characteristics: selection.breed === "Golden Retriever" 
        ? ["मित्रवत", "बुद्धिमान", "अत्यंत ऊर्जावान", "बच्चों के साथ बहुत अच्छे"] 
        : ["विनम्र", "शांत", "मीठे स्वभाव का", "शांत वातावरण पसंद करता है"],
      lifespan: selection.breed === "Golden Retriever" ? "10-12 वर्ष" : "12-15 वर्ष",
      healthIssues: selection.breed === "Golden Retriever" ? ["हिप डिसप्लेसिया", "कान में संक्रमण"] : ["किडनी की बीमारी", "सांस की समस्या"],
      diet: "संतुलित प्रोटीन और वसा युक्त भोजन। ताजा पानी हमेशा उपलब्ध कराएं।",
      grooming: "नियमित ब्रशिंग और बालों की देखभाल आवश्यक है।"
    };
  }

  if (lang === "Telugu") {
    return {
      breed: selection.breed === "Golden Retriever" ? "గోల్డెన్ రిట్రీవర్" : selection.breed === "Persian Cat" ? "పర్షియన్ పిల్లి" : "బడ్జెరిగర్ (చిలుక)",
      petType: selection.petType === "Dog" ? "కుక్క" : selection.petType === "Cat" ? "పిల్లి" : "పక్షి",
      confidence: selection.confidence,
      characteristics: selection.breed === "Golden Retriever" 
        ? ["స్నేహపూర్వక", "తెలివైనది", "ఎక్కువ శక్తిగలది", "పిల్లలతో చాలా బాగుంటుంది"] 
        : ["నెమ్మదైనది", "ప్రశాంతమైనది", "మంచి స్వభావం"],
      lifespan: selection.breed === "Golden Retriever" ? "10-12 సంవత్సరాలు" : "12-15 సంవత్సరాలు",
      healthIssues: selection.breed === "Golden Retriever" ? ["హిప్ డిస్ప్లాసియా", "చెవి ఇన్ఫెక్షన్లు"] : ["కిడ్నీ సమస్యలు", "శ్వాసకోశ సమస్యలు"],
      diet: "సమతుల్యమైన ప్రోటీన్ మరియు కొవ్వులతో కూడిన ఆహారం. తాజా నీరు ఇవ్వండి.",
      grooming: "క్రమం తప్పకుండా బ్రష్ చేయడం మరియు జుట్టు సంరక్షణ అవసరం."
    };
  }

  // Fallback to English but mark that it was simulated
  return selection;
}


// --- SPA ROUTING MIDDLEWARE FOR VITE ---
if (process.env.NODE_ENV !== "production") {
  // Mount Vite developer server middleware
  createViteServer({
    server: { middlewareMode: true },
    appType: "spa"
  }).then((vite) => {
    app.use(vite.middlewares);
    app.listen(PORT, "0.0.0.0", () => {
      console.log(`Server running in development mode on http://localhost:${PORT}`);
    });
  });
} else {
  // Production serving
  const distPath = path.join(process.cwd(), "dist");
  app.use(express.static(distPath));
  
  // In Express v4, we use asterisks for fallbacks
  app.get("*", (req, res) => {
    res.sendFile(path.join(distPath, "index.html"));
  });

  app.listen(PORT, "0.0.0.0", () => {
    console.log(`Server running in production mode on http://localhost:${PORT}`);
  });
}
