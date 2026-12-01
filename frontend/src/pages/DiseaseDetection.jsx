
import { useEffect, useId, useRef, useState } from "react";
import { useNavigate } from "react-router-dom";

import {
  UploadCloud,
  ImagePlus,
  ScanLine,
  Leaf,
  ShieldCheck,
  Zap,
  X,
  RotateCw,
  ZoomIn,
  ZoomOut,
  Trash2,
  FileImage,
  CheckCircle2,
  AlertCircle,
  Microscope,
  ArrowRight,
  Loader2,
  Activity,
  MessageCircle,
} from "lucide-react";

import { useLanguage } from "../context/LanguageContext";
import { saveDetectionHistory } from "../services/historyDB";
import "./DiseaseDetection.css";

/* =========================================
   API CONFIGURATION
========================================= */

const API_BASE_URL = (
  import.meta.env.VITE_API_BASE_URL ||
  "http://127.0.0.1:8001"
).replace(/\/$/, "");

/* =========================================
   ENGLISH NAME FORMATTER
========================================= */

const formatEnglishName = (value) => {
  return String(value || "Unknown")
    .replace(/_/g, " ")
    .replace(/\b[a-z]/g, (char) => char.toUpperCase());
};

/* =========================================
   NAME NORMALIZER
========================================= */

const normalizeName = (value) => {
  return String(value || "")
    .trim()
    .toLowerCase()
    .replace(/[_-]+/g, " ")
    .replace(/\s+/g, " ");
};

/* =========================================
   BANGLA DISEASE NAME DATABASE
========================================= */

const diseaseBanglaNames = {
  "healthy": "সুস্থ গাছ",
  "apple scab": "আপেলের পাতার স্ক্যাব রোগ",
  "black rot": "কালো পচন রোগ",
  "cedar apple rust": "আপেলের পাতায় মরিচা রোগ",
  "powdery mildew": "পাতার সাদা গুঁড়ার মতো ছত্রাকজনিত রোগ",
  "cercospora leaf spot gray leaf spot": "পাতায় ধূসর দাগের রোগ",
  "common rust": "পাতায় মরিচার মতো দাগের রোগ",
  "northern leaf blight": "ভুট্টার পাতায় লম্বা পোড়া দাগের রোগ",
  "esca (black measles)": "আঙুরের পাতায় কালো দাগের রোগ",
  "leaf blight (isariopsis leaf spot)": "পাতা ঝলসে যাওয়ার রোগ",
  "huanglongbing (citrus greening)": "কমলা গাছের গ্রিনিং রোগ",
  "haunglongbing (citrus greening)": "কমলা গাছের গ্রিনিং রোগ",
  "bacterial spot": "ব্যাকটেরিয়াজনিত পাতার দাগের রোগ",
  "early blight": "আগাম ধসা রোগ",
  "late blight": "নাবি ধসা রোগ",
  "leaf scorch": "পাতা পুড়ে যাওয়ার মতো রোগ",
  "leaf mold": "পাতায় ছত্রাকের আস্তরণ পড়ার রোগ",
  "septoria leaf spot": "সেপটোরিয়া পাতার দাগের রোগ",
  "spider mites two spotted spider mite": "মাকড়ের আক্রমণ",
  "target spot": "পাতায় গোলাকার দাগের রোগ",
  "tomato yellow leaf curl virus": "টমেটোর পাতা কুঁকড়ে যাওয়ার ভাইরাসজনিত রোগ",
  "tomato mosaic virus": "টমেটোর মোজাইক ভাইরাসজনিত রোগ",
};

/* =========================================
   BANGLA PLANT NAME DATABASE
========================================= */

const plantBanglaNames = {
  "apple": "আপেল",
  "blueberry": "ব্লুবেরি",
  "cherry (including sour)": "চেরি",
  "corn (maize)": "ভুট্টা",
  "grape": "আঙুর",
  "orange": "কমলা",
  "peach": "পিচ",
  "pepper, bell": "ক্যাপসিকাম",
  "potato": "আলু",
  "raspberry": "রাস্পবেরি",
  "soybean": "সয়াবিন",
  "squash": "স্কোয়াশ",
  "strawberry": "স্ট্রবেরি",
  "tomato": "টমেটো",
};

