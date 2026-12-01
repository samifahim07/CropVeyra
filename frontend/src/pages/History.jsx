
import { useEffect, useMemo, useState } from "react";
import { Link } from "react-router-dom";
import {
  Search,
  Trash2,
  Eye,
  Leaf,
  Clock,
  ScanLine,
  CheckCircle2,
  AlertCircle,
  History as HistoryIcon,
  X,
  ImagePlus,
  RefreshCw,
} from "lucide-react";

import { useLanguage } from "../context/LanguageContext";
import {
  getDetectionHistory,
  deleteDetectionHistory,
  clearDetectionHistory,
} from "../services/historyDB";

import "./History.css";

export default function History() {
  const { language } = useLanguage();
  const bn = language === "bn";

  const [records, setRecords] = useState([]);
  const [search, setSearch] = useState("");
  const [filter, setFilter] = useState("all");
  const [selected, setSelected] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  const t = bn
    ? {
        title: "শনাক্তকরণের ইতিহাস",
        subtitle: "আপনার আগের সব রোগ শনাক্তকরণের তথ্য এখানে দেখুন।",
        total: "মোট পরীক্ষা",
        healthy: "সুস্থ গাছ",
        diseased: "রোগ শনাক্ত",
        search: "গাছ বা রোগের নাম লিখে খুঁজুন...",
        all: "সব ফলাফল",
        healthyFilter: "সুস্থ",
        diseaseFilter: "রোগ শনাক্ত",
        recent: "সাম্প্রতিক বিশ্লেষণ",
        view: "বিস্তারিত",
        delete: "মুছুন",
        confirm: "আপনি কি এই রেকর্ডটি মুছতে চান?",
        clearConfirm: "আপনি কি সব History মুছে ফেলতে চান?",
        clearAll: "সব মুছুন",
        noResults: "কোনো রেকর্ড পাওয়া যায়নি",
        empty: "এখনো কোনো রোগ শনাক্ত করা হয়নি।",
        start: "রোগ শনাক্ত শুরু করুন",
        plant: "গাছ",
        disease: "রোগ",
        confidence: "মডেলের আত্মবিশ্বাস",
        date: "তারিখ ও সময়",
        top: "শীর্ষ ৩টি ফলাফল",
        close: "বন্ধ করুন",
        healthyStatus: "সুস্থ",
        diseaseStatus: "রোগ শনাক্ত",
        error: "History লোড করা যায়নি। আবার চেষ্টা করুন।",
        refresh: "আবার চেষ্টা করুন",
        filename: "ছবির নাম",
      }
    : {
        title: "Detection History",
        subtitle: "Review your previous plant disease analyses.",
        total: "Total Scans",
        healthy: "Healthy",
        diseased: "Diseases Detected",
        search: "Search plant or disease...",
        all: "All Results",
        healthyFilter: "Healthy",
        diseaseFilter: "Diseased",
        recent: "Recent Analyses",
        view: "View Details",
        delete: "Delete",
        confirm: "Delete this detection record?",
        clearConfirm: "Delete all detection history?",
        clearAll: "Clear All",
        noResults: "No matching records found",
        empty: "No detection history yet.",
        start: "Start Disease Detection",
        plant: "Plant",
        disease: "Disease",
        confidence: "Model Confidence",
        date: "Date & Time",
        top: "Top 3 Predictions",
        close: "Close",
        healthyStatus: "Healthy",
        diseaseStatus: "Disease Detected",
        error: "Could not load history. Please try again.",
        refresh: "Try Again",
        filename: "Image Name",
      };

  const loadHistory = async () => {
    setLoading(true);
    setError("");

    try {
      const data = await getDetectionHistory();
      setRecords(data);
    } catch (err) {
      console.error(err);
      setError(t.error);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadHistory();
  }, []);

  const isHealthy = (record) =>
    /healthy/i.test(record.diseaseName || "");

  const filteredRecords = useMemo(() => {
    return records.filter((record) => {
      const query = search.toLowerCase();

      const matchesSearch =
        (record.plantName || "").toLowerCase().includes(query) ||
        (record.diseaseName || "").toLowerCase().includes(query);

      const matchesFilter =
        filter === "all" ||
        (filter === "healthy" && isHealthy(record)) ||
        (filter === "diseased" && !isHealthy(record));

      return matchesSearch && matchesFilter;
    });
  }, [records, search, filter]);

  const healthyCount = records.filter(isHealthy).length;
  const diseasedCount = records.length - healthyCount;

  const formatDate = (date) =>
    new Date(date).toLocaleString(bn ? "bn-BD" : "en-US", {
      dateStyle: "medium",
      timeStyle: "short",
    });

  const displayName = (name) =>
    (name || "").replace(/_/g, " ");

  const handleDelete = async (id) => {
    if (!window.confirm(t.confirm)) return;

    try {
      await deleteDetectionHistory(id);
      setRecords((previous) => previous.filter((r) => r.id !== id));

      if (selected?.id === id) {
        setSelected(null);
      }
    } catch (err) {
      console.error(err);
      setError(t.error);
    }
  };

  const handleClearAll = async () => {
    if (!records.length || !window.confirm(t.clearConfirm)) return;

    try {
      await clearDetectionHistory();
      setRecords([]);
      setSelected(null);
    } catch (err) {
      console.error(err);
      setError(t.error);
    }
  };

  return (
    <main className="cv-history-page">
      <div className="cv-history-container">

        <header className="cv-history-header">
          <div>
            <span className="cv-history-badge">
              <HistoryIcon size={15} />
              CropVeyra AI
            </span>

            <h1>{t.title}</h1>
            <p>{t.subtitle}</p>
          </div>

          <Link to="/detect" className="cv-history-new-button">
            <ScanLine size={17} />
            {t.start}
          </Link>
        </header>

        <section className="cv-history-stats">
          <article>
            <div className="cv-history-stat-icon">
              <ScanLine />
            </div>
            <div>
              <strong>{records.length}</strong>
              <span>{t.total}</span>
            </div>
          </article>

          <article>
            <div className="cv-history-stat-icon healthy">
              <CheckCircle2 />
            </div>
            <div>
              <strong>{healthyCount}</strong>
              <span>{t.healthy}</span>
            </div>
          </article>

          <article>
            <div className="cv-history-stat-icon disease">
              <AlertCircle />
            </div>
            <div>
              <strong>{diseasedCount}</strong>
              <span>{t.diseased}</span>
            </div>
          </article>
        </section>

        <section className="cv-history-content">

          <div className="cv-history-toolbar">
            <div className="cv-history-search">
              <Search size={19} />
              <input
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                placeholder={t.search}
              />
            </div>

            <select
              value={filter}
              onChange={(e) => setFilter(e.target.value)}
              aria-label={t.all}
            >
              <option value="all">{t.all}</option>
              <option value="healthy">{t.healthyFilter}</option>
              <option value="diseased">{t.diseaseFilter}</option>
            </select>

            {records.length > 0 && (
              <button
                className="cv-history-clear"
                onClick={handleClearAll}
                type="button"
              >
                <Trash2 size={16} />
                {t.clearAll}
              </button>
            )}
          </div>

          <div className="cv-history-list-heading">
            <h2>{t.recent}</h2>
            <span>{filteredRecords.length} {bn ? "টি রেকর্ড" : "records"}</span>
          </div>

          {loading ? (
            <div className="cv-history-state">
              <RefreshCw className="cv-history-spinner" size={30} />
              <p>{bn ? "লোড হচ্ছে..." : "Loading history..."}</p>
            </div>
          ) : error ? (
            <div className="cv-history-state">
              <AlertCircle size={32} />
              <p>{error}</p>
              <button onClick={loadHistory}>{t.refresh}</button>
            </div>
          ) : filteredRecords.length === 0 ? (
            <div className="cv-history-empty">
              <div className="cv-history-empty-icon">
                <ImagePlus size={38} />
              </div>
              <h3>{records.length ? t.noResults : t.empty}</h3>
              <p>
                {records.length
                  ? t.search
                  : bn
                    ? "প্রথম ছবি আপলোড করে আপনার History তৈরি করুন।"
                    : "Upload your first plant image to create your history."}
              </p>
              {!records.length && (
                <Link to="/detect" className="cv-history-new-button">
                  <ScanLine size={17} />
                  {t.start}
                </Link>
              )}
            </div>
          ) : (
            <div className="cv-history-records">
              {filteredRecords.map((record) => {
                const healthy = isHealthy(record);
                const imageUrl = URL.createObjectURL(record.image);

                return (
                  <article className="cv-history-record" key={record.id}>
                    <img
                      src={imageUrl}
                      alt={record.plantName}
                      className="cv-history-thumbnail"
                      onLoad={() => URL.revokeObjectURL(imageUrl)}
                    />

                    <div className="cv-history-record-info">
                      <div className="cv-history-record-title">
                        <h3>
                          {displayName(record.plantName)} —{" "}
                          {displayName(record.diseaseName)}
                        </h3>

                        <span className={healthy ? "healthy" : "diseased"}>
                          {healthy ? t.healthyStatus : t.diseaseStatus}
                        </span>
                      </div>

                      <div className="cv-history-meta">
                        <span>
                          <Clock size={14} />
                          {formatDate(record.createdAt)}
                        </span>

                        <span>
                          <Leaf size={14} />
                          {record.confidence}%
                        </span>
                      </div>

                      <div className="cv-history-record-actions">
                        <button
                          type="button"
                          onClick={() => setSelected(record)}
                        >
                          <Eye size={15} />
                          {t.view}
                        </button>

                        <button
                          type="button"
                          className="delete"
                          onClick={() => handleDelete(record.id)}
                        >
                          <Trash2 size={15} />
                          {t.delete}
                        </button>
                      </div>
                    </div>
                  </article>
                );
              })}
            </div>
          )}
        </section>

        {selected && (
          <div
            className="cv-history-modal-backdrop"
            onClick={() => setSelected(null)}
          >
            <section
              className="cv-history-modal"
              onClick={(e) => e.stopPropagation()}
            >
              <button
                className="cv-history-modal-close"
                onClick={() => setSelected(null)}
                aria-label={t.close}
              >
                <X size={20} />
              </button>

              <h2>{t.view}</h2>

              <img
                src={URL.createObjectURL(selected.image)}
                alt={selected.plantName}
                className="cv-history-detail-image"
              />

              <div className="cv-history-detail-grid">
                <div>
                  <span>{t.plant}</span>
                  <strong>{displayName(selected.plantName)}</strong>
                </div>

                <div>
                  <span>{t.disease}</span>
                  <strong>{displayName(selected.diseaseName)}</strong>
                </div>

                <div>
                  <span>{t.confidence}</span>
                  <strong>{selected.confidence}%</strong>
                </div>

                <div>
                  <span>{t.date}</span>
                  <strong>{formatDate(selected.createdAt)}</strong>
                </div>

                <div>
                  <span>{t.filename}</span>
                  <strong>{selected.imageName}</strong>
                </div>
              </div>

              <h3 className="cv-history-top-heading">{t.top}</h3>

              {selected.topPredictions?.map((item, index) => (
                <div className="cv-history-top-item" key={index}>
                  <span>{index + 1}.</span>
                  <strong>
                    {displayName(item.plant_name)} —{" "}
                    {displayName(item.disease_name)}
                  </strong>
                  <b>{item.confidence}%</b>
                </div>
              ))}

              <button
                className="cv-history-modal-done"
                onClick={() => setSelected(null)}
              >
                {t.close}
              </button>
            </section>
          </div>
        )}

      </div>
    </main>
  );
}
