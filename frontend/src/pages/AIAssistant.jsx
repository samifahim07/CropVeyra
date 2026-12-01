
import { useEffect, useRef, useState } from "react";
import { useLocation } from "react-router-dom";

import {
  User,
  Leaf,
  Sprout,
  Send,
  Sparkles,
  Trash2,
  RotateCcw,
  ShieldCheck,
  MessageCircle,
  ArrowRight,
  Square,
  Droplets,
  X,
} from "lucide-react";

import { useLanguage } from "../context/LanguageContext";
import "./AIAssistant.css";

// ==========================================
// API CONFIGURATION
// ==========================================

const API_BASE_URL = (
  import.meta.env.VITE_API_BASE_URL ||
  "http://127.0.0.1:8001"
).replace(/\/+$/, "");

const CHAT_ENDPOINT = `${API_BASE_URL}/api/chat/stream`;

// ==========================================
// NAME FORMATTERS
// ==========================================

const formatName = (value) =>
  String(value || "Unknown")
    .replace(/_/g, " ")
    .replace(/\b[a-z]/g, (char) => char.toUpperCase());

const normalizeName = (value) =>
  String(value || "")
    .trim()
    .toLowerCase()
    .replace(/[_-]+/g, " ")
    .replace(/[()[\],]/g, " ")
    .replace(/\s+/g, " ");

// ==========================================
// BANGLA AGRICULTURAL DICTIONARY
// ==========================================

const plantBn = {
  apple: "আপেল",
  blueberry: "ব্লুবেরি",
  "cherry including sour": "চেরি",
  "corn maize": "ভুট্টা",
  grape: "আঙুর",
  orange: "কমলা",
  peach: "পিচ",
  "pepper bell": "ক্যাপসিকাম",
  potato: "আলু",
  raspberry: "রাস্পবেরি",
  soybean: "সয়াবিন",
  squash: "স্কোয়াশ",
  strawberry: "স্ট্রবেরি",
  tomato: "টমেটো",
};

// PlantVillage disease labels used by the current 38-class model.
const diseaseBn = {
  healthy: "সুস্থ গাছ",
  "apple scab": "আপেলের স্ক্যাব রোগ",
  "black rot": "কালো পচন রোগ",
  "cedar apple rust": "আপেলের মরিচা রোগ",
  "powdery mildew": "পাতার সাদা গুঁড়ার মতো রোগ",
  "cercospora leaf spot gray leaf spot": "পাতার ধূসর দাগের রোগ",
  "common rust": "মরিচা রোগ",
  "northern leaf blight": "পাতা ঝলসানো রোগ",
  "esca black measles": "আঙুরের এসকা রোগ",
  "leaf blight isariopsis leaf spot": "ইসারিওপসিস পাতার দাগ রোগ",
  "huanglongbing citrus greening": "সাইট্রাস গ্রিনিং রোগ",
  "bacterial spot": "ব্যাকটেরিয়াজনিত পাতার দাগ",
  "early blight": "আগাম ধসা রোগ",
  "late blight": "নাবি ধসা রোগ",
  "leaf mold": "পাতার ছত্রাকজনিত রোগ",
  "septoria leaf spot": "সেপটোরিয়া পাতার দাগ রোগ",
  "spider mites two spotted spider mite": "দুই দাগযুক্ত মাকড়ের আক্রমণ",
  "target spot": "লক্ষ্যবৃত্তাকার পাতার দাগ রোগ",
  "tomato mosaic virus": "টমেটোর মোজাইক ভাইরাস",
  "tomato yellow leaf curl virus": "টমেটোর হলুদ পাতা কুঁকড়ানো ভাইরাস",
  "leaf scorch": "পাতা পুড়ে যাওয়ার রোগ",
};

// ==========================================
// LOCALIZED NAME
// ==========================================

const localizedName = (
  value,
  bn,
  dictionary,
  unknownBn = "অজানা"
) => {
  if (!value) {
    return bn ? unknownBn : "Unknown";
  }

  if (!bn) {
    return formatName(value);
  }

  return dictionary[normalizeName(value)] || unknownBn;
};

// ==========================================
// BILINGUAL CONTENT
// ==========================================