/* =========================================
   LOCALIZED DISPLAY HELPERS
========================================= */

const getDiseaseDisplayName = (value, bn) => {
  const english = formatEnglishName(value);

  if (!bn) return english;

  return diseaseBanglaNames[normalizeName(value)] || "অজানা রোগ";
};

const getPlantDisplayName = (value, bn) => {
  const english = formatEnglishName(value);

  if (!bn) return english;

  return plantBanglaNames[normalizeName(value)] || "অজানা গাছ";
};

/* =========================================
   BILINGUAL CONTENT
========================================= */

const translations = {
  en: {
    badge: "CROPVEYRA AI · MODULE 02",
    title: "AI Disease Detection",
    description:
      "Upload a clear image of your plant leaf and discover possible diseases with CropVeyra AI.",

    uploadTitle: "Upload Plant Image",
    uploadDescription: "Drag and drop your image here",
    or: "or",
    browse: "Choose Image",
    formats: "Supported formats: JPG, PNG, WEBP",
    maxSize: "Maximum file size: 10 MB",

    previewTitle: "Image Preview",
    emptyPreview: "Your image preview will appear here",
    emptyDescription: "Upload a plant image to get started.",

    imageReady: "Image ready for analysis",
    changeImage: "Change Image",
    removeImage: "Remove Image",

    zoomIn: "Zoom in",
    zoomOut: "Zoom out",
    rotate: "Rotate image",

    analyze: "Analyze with AI",
    analyzing: "AI is analyzing your image...",

    errorType: "Please select a JPG, PNG or WEBP image.",
    errorSize: "Image size must be less than 10 MB.",
    connectionError:
      "Cannot connect to the AI server. Make sure the backend is running.",
    analysisError: "Image analysis failed. Please try again.",
    invalidResponse: "The AI server returned an invalid response.",

    resultTitle: "AI Diagnosis Results",
    plant: "Plant",
    confidence: "Model Confidence",
    topPredictions: "Top 3 Predictions",
    resultSuccess: "AI analysis completed successfully.",

    healthyStatus: "PLANT CLASSIFIED AS HEALTHY",
    diseaseStatus: "POSSIBLE DISEASE DETECTED",

    healthyDescription:
      "The model did not detect disease symptoms in this image.",

    diseaseDescription:
      "The AI model identified possible disease symptoms. Consult an agricultural expert for confirmation.",

    diseaseLabel: "Predicted Disease",
    healthyLabel: "Plant Status",

    confidenceNote:
      "Note: Softmax confidence is not a calibrated probability of prediction correctness.",

    askAiTitle: "Want to know more about this disease?",
    askAiHealthyTitle: "Want to learn how to care for this plant?",
    askAiDescription:
      "Get simple guidance about possible causes, prevention and plant care.",
    askAiButton: "Ask AI Assistant",

    tipTitle: "For better results",
    tipDescription:
      "Capture one clear image of an affected leaf in natural light. Keep the leaf in focus and avoid blurry photos.",

    features: [
      ["Simple Upload", "Easy image selection"],
      ["AI Analysis", "Powered by ResNet-18"],
      ["Top 3 Predictions", "Compare possible diseases"],
    ],

    footer: "CropVeyra AI · Smart Plant Health Platform",
    clear: "Clear image",
  },

  bn: {
    badge: "ক্রপভেইরা এআই · মডিউল ০২",
    title: "এআই রোগ শনাক্তকরণ",
    description:
      "গাছের পাতার একটি পরিষ্কার ছবি আপলোড করুন এবং CropVeyra AI-এর মাধ্যমে সম্ভাব্য রোগ শনাক্ত করুন।",

    uploadTitle: "গাছের ছবি আপলোড করুন",
    uploadDescription: "আপনার ছবি এখানে টেনে এনে ছেড়ে দিন",
    or: "অথবা",
    browse: "ছবি নির্বাচন করুন",
    formats: "সমর্থিত ফরম্যাট: JPG, PNG, WEBP",
    maxSize: "সর্বোচ্চ ফাইল সাইজ: ১০ MB",

    previewTitle: "ছবির প্রিভিউ",
    emptyPreview: "আপনার ছবির প্রিভিউ এখানে দেখা যাবে",
    emptyDescription: "শুরু করতে গাছের একটি ছবি আপলোড করুন।",

    imageReady: "ছবি বিশ্লেষণের জন্য প্রস্তুত",
    changeImage: "ছবি পরিবর্তন",
    removeImage: "ছবি সরিয়ে ফেলুন",

    zoomIn: "বড় করে দেখুন",
    zoomOut: "ছোট করে দেখুন",
    rotate: "ছবি ঘোরান",

    analyze: "এআই দিয়ে বিশ্লেষণ করুন",
    analyzing: "এআই আপনার ছবি বিশ্লেষণ করছে...",

    errorType: "JPG, PNG অথবা WEBP ছবি নির্বাচন করুন।",
    errorSize: "ছবির সাইজ ১০ MB-এর কম হতে হবে।",
    connectionError:
      "এআই সার্ভারের সঙ্গে সংযোগ হচ্ছে না। Backend চালু আছে কি না দেখুন।",
    analysisError: "ছবি বিশ্লেষণ করা যায়নি। আবার চেষ্টা করুন।",
    invalidResponse: "এআই সার্ভার থেকে সঠিক ফলাফল পাওয়া যায়নি।",

    resultTitle: "রোগ শনাক্তকরণের ফলাফল",
    plant: "গাছের নাম",
    confidence: "মডেল কনফিডেন্স",
    topPredictions: "শীর্ষ ৩টি সম্ভাব্য ফলাফল",
    resultSuccess: "এআই বিশ্লেষণ সফলভাবে সম্পন্ন হয়েছে।",

    healthyStatus: "গাছটি সুস্থ বলে শনাক্ত হয়েছে",
    diseaseStatus: "সম্ভাব্য রোগ শনাক্ত হয়েছে",

    healthyDescription:
      "মডেল এই ছবিতে রোগের লক্ষণ শনাক্ত করেনি।",

    diseaseDescription:
      "এআই মডেল এই ছবিতে সম্ভাব্য রোগের লক্ষণ শনাক্ত করেছে। নিশ্চিত হওয়ার জন্য কৃষি বিশেষজ্ঞের পরামর্শ নিন।",

    diseaseLabel: "সম্ভাব্য রোগের নাম",
    healthyLabel: "গাছের অবস্থা",

    confidenceNote:
      "দ্রষ্টব্য: Confidence score মডেলের Softmax score, এটি সঠিক হওয়ার নিশ্চিত সম্ভাবনা নয়।",

    askAiTitle: "এই রোগ সম্পর্কে আরও জানুন",
    askAiHealthyTitle: "গাছের যত্ন সম্পর্কে আরও জানুন",
    askAiDescription:
      "রোগের কারণ, প্রতিরোধ এবং গাছের যত্ন সম্পর্কে সহজ পরামর্শ নিন।",
    askAiButton: "এআই সহকারীকে জিজ্ঞাসা করুন",

    tipTitle: "ভালো ফলাফলের জন্য",
    tipDescription:
      "প্রাকৃতিক আলোতে আক্রান্ত পাতার একটি পরিষ্কার ছবি তুলুন। পাতা যেন স্পষ্ট থাকে এবং ছবি ঝাপসা না হয়।",

    features: [
      ["সহজ আপলোড", "সহজেই ছবি নির্বাচন করুন"],
      ["এআই বিশ্লেষণ", "ResNet-18 দ্বারা পরিচালিত"],
      ["শীর্ষ ৩ ফলাফল", "সম্ভাব্য রোগ তুলনা করুন"],
    ],

    footer: "ক্রপভেইরা এআই · স্মার্ট উদ্ভিদ স্বাস্থ্য প্ল্যাটফর্ম",
    clear: "ছবি মুছে ফেলুন",
  },
};

/* =========================================
   MAIN COMPONENT
========================================= */

export default function DiseaseDetection() {
  const { language } = useLanguage();
  const navigate = useNavigate();

  const bn = language === "bn";
  const t = translations[bn ? "bn" : "en"];

  const inputId = useId();
  const fileInputRef = useRef(null);

  const [selectedFile, setSelectedFile] = useState(null);
  const [previewUrl, setPreviewUrl] = useState("");

  const [isDragging, setIsDragging] = useState(false);
  const [isAnalyzing, setIsAnalyzing] = useState(false);

  const [rotation, setRotation] = useState(0);
  const [zoom, setZoom] = useState(1);

  const [error, setError] = useState("");
  const [prediction, setPrediction] = useState(null);

  /* =========================================
     PREVIEW URL CLEANUP
  ========================================= */

  useEffect(() => {
    return () => {
      if (previewUrl) {
        URL.revokeObjectURL(previewUrl);
      }
    };
  }, [previewUrl]);

  /* =========================================
     IMAGE VALIDATION
  ========================================= */

  const handleFile = (file) => {
    if (!file) return;

    setError("");
    setPrediction(null);

    const allowedTypes = [
      "image/jpeg",
      "image/png",
      "image/webp",
    ];

    if (!allowedTypes.includes(file.type)) {
      setError(t.errorType);
      return;
    }

    const maxSize = 10 * 1024 * 1024;

    if (file.size > maxSize) {
      setError(t.errorSize);
      return;
    }

    const newPreviewUrl = URL.createObjectURL(file);

    setSelectedFile(file);
    setPreviewUrl(newPreviewUrl);

    setRotation(0);
    setZoom(1);
  };

  /* =========================================
     FILE INPUT
  ========================================= */

  const handleInputChange = (event) => {
    const file = event.target.files?.[0];

    if (file) {
      handleFile(file);
    }

    event.target.value = "";
  };

  /* =========================================
     DRAG AND DROP
  ========================================= */

  const handleDragOver = (event) => {
    event.preventDefault();
    setIsDragging(true);
  };

  const handleDragLeave = (event) => {
    event.preventDefault();
    setIsDragging(false);
  };

  const handleDrop = (event) => {
    event.preventDefault();
    setIsDragging(false);

    const file = event.dataTransfer.files?.[0];

    if (file) {
      handleFile(file);
    }
  };

  /* =========================================
     REMOVE IMAGE
  ========================================= */

  const handleRemove = () => {
    setSelectedFile(null);
    setPreviewUrl("");

    setRotation(0);
    setZoom(1);

    setError("");
    setPrediction(null);

    if (fileInputRef.current) {
      fileInputRef.current.value = "";
    }
  };

  /* =========================================
     IMAGE CONTROLS
  ========================================= */

  const handleZoomIn = () => {
    setZoom((current) => Math.min(current + 0.2, 2.5));
  };

  const handleZoomOut = () => {
    setZoom((current) => Math.max(current - 0.2, 1));
  };

  const handleRotate = () => {
    setRotation((current) => (current + 90) % 360);
  };

  /* =========================================
     REAL AI API INTEGRATION
  ========================================= */

  const handleAnalyze = async () => {
    if (!selectedFile || isAnalyzing) return;

    setIsAnalyzing(true);
    setError("");
    setPrediction(null);

    try {
      const formData = new FormData();

      formData.append("file", selectedFile);

      const response = await fetch(
        `${API_BASE_URL}/api/predict`,
        {
          method: "POST",
          body: formData,
        }
      );

      const data = await response.json().catch(() => null);

      if (!response.ok) {
        throw new Error(data?.detail || t.analysisError);
      }

      if (
        !data ||
        data.success !== true ||
        !data.prediction ||
        !Array.isArray(data.prediction.top_predictions)
      ) {
        throw new Error(t.invalidResponse);
      }

      // Show the AI result immediately. History saving is independent,
      // so an IndexedDB error must never hide a successful prediction.
      setPrediction(data.prediction);

      try {
        await saveDetectionHistory(selectedFile, data.prediction);
        console.log("CropVeyra: Detection history saved successfully.");
      } catch (historyError) {
        console.error("CropVeyra: Could not save detection history:", historyError);
      }

    } catch (err) {
      console.error("CropVeyra prediction error:", err);

      if (
        err instanceof TypeError ||
        err.message === "Failed to fetch"
      ) {
        setError(t.connectionError);
      } else {
        setError(err.message || t.analysisError);
      }

    } finally {
      setIsAnalyzing(false);
    }
  };

  /* =========================================
     OPEN AI ASSISTANT WITH DIAGNOSIS
  ========================================= */

  const handleAskAI = () => {
    if (!prediction) return;

    navigate("/assistant", {
      state: {
        diagnosisContext: {
          ...prediction,
          source: "CropVeyra Disease Detection",
        },
      },
    });
  };

  /* =========================================
     PREDICTION DATA
  ========================================= */

  const primaryConfidence =
    Number(prediction?.confidence) || 0;

  const topPredictions =
    prediction?.top_predictions || [];

  const isHealthy = /healthy/i.test(
    String(prediction?.disease_name || "")
  );

  const primaryDiseaseName = getDiseaseDisplayName(
    prediction?.disease_name,
    bn
  );

  const primaryPlantName = getPlantDisplayName(
    prediction?.plant_name,
    bn
  );

  /* =========================================
     MAIN PAGE UI
  ========================================= */

  return (
    <main className="cv-disease-page">

      <div className="cv-disease-container">

        {/* PAGE HEADING */}

        <header className="cv-disease-heading">

          <div className="cv-disease-badge">
            <ScanLine size={15} />
            {t.badge}
          </div>

          <h1>{t.title}</h1>

          <p>{t.description}</p>

        </header>

        {/* MAIN WORKSPACE */}

        <section className="cv-disease-workspace">

          {/* LEFT: UPLOAD */}

          <article className="cv-disease-card">

            <div className="cv-disease-card-heading">

              <div className="cv-disease-heading-icon">
                <UploadCloud size={22} />
              </div>

              <div>
                <h2>{t.uploadTitle}</h2>
                <p>{t.formats}</p>
              </div>

            </div>

            {/* UPLOAD ZONE */}

            <div
              className={`cv-upload-zone ${
                isDragging ? "dragging" : ""
              } ${selectedFile ? "has-file" : ""}`}
              onDragOver={handleDragOver}
              onDragLeave={handleDragLeave}
              onDrop={handleDrop}
            >

              <input
                ref={fileInputRef}
                id={inputId}
                type="file"
                accept="image/jpeg,image/png,image/webp"
                onChange={handleInputChange}
                hidden
              />

              <div className="cv-upload-content">

                <div className="cv-upload-icon">
                  {selectedFile ? (
                    <CheckCircle2 size={34} />
                  ) : (
                    <ImagePlus size={34} />
                  )}
                </div>

                <h3>
                  {selectedFile
                    ? t.imageReady
                    : t.uploadDescription}
                </h3>

                <p>{t.or}</p>

                <label
                  htmlFor={inputId}
                  className="cv-browse-button"
                >
                  <UploadCloud size={18} />
                  {selectedFile ? t.changeImage : t.browse}
                </label>

                <span className="cv-upload-format">
                  {t.formats}
                </span>

                <span className="cv-upload-size">
                  {t.maxSize}
                </span>

              </div>

            </div>

            {/* FILE INFORMATION */}

            {selectedFile && (

              <div className="cv-file-information">

                <div className="cv-file-icon">
                  <FileImage size={21} />
                </div>

                <div className="cv-file-details">
                  <strong>{selectedFile.name}</strong>

                  <span>
                    {(selectedFile.size / (1024 * 1024)).toFixed(2)} MB
                  </span>
                </div>

                <button
                  type="button"
                  className="cv-remove-file"
                  onClick={handleRemove}
                  title={t.removeImage}
                  aria-label={t.removeImage}
                >
                  <Trash2 size={19} />
                </button>

              </div>

            )}

            {/* ERROR MESSAGE */}

            {error && (

              <div className="cv-disease-message error">
                <AlertCircle size={18} />
                <span>{error}</span>
              </div>

            )}

            {/* ANALYZE BUTTON */}

            <button
              type="button"
              className="cv-analyze-button"
              disabled={!selectedFile || isAnalyzing}
              onClick={handleAnalyze}
            >

              {isAnalyzing ? (
                <Loader2 className="cv-loading-icon" size={20} />
              ) : (
                <ScanLine size={20} />
              )}

              {isAnalyzing ? t.analyzing : t.analyze}

              {!isAnalyzing && <ArrowRight size={18} />}

            </button>

          </article>

          {/* RIGHT: IMAGE PREVIEW */}

          <article className="cv-disease-card cv-preview-card">

            <div className="cv-disease-card-heading">

              <div className="cv-disease-heading-icon">
                <Microscope size={22} />
              </div>

              <div>
                <h2>{t.previewTitle}</h2>

                <p>
                  {selectedFile
                    ? t.imageReady
                    : t.emptyDescription}
                </p>
              </div>

            </div>

            {/* IMAGE PREVIEW */}

            <div className="cv-image-preview">

              {previewUrl ? (

                <>

                  <div className="cv-preview-top-label">

                    <span>
                      <span className="cv-status-dot" />
                      {t.imageReady}
                    </span>

                    <button
                      type="button"
                      onClick={handleRemove}
                      aria-label={t.removeImage}
                      title={t.removeImage}
                    >
                      <X size={19} />
                    </button>

                  </div>

                  <div className="cv-preview-image-area">

                    <img
                      src={previewUrl}
                      alt="Uploaded plant preview"
                      style={{
                        transform: `rotate(${rotation}deg) scale(${zoom})`,
                      }}
                    />

                  </div>

                  {/* IMAGE CONTROLS */}

                  <div className="cv-preview-controls">

                    <button
                      type="button"
                      onClick={handleZoomOut}
                      disabled={zoom <= 1}
                      title={t.zoomOut}
                      aria-label={t.zoomOut}
                    >
                      <ZoomOut size={19} />
                    </button>

                    <span>{Math.round(zoom * 100)}%</span>

                    <button
                      type="button"
                      onClick={handleZoomIn}
                      disabled={zoom >= 2.5}
                      title={t.zoomIn}
                      aria-label={t.zoomIn}
                    >
                      <ZoomIn size={19} />
                    </button>

                    <span className="cv-control-divider" />

                    <button
                      type="button"
                      onClick={handleRotate}
                      title={t.rotate}
                      aria-label={t.rotate}
                    >
                      <RotateCw size={19} />
                    </button>

                  </div>

                </>

              ) : (

                <div className="cv-empty-preview">

                  <div className="cv-empty-icon">
                    <ImagePlus size={43} />
                  </div>

                  <h3>{t.emptyPreview}</h3>

                  <p>{t.emptyDescription}</p>

                </div>

              )}

            </div>

            {selectedFile && (

              <button
                type="button"
                className="cv-clear-button"
                onClick={handleRemove}
              >
                <Trash2 size={16} />
                {t.clear}
              </button>

            )}

          </article>

        </section>

        {/* =========================================
            PREMIUM AI DIAGNOSIS RESULTS
        ========================================== */}

        {prediction && (

          <section
            className={`cv-result-section ${
              isHealthy ? "is-healthy" : "has-disease"
            }`}
            aria-live="polite"
          >

            {/* RESULT HEADER */}

            <div className="cv-result-heading">

              <div className="cv-result-heading-icon">
                <Activity size={23} />
              </div>

              <div>
                <h2>{t.resultTitle}</h2>
                <p>{t.resultSuccess}</p>
              </div>

              <CheckCircle2
                className="cv-result-success-icon"
                size={25}
              />

            </div>

            {/* MAIN RESULT CARD */}

            <div className="cv-result-primary">

              <div className="cv-result-label">

                {isHealthy ? (
                  <CheckCircle2 size={17} />
                ) : (
                  <AlertCircle size={17} />
                )}

                {isHealthy
                  ? t.healthyStatus
                  : t.diseaseStatus}

              </div>

              <span className="cv-result-kicker">
                {isHealthy ? t.healthyLabel : t.diseaseLabel}
              </span>

              {/* ENGLISH + BANGLA DISEASE NAME */}

              <h3>
                {primaryDiseaseName}
              </h3>

              <div className="cv-result-plant">

                <Leaf size={17} />

                {t.plant}:

                <strong>
                  {primaryPlantName}
                </strong>

              </div>

              {/* CONFIDENCE */}

              <div className="cv-confidence-area">

                <div className="cv-confidence-heading">

                  <span>{t.confidence}</span>

                  <strong>
                    {primaryConfidence.toFixed(2)}%
                  </strong>

                </div>

                <div className="cv-confidence-track">

                  <div
                    className="cv-confidence-fill"
                    style={{
                      width: `${Math.max(
                        0,
                        Math.min(100, primaryConfidence)
                      )}%`,
                    }}
                  />

                </div>

              </div>

              <p className="cv-result-description">
                {isHealthy
                  ? t.healthyDescription
                  : t.diseaseDescription}
              </p>

            </div>

            {/* TOP 3 PREDICTIONS */}

            <div className="cv-top-predictions">

              <h3>{t.topPredictions}</h3>

              <div className="cv-prediction-list">

                {topPredictions.map((item, index) => {

                  const confidence =
                    Number(item.confidence) || 0;

                  const diseaseName = getDiseaseDisplayName(
                    item.disease_name,
                    bn
                  );

                  const plantName = getPlantDisplayName(
                    item.plant_name,
                    bn
                  );

                  return (

                    <div
                      className="cv-prediction-item"
                      key={`${item.predicted_class}-${index}`}
                    >

                      <div className="cv-prediction-rank">
                        {item.rank ?? index + 1}
                      </div>

                      <div className="cv-prediction-details">

                        <div className="cv-prediction-name">

                          <strong>
                            {diseaseName}
                          </strong>

                          <span>
                            {plantName}
                          </span>

                        </div>

                        <div className="cv-prediction-track">

                          <div
                            className="cv-prediction-fill"
                            style={{
                              width: `${Math.max(
                                0,
                                Math.min(100, confidence)
                              )}%`,
                            }}
                          />

                        </div>

                      </div>

                      <strong className="cv-prediction-score">
                        {confidence.toFixed(2)}%
                      </strong>

                    </div>

                  );

                })}

              </div>

            </div>

            {/* CONFIDENCE DISCLAIMER */}

            <div className="cv-confidence-note">

              <AlertCircle size={17} />

              <span>{t.confidenceNote}</span>

            </div>

            {/* ASK CROPVEYRA AI ABOUT THIS RESULT */}

            <div className="cv-result-assistant-cta">

              <div className="cv-result-assistant-info">

                <div className="cv-result-assistant-icon">
                  <MessageCircle size={24} />
                </div>

                <div>
                  <h3>
                    {isHealthy
                      ? t.askAiHealthyTitle
                      : t.askAiTitle}
                  </h3>

                  <p>{t.askAiDescription}</p>
                </div>

              </div>

              <button
                type="button"
                className="cv-result-assistant-button"
                onClick={handleAskAI}
              >
                {t.askAiButton}
                <ArrowRight size={18} />
              </button>

            </div>

          </section>

        )}

        {/* IMAGE QUALITY TIP */}

        <section className="cv-disease-tip">

          <div className="cv-tip-icon">
            <Leaf size={23} />
          </div>

          <div>
            <h3>{t.tipTitle}</h3>
            <p>{t.tipDescription}</p>
          </div>

        </section>

        {/* FEATURE STRIP */}

        <section className="cv-disease-features">

          {t.features.map((feature, index) => {

            const icons = [
              Zap,
              ShieldCheck,
              Microscope,
            ];

            const Icon = icons[index];

            return (

              <div
                className="cv-disease-feature"
                key={feature[0]}
              >

                <div className="cv-feature-icon">
                  <Icon size={23} />
                </div>

                <div>
                  <h3>{feature[0]}</h3>
                  <p>{feature[1]}</p>
                </div>

              </div>

            );

          })}

        </section>

        {/* FOOTER */}

        <footer className="cv-disease-footer">
          <Leaf size={16} />
          {t.footer}
        </footer>

      </div>

    </main>
  );
}