const translations = {
  en: {
    badge: "CROPVEYRA AI · SMART FARMING ASSISTANT",

    title: "Your Personal Farming Assistant",

    description:
      "Ask anything about crops, plant diseases, fertilizers, irrigation and farming. Get practical guidance powered by AI.",

    greeting: "Hello, Farmer! 👋",

    welcome:
      "I'm CropVeyra AI. I am here to help you understand your crops and make better farming decisions.",

    online: "Ready to help",
    newChat: "New Chat",
    clear: "Clear Chat",

    suggestionsTitle: "You can ask me about",

    suggestions: [
      {
        icon: "leaf",
        title: "Plant Diseases",
        question:
          "What should I do if my tomato leaves develop black spots?",
      },
      {
        icon: "sprout",
        title: "Crop Care",
        question:
          "How can I take better care of my rice plants?",
      },
      {
        icon: "fertilizer",
        title: "Fertilizers",
        question:
          "Which fertilizer is suitable for growing tomatoes?",
      },
      {
        icon: "water",
        title: "Irrigation",
        question:
          "How often should I water my vegetable crops?",
      },
    ],

    inputPlaceholder: "Ask your farming question...",
    send: "Send",
    thinking: "CropVeyra is thinking...",
    stop: "Stop generating",

    footer:
      "Verify important treatment decisions with a local agricultural expert.",

    connectionError:
      "Unable to connect to CropVeyra AI. Check whether the backend server is running.",

    serverError: "Something went wrong. Please try again.",
    emptyError: "Please write a question first.",
    stopped: "Response generation stopped.",

    reportBadge: "AI ANALYSIS COMPLETE",
    reportTitle: "Your Plant Diagnosis Report",
    reportSource: "Received from CropVeyra Disease Detection",
    reportPlant: "Plant",
    reportDisease: "Detected condition",
    reportConfidence: "Model confidence",
    reportAlternatives: "Other possible results",
    assistantFooter: "CropVeyra AI · Smart Agriculture for Everyone",

    diagnosisQuestion:
      "Please explain my plant disease diagnosis. Tell me about the symptoms, possible causes, practical treatment steps, prevention methods and when I should consult an agricultural expert. Use simple language.",

    healthyQuestion:
      "My plant was classified as healthy. Explain how I can maintain its health, prevent common diseases and improve its growth.",

    healthyLabel: "Healthy plant",

    close: "Close chat",
  },

  bn: {
    badge: "ক্রপভেইরা এআই · স্মার্ট কৃষি সহকারী",

    title: "আপনার ব্যক্তিগত কৃষি সহকারী",

    description:
      "ফসল, গাছের রোগ, সার, সেচ ও কৃষিকাজ সম্পর্কে যেকোনো প্রশ্ন করুন। এআই থেকে সহজ ও প্রয়োজনীয় পরামর্শ পান।",

    greeting: "আসসালামু আলাইকুম, কৃষক ভাই! 👋",

    welcome:
      "আমি CropVeyra AI। আপনার ফসলের যত্ন নিতে এবং ভালো কৃষি সিদ্ধান্ত নিতে সাহায্য করব।",

    online: "আপনাকে সাহায্য করতে প্রস্তুত",
    newChat: "নতুন চ্যাট",
    clear: "চ্যাট মুছুন",

    suggestionsTitle: "আপনি যেসব বিষয়ে প্রশ্ন করতে পারেন",

    suggestions: [
      {
        icon: "leaf",
        title: "গাছের রোগ",
        question: "টমেটো গাছের পাতায় কালো দাগ পড়লে কী করব?",
      },
      {
        icon: "sprout",
        title: "ফসলের যত্ন",
        question: "ধান গাছের ভালো ফলনের জন্য কীভাবে যত্ন নেব?",
      },
      {
        icon: "fertilizer",
        title: "সার ব্যবস্থাপনা",
        question: "টমেটো চাষের জন্য কোন সার ব্যবহার করা ভালো?",
      },
      {
        icon: "water",
        title: "সেচ ব্যবস্থাপনা",
        question: "সবজি গাছে কত দিন পরপর পানি দিতে হয়?",
      },
    ],

    inputPlaceholder: "আপনার কৃষি বিষয়ক প্রশ্ন লিখুন...",
    send: "পাঠান",
    thinking: "CropVeyra উত্তর তৈরি করছে...",
    stop: "উত্তর তৈরি বন্ধ করুন",

    footer:
      "গুরুত্বপূর্ণ কৃষি সিদ্ধান্ত নেওয়ার আগে স্থানীয় কৃষি বিশেষজ্ঞের পরামর্শ নিন।",

    connectionError:
      "CropVeyra AI-এর সঙ্গে সংযোগ করা যাচ্ছে না। সার্ভার চালু আছে কি না যাচাই করুন।",

    serverError: "সমস্যা হয়েছে। আবার চেষ্টা করুন।",
    emptyError: "প্রথমে একটি প্রশ্ন লিখুন।",
    stopped: "উত্তর তৈরি বন্ধ করা হয়েছে।",

    reportBadge: "এআই বিশ্লেষণ সম্পন্ন",
    reportTitle: "আপনার গাছের রোগ শনাক্তকরণ রিপোর্ট",
    reportSource: "ক্রপভেইরা রোগ শনাক্তকরণ বিভাগ থেকে পাওয়া রিপোর্ট",
    reportPlant: "গাছের নাম",
    reportDisease: "শনাক্ত হওয়া অবস্থা",
    reportConfidence: "মডেলের নির্ভরতার মাত্রা",
    reportAlternatives: "অন্য সম্ভাব্য ফলাফল",
    assistantFooter: "CropVeyra AI · সবার জন্য স্মার্ট কৃষি",

    diagnosisQuestion:
      "আমার গাছের রোগ শনাক্তকরণের রিপোর্টটি দেখে সহজ বাংলায় বুঝিয়ে বলুন। রোগের লক্ষণ কী, কেন হয়, কীভাবে চিকিৎসা করব, কীভাবে প্রতিরোধ করব এবং কখন কৃষি কর্মকর্তার পরামর্শ নিতে হবে। একজন সাধারণ কৃষক যেন সহজে বুঝতে পারেন সেভাবে পরামর্শ দিন।",

    healthyQuestion:
      "আমার গাছটিকে সুস্থ হিসেবে শনাক্ত করা হয়েছে। গাছটি সুস্থ রাখার জন্য কী কী যত্ন নিতে হবে, কীভাবে রোগ প্রতিরোধ করব এবং কীভাবে ভালো ফলন পাব, সহজ বাংলায় বুঝিয়ে বলুন।",

    healthyLabel: "সুস্থ গাছ",

    close: "চ্যাট বন্ধ করুন",
  },
};

// ==========================================
// MESSAGE MARKDOWN RENDERER
// ==========================================

function renderInline(content) {
  return String(content)
    .split(/(\*\*.*?\*\*)/g)
    .map((part, index) => {
      if (part.startsWith("**") && part.endsWith("**")) {
        return (
          <strong key={index}>
            {part.slice(2, -2)}
          </strong>
        );
      }

      return <span key={index}>{part}</span>;
    });
}

function renderMessageContent(content) {
  return String(content)
    .split("\n")
    .map((line, index) => {
      if (!line.trim()) {
        return (
          <div
            key={index}
            className="cv-chat-line-space"
          />
        );
      }

      if (/^\s*[-*]\s+/.test(line)) {
        return (
          <div
            key={index}
            className="cv-chat-list-line"
          >
            <span>•</span>

            <div>
              {renderInline(
                line.replace(/^\s*[-*]\s+/, "")
              )}
            </div>
          </div>
        );
      }

      if (/^\s*\d+\.\s+/.test(line)) {
        return (
          <div
            key={index}
            className="cv-chat-list-line"
          >
            <div>{renderInline(line)}</div>
          </div>
        );
      }

      if (/^#{1,3}\s/.test(line)) {
        return (
          <p key={index}>
            <strong>
              {renderInline(line.replace(/^#{1,3}\s/, ""))}
            </strong>
          </p>
        );
      }

      return (
        <p key={index}>
          {renderInline(line)}
        </p>
      );
    });
}

// ==========================================
// MESSAGE ID
// ==========================================

const createMessageId = () =>
  globalThis.crypto?.randomUUID?.() ||
  `${Date.now()}-${Math.random().toString(16).slice(2)}`;

// ==========================================
// MAIN COMPONENT
// ==========================================

export default function AIAssistant({
  compact = false,
  onClose,
}) {
  const { language } = useLanguage();
  const location = useLocation();

  const bn = language === "bn";
  const t = translations[bn ? "bn" : "en"];

  // ========================================
  // RECEIVE DIAGNOSIS REPORT
  // ========================================

  // Floating assistant does not receive page diagnosis context.
  const rawDiagnosis = compact
    ? null
    : (
        location.state?.diagnosisContext ||
        location.state?.prediction ||
        null
      );

  const diagnosisContext =
    rawDiagnosis?.prediction &&
    !rawDiagnosis?.plant_name
      ? rawDiagnosis.prediction
      : rawDiagnosis;

  const hasDiagnosisContext = Boolean(
    diagnosisContext?.plant_name ||
    diagnosisContext?.disease_name
  );

  const diagnosisIsHealthy = /healthy/i.test(
    [
      diagnosisContext?.disease_name,
      diagnosisContext?.predicted_class,
    ].join(" ")
  );

  const diagnosisPlant = localizedName(
    diagnosisContext?.plant_name,
    bn,
    plantBn,
    bn ? "অজানা গাছ" : "Unknown plant"
  );

  const diagnosisDisease = localizedName(
    diagnosisContext?.disease_name,
    bn,
    diseaseBn,
    bn ? "অজানা রোগ" : "Unknown disease"
  );

  const diagnosisConfidence =
    Number(diagnosisContext?.confidence) || 0;

  const diagnosisAlternatives = Array.isArray(
    diagnosisContext?.top_predictions
  )
    ? diagnosisContext.top_predictions
    : [];

  const diagnosisKey = hasDiagnosisContext
    ? [
        diagnosisContext.predicted_class ||
          diagnosisContext.disease_name,
        diagnosisContext.plant_name,
        diagnosisContext.confidence,
      ].join("-")
    : "";

  // ========================================
  // STATES
  // ========================================

  const [messages, setMessages] = useState([]);
  const [input, setInput] = useState("");
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState("");
  const [provider, setProvider] = useState("");

  const messagesEndRef = useRef(null);
  const inputRef = useRef(null);
  const abortRef = useRef(null);

  const autoDiagnosisStartedRef = useRef("");
  const sendMessageRef = useRef(null);

  // ========================================
  // AUTO SCROLL
  // ========================================

  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({
      behavior: "smooth",
      block: "end",
    });
  }, [messages, isLoading]);

  // ========================================
  // CLEANUP
  // ========================================

  useEffect(() => {
    return () => {
      abortRef.current?.abort();
    };
  }, []);

  // ========================================
  // CLEAR CHAT
  // ========================================

  const clearChat = () => {
    abortRef.current?.abort();
    abortRef.current = null;

    setMessages([]);
    setInput("");
    setError("");
    setProvider("");
    setIsLoading(false);
  };

  // ========================================
  // BUILD API MESSAGE
  // ========================================

  const buildApiMessage = (question) => {
    const languageInstruction = bn
      ? "ভাষার বাধ্যতামূলক নির্দেশনা: সম্পূর্ণ উত্তরটি সহজ, স্বাভাবিক ও প্রাঞ্জল বাংলায় লিখুন। শিরোনাম, ব্যাখ্যা, তালিকা, ধাপ এবং পরামর্শ—সব বাংলায় হবে। ইংরেজি বাক্য বা ইংরেজি শিরোনাম ব্যবহার করবেন না। প্রয়োজনীয় বৈজ্ঞানিক নাম বা ওষুধের নাম অপরিবর্তিত রাখতে হলে তার অর্থ বাংলায় বুঝিয়ে দিন। গ্রামের একজন সাধারণ কৃষক যেন সহজে বুঝতে পারেন।"
      : "LANGUAGE REQUIREMENT: Write the entire response in clear, natural English. Do not mix Bengali words or Bengali sentences into the response. Explain technical farming terms in plain English.";

    if (!hasDiagnosisContext) {
      return `${languageInstruction}\n\n${question}`;
    }

    const alternatives = diagnosisAlternatives
      .map((item, index) => {
        const alternativePlant = localizedName(
          item.plant_name,
          bn,
          plantBn,
          bn ? "অজানা গাছ" : "Unknown plant"
        );
        const alternativeDisease = localizedName(
          item.disease_name,
          bn,
          diseaseBn,
          bn ? "অজানা রোগ" : "Unknown disease"
        );
        const confidence = Number(item.confidence || 0).toFixed(2);
        return `${index + 1}. ${alternativePlant} - ${alternativeDisease}: ${confidence}%`;
      })
      .join("\n");

    const context = bn
      ? [
          "ক্রপভেইরা থেকে পাওয়া বর্তমান গাছের রোগ শনাক্তকরণের তথ্য:",
          `গাছের নাম: ${diagnosisPlant}`,
          `শনাক্ত হওয়া রোগ: ${diagnosisIsHealthy ? t.healthyLabel : diagnosisDisease}`,
          `মডেলের নির্ভরতার মাত্রা: ${diagnosisConfidence.toFixed(2)}%`,
          "অন্য সম্ভাব্য ফলাফল:",
          alternatives || "অন্য ফলাফল পাওয়া যায়নি",
          "",
          "এটি কৃত্রিম বুদ্ধিমত্তার দেওয়া একটি পূর্বাভাস, মাঠপর্যায়ের নিশ্চিত রোগ নির্ণয় নয়।",
          "ব্যবহারিক করণীয় বুঝিয়ে দিন। ফসল, এলাকা ও নির্দিষ্ট পণ্যের তথ্য ছাড়া কীটনাশকের নির্দিষ্ট মাত্রা সুপারিশ করবেন না।",
        ].join("\n")
      : [
          "CURRENT PLANT DIAGNOSIS FROM CROPVEYRA:",
          `Plant: ${diagnosisPlant}`,
          `Predicted condition: ${diagnosisIsHealthy ? t.healthyLabel : diagnosisDisease}`,
          `Model confidence: ${diagnosisConfidence.toFixed(2)}%`,
          "Other possible model predictions:",
          alternatives || "No other predictions available",
          "",
          "Treat this as an AI model prediction, not a confirmed field diagnosis.",
          "Explain practical next steps and avoid recommending an exact pesticide dose without sufficient crop, location and product information.",
        ].join("\n");

    return [
      languageInstruction,
      question,
      context,
    ].join("\n\n");
  };

  // ========================================
  // PROCESS STREAM EVENT
  // ========================================

  const processStreamEvent = (block, assistantId) => {
    const dataLines = block
      .split(/\r?\n/)
      .filter((line) => line.startsWith("data:"));

    if (!dataLines.length) return;

    const rawData = dataLines
      .map((line) => line.slice(5).trim())
      .join("\n");

    if (!rawData || rawData === "[DONE]") return;

    let data;

    try {
      data = JSON.parse(rawData);
    } catch {
      throw new Error("Invalid response received from server.");
    }

    if (data.type === "start") {
      setProvider(data.provider || "");
    }

    if (
      data.type === "token" ||
      (typeof data.text === "string" && !data.type)
    ) {
      const token = data.text || "";

      setMessages((previous) =>
        previous.map((message) =>
          message.id === assistantId
            ? {
                ...message,
                content: message.content + token,
              }
            : message
        )
      );
    }

    if (data.type === "error") {
      throw new Error(data.message || t.serverError);
    }

    if (data.type === "done") {
      setProvider(data.provider || "");
    }
  };

  // ========================================
  // SEND MESSAGE
  // ========================================

  const sendMessage = async (text) => {
    const messageText = String(text || "").trim();

    if (!messageText) {
      setError(t.emptyError);
      return;
    }

    if (isLoading) return;

    setError("");
    setInput("");
    setIsLoading(true);
    setProvider("");

    const userId = createMessageId();
    const assistantId = createMessageId();

    // Previous conversation history
    const previousHistory = messages
      .filter(
        (message) =>
          ["user", "assistant"].includes(message.role) &&
          message.content.trim()
      )
      .slice(-12)
      .map((message) => ({
        role: message.role,
        content: message.content.slice(0, 3000),
      }));

    const userMessage = {
      id: userId,
      role: "user",
      content: messageText,
    };

    const assistantMessage = {
      id: assistantId,
      role: "assistant",
      content: "",
    };

    setMessages((previous) => [
      ...previous,
      userMessage,
      assistantMessage,
    ]);

    const controller = new AbortController();
    abortRef.current = controller;

    try {
      const response = await fetch(CHAT_ENDPOINT, {
        method: "POST",

        headers: {
          "Content-Type": "application/json",
        },

        // Keep existing backend schema
        body: JSON.stringify({
          message: buildApiMessage(messageText),
          history: previousHistory,
        }),

        signal: controller.signal,
      });

      if (!response.ok) {
        const errorData = await response
          .json()
          .catch(() => null);

        throw new Error(
          errorData?.detail ||
          errorData?.message ||
          t.serverError
        );
      }

      const contentType =
        response.headers.get("content-type") || "";

      // ====================================
      // JSON RESPONSE FALLBACK
      // ====================================

      if (contentType.includes("application/json")) {
        const data = await response.json();

        if (data.success === false) {
          throw new Error(data.detail || t.serverError);
        }

        const answer =
          data.answer ||
          data.response ||
          data.reply;

        if (typeof answer !== "string") {
          throw new Error(t.serverError);
        }

        setMessages((previous) =>
          previous.map((message) =>
            message.id === assistantId
              ? { ...message, content: answer }
              : message
          )
        );

        setProvider(data.provider || "");
      } else {
        // ==================================
        // STREAMING RESPONSE
        // ==================================

        if (!response.body) {
          throw new Error(t.serverError);
        }

        const reader = response.body.getReader();
        const decoder = new TextDecoder();

        let buffer = "";

        while (true) {
          const { value, done } = await reader.read();

          if (value) {
            buffer += decoder.decode(value, {
              stream: !done,
            });
          }

          // Process complete SSE events
          let boundary;

          while (
            (boundary = /\r?\n\r?\n/.exec(buffer))
          ) {
            const block = buffer.slice(
              0,
              boundary.index
            );

            buffer = buffer.slice(
              boundary.index + boundary[0].length
            );

            processStreamEvent(block, assistantId);
          }

          if (done) break;
        }

        // Process final incomplete block
        if (buffer.trim()) {
          processStreamEvent(buffer, assistantId);
        }

        // Check empty response
        setMessages((previous) =>
          previous.map((message) =>
            message.id === assistantId &&
            !message.content.trim()
              ? {
                  ...message,
                  content: t.serverError,
                }
              : message
          )
        );
      }
    } catch (err) {
      if (err.name === "AbortError") {
        setMessages((previous) =>
          previous.map((message) =>
            message.id === assistantId &&
            !message.content.trim()
              ? {
                  ...message,
                  content: t.stopped,
                }
              : message
          )
        );
      } else {
        console.error("CropVeyra chat error:", err);

        setError(
          err instanceof TypeError
            ? t.connectionError
            : err.message || t.serverError
        );

        // Preserve partial responses
        setMessages((previous) =>
          previous.filter(
            (message) =>
              message.id !== assistantId ||
              message.content.trim()
          )
        );
      }
    } finally {
      if (abortRef.current === controller) {
        abortRef.current = null;
      }

      setIsLoading(false);
      inputRef.current?.focus();
    }
  };

  sendMessageRef.current = sendMessage;

  // ========================================
  // AUTO EXPLAIN NEW DIAGNOSIS
  // ========================================

  useEffect(() => {
    // Floating assistant must not auto-send diagnosis
    if (compact || !diagnosisKey) return;

    if (
      autoDiagnosisStartedRef.current === diagnosisKey
    ) {
      return;
    }

    const initialQuestion = diagnosisIsHealthy
      ? t.healthyQuestion
      : t.diagnosisQuestion;

    const timer = window.setTimeout(() => {
      if (
        autoDiagnosisStartedRef.current === diagnosisKey
      ) {
        return;
      }

      autoDiagnosisStartedRef.current = diagnosisKey;

      sendMessageRef.current?.(initialQuestion);
    }, 0);

    return () => window.clearTimeout(timer);
  }, [diagnosisKey, bn, compact]);

  // ========================================
  // FORM SUBMISSION
  // ========================================

  const handleSubmit = (event) => {
    event.preventDefault();
    sendMessage(input);
  };

  // ========================================
  // KEYBOARD SHORTCUT
  // ========================================

  const handleKeyDown = (event) => {
    if (
      event.key === "Enter" &&
      !event.shiftKey &&
      !event.nativeEvent.isComposing
    ) {
      event.preventDefault();
      handleSubmit(event);
    }
  };

  // ========================================
  // STOP GENERATION
  // ========================================

  const stopGeneration = () => {
    abortRef.current?.abort();
  };

  // ========================================
  // SUGGESTION ICONS
  // ========================================

  const getSuggestionIcon = (name) => {
    switch (name) {
      case "leaf":
        return (
          <img
            className="cv-suggestion-brand-logo"
            src="/images/cropveyra-logo.webp"
            alt=""
          />
        );

      case "sprout":
        return <Sprout size={21} />;

      case "fertilizer":
        return <ShieldCheck size={21} />;

      case "water":
        return <Droplets size={21} />;

      default:
        return <MessageCircle size={21} />;
    }
  };

  // ========================================
  // PAGE UI
  // ========================================

  return (
    <main
      className={`cv-assistant-page ${
        compact ? "cv-assistant-compact" : ""
      }`}
    >
      <div className="cv-assistant-container">

        {/* HEADER */}

        <header className="cv-assistant-header">

          <div className="cv-assistant-header-left">

            <div className="cv-assistant-badge">
              <Sparkles size={15} />
              {t.badge}
            </div>

            <h1>{t.title}</h1>

            <p>{t.description}</p>

          </div>

          <div className="cv-assistant-header-right">

            <div className="cv-assistant-status">
              <span className="cv-status-indicator" />
              {t.online}
            </div>

            <button
              type="button"
              className="cv-new-chat-button"
              onClick={clearChat}
              disabled={isLoading}
            >
              <RotateCcw size={17} />
              {t.newChat}
            </button>

          </div>

        </header>

        {/* CHAT WINDOW */}

        <section className="cv-chat-window">

          {/* TOP BAR */}

          <div className="cv-chat-topbar">

            <div className="cv-chat-brand">

              <div className="cv-chat-brand-icon">
                <img
                  src="/images/cropveyra-logo.webp"
                  alt="CropVeyra AI"
                />
              </div>

              <div>
                <h2>CropVeyra AI</h2>
                <p>{t.online}</p>
              </div>

            </div>

            <div className="cv-chat-topbar-actions">

              <button
                type="button"
                className="cv-clear-chat-button"
                onClick={clearChat}
                disabled={isLoading || messages.length === 0}
              >
                <Trash2 size={16} />
                {t.clear}
              </button>

              {compact && (
                <button
                  type="button"
                  className="cv-close-chat-button"
                  onClick={onClose}
                  aria-label={t.close}
                  title={t.close}
                >
                  <X size={18} />
                </button>
              )}

            </div>

          </div>

          {/* CHAT BODY */}

          <div className="cv-chat-body">

            {/* DIAGNOSIS REPORT CARD */}

            {hasDiagnosisContext && (

              <div className="cv-diagnosis-context-card">

                <div className="cv-diagnosis-context-icon">
                  <img
                    className="cv-diagnosis-brand-logo"
                    src="/images/cropveyra-logo.webp"
                    alt=""
                  />
                </div>

                <div className="cv-diagnosis-context-content">

                  <div className="cv-diagnosis-eyebrow">
                    {t.reportBadge}
                  </div>

                  <h3>{t.reportTitle}</h3>

                  <p className="cv-diagnosis-source">
                    {t.reportSource}
                  </p>

                  <div className="cv-diagnosis-details">

                    <div>
                      <span>{t.reportPlant}</span>
                      <strong>{diagnosisPlant}</strong>
                    </div>

                    <div>
                      <span>{t.reportDisease}</span>
                      <strong>
                        {diagnosisIsHealthy
                          ? t.healthyLabel
                          : diagnosisDisease}
                      </strong>
                    </div>

                    <div>
                      <span>{t.reportConfidence}</span>
                      <strong>
                        {diagnosisConfidence.toFixed(2)}%
                      </strong>
                    </div>

                  </div>

                  <div className="cv-diagnosis-confidence">
                    <div className="cv-diagnosis-confidence-head">
                      <span>{t.reportConfidence}</span>
                      <strong>{diagnosisConfidence.toFixed(2)}%</strong>
                    </div>
                    <div
                      className="cv-diagnosis-confidence-track"
                      role="progressbar"
                      aria-valuenow={Math.min(100, Math.max(0, diagnosisConfidence))}
                      aria-valuemin="0"
                      aria-valuemax="100"
                      aria-label={t.reportConfidence}
                    >
                      <span
                        style={{
                          width: `${Math.min(100, Math.max(0, diagnosisConfidence))}%`,
                        }}
                      />
                    </div>
                  </div>

                  {diagnosisAlternatives.length > 1 && (

                    <div className="cv-diagnosis-alternatives">

                      <strong>{t.reportAlternatives}</strong>

                      {diagnosisAlternatives
                        .slice(1, 3)
                        .map((item, index) => (

                          <span
                            key={`${item.predicted_class}-${index}`}
                          >
                            {localizedName(
                              item.disease_name,
                              bn,
                              diseaseBn
                            )}

                            {" · "}

                            {Number(
                              item.confidence || 0
                            ).toFixed(2)}%
                          </span>

                        ))}

                    </div>

                  )}

                </div>

              </div>

            )}

            {/* WELCOME SCREEN */}

            {messages.length === 0 && !hasDiagnosisContext && (

              <div className="cv-chat-welcome">

                <div className="cv-welcome-icon">

                  <img
                    src="/images/cropveyra-logo.webp"
                    alt="CropVeyra AI"
                  />

                  <span>
                    <Sparkles size={15} />
                  </span>

                </div>

                <h2>{t.greeting}</h2>

                <p className="cv-welcome-description">
                  {t.welcome}
                </p>

                <div className="cv-suggestions-heading">
                  <Sparkles size={17} />
                  {t.suggestionsTitle}
                </div>

                <div className="cv-suggestion-grid">

                  {t.suggestions.map((item, index) => (

                    <button
                      type="button"
                      key={index}
                      className="cv-suggestion-card"
                      onClick={() => sendMessage(item.question)}
                      disabled={isLoading}
                    >

                      <div className="cv-suggestion-icon">
                        {getSuggestionIcon(item.icon)}
                      </div>

                      <div>
                        <strong>{item.title}</strong>
                        <p>{item.question}</p>
                      </div>

                      <ArrowRight size={17} />

                    </button>

                  ))}

                </div>

              </div>

            )}

            {/* MESSAGES */}

            {messages.length > 0 && (

              <div className="cv-chat-messages">

                {messages.map((message) => (

                  <div
                    key={message.id}
                    className={`cv-chat-message ${message.role}`}
                  >

                    <div className="cv-message-avatar">

                      {message.role === "assistant"
                        ? (
                            <img
                              className="cv-assistant-avatar-logo"
                              src="/images/cropveyra-logo.webp"
                              alt="CropVeyra AI"
                            />
                          )
                        : <User size={20} />}

                    </div>

                    <div className="cv-message-content">

                      <div className="cv-message-author">
                        {message.role === "assistant"
                          ? "CropVeyra AI"
                          : bn ? "আপনি" : "You"}
                      </div>

                      <div className="cv-message-bubble">

                        {message.role === "assistant"
                          ? message.content
                            ? renderMessageContent(message.content)
                            : (
                                <div className="cv-typing-indicator">
                                  <span />
                                  <span />
                                  <span />
                                </div>
                              )
                          : <p>{message.content}</p>}

                      </div>

                    </div>

                  </div>

                ))}

                <div ref={messagesEndRef} />

              </div>

            )}

            {/* ERROR */}

            {error && (

              <div className="cv-chat-error">
                <ShieldCheck size={18} />
                {error}
              </div>

            )}

          </div>

          {/* INPUT AREA */}

          <div className="cv-chat-input-area">

            <form
              className="cv-chat-form"
              onSubmit={handleSubmit}
            >

              <textarea
                ref={inputRef}
                value={input}
                onChange={(event) =>
                  setInput(event.target.value)
                }
                onKeyDown={handleKeyDown}
                placeholder={t.inputPlaceholder}
                rows={2}
                maxLength={2000}
                disabled={isLoading}
                aria-label={t.inputPlaceholder}
              />

              {isLoading ? (

                <button
                  type="button"
                  className="cv-stop-button"
                  onClick={stopGeneration}
                  title={t.stop}
                  aria-label={t.stop}
                >
                  <Square size={18} />
                </button>

              ) : (

                <button
                  type="submit"
                  className="cv-send-button"
                  disabled={!input.trim()}
                  title={t.send}
                  aria-label={t.send}
                >
                  <Send size={19} />
                </button>

              )}

            </form>

            <div className="cv-chat-input-footer">

              <span>
                <ShieldCheck size={14} />
                {t.footer}
              </span>

              <span>
                {bn
                  ? "ক্রপভেইরা এআই"
                  : provider
                    ? provider.toUpperCase()
                    : "CROPVEYRA AI"}
              </span>

            </div>

          </div>

        </section>

        {/* FOOTER */}

        <footer className="cv-assistant-footer">
          <img
            src="/images/cropveyra-logo.webp"
            alt="CropVeyra AI"
          />
          {t.assistantFooter}
        </footer>

      </div>

    </main>
  );
}
