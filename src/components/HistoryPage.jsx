import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { ArrowLeft, Trash2, Eye, ChevronDown, ChevronUp, CheckCircle, XCircle, Calendar, Trophy } from "lucide-react";

export default function HistoryPage({ history, onBack, onClear, onReview }) {
  const [expandedId, setExpandedId] = useState(null);
  const [confirmClear, setConfirmClear] = useState(false);

  const getScoreColor = (pct) => {
    if (pct >= 80) return "#00ff88";
    if (pct >= 50) return "#ffbb00";
    return "#ff3d71";
  };

  const formatDate = (ts) => {
    return new Date(ts).toLocaleDateString("en-IN", {
      day: "numeric", month: "short", year: "numeric",
      hour: "2-digit", minute: "2-digit",
    });
  };

  const formatTime = (s) => {
    const m = Math.floor(s / 60);
    return `${m}m ${s % 60}s`;
  };

  const sortedHistory = [...history].sort((a, b) => b.date - a.date);

  return (
    <div className="min-h-screen grid-bg p-4 md:p-8 pb-16">
      <div className="max-w-2xl mx-auto">
        <motion.div
          className="flex items-center justify-between mb-8 pt-4"
          initial={{ opacity: 0, y: -10 }}
          animate={{ opacity: 1, y: 0 }}
        >
          <motion.button
            className="flex items-center gap-1.5 text-sm px-3 py-2 rounded-lg"
            style={{ color: "#6b8aaa", background: "rgba(13,31,60,0.6)" }}
            whileHover={{ x: -2 }}
            onClick={onBack}
          >
            <ArrowLeft size={14} /> Back
          </motion.button>
          <h1 className="font-title text-2xl font-bold text-white">Quiz History</h1>
          {history.length > 0 && (
            <motion.button
              className="flex items-center gap-1.5 text-xs px-3 py-2 rounded-lg"
              style={{ color: "#ff3d71", background: "rgba(255,61,113,0.1)" }}
              whileHover={{ scale: 1.05 }}
              onClick={() => setConfirmClear(true)}
            >
              <Trash2 size={13} /> Clear
            </motion.button>
          )}
        </motion.div>

        {/* Confirm clear */}
        <AnimatePresence>
          {confirmClear && (
            <motion.div
              className="rounded-xl p-4 mb-4 border text-center"
              style={{ background: "rgba(255,61,113,0.08)", borderColor: "rgba(255,61,113,0.3)" }}
              initial={{ opacity: 0, y: -10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -10 }}
            >
              <p className="text-sm text-white mb-3">Clear all quiz history? This cannot be undone.</p>
              <div className="flex gap-2 justify-center">
                <button
                  className="px-4 py-1.5 rounded-lg text-sm"
                  style={{ background: "rgba(255,61,113,0.2)", color: "#ff3d71" }}
                  onClick={() => { onClear(); setConfirmClear(false); }}
                >
                  Yes, Clear
                </button>
                <button
                  className="px-4 py-1.5 rounded-lg text-sm"
                  style={{ background: "rgba(13,31,60,0.8)", color: "#6b8aaa" }}
                  onClick={() => setConfirmClear(false)}
                >
                  Cancel
                </button>
              </div>
            </motion.div>
          )}
        </AnimatePresence>

        {history.length === 0 ? (
          <motion.div
            className="text-center py-20"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
          >
            <Trophy size={48} className="mx-auto mb-4" style={{ color: "#1a3a5c" }} />
            <p className="text-lg" style={{ color: "#2a4a6a" }}>No quizzes taken yet.</p>
            <p className="text-sm mt-2" style={{ color: "#1a3a5c" }}>Start a quiz to see your history here.</p>
          </motion.div>
        ) : (
          <div className="space-y-3">
            {sortedHistory.map((item, i) => {
              const isExpanded = expandedId === item.date;
              const color = getScoreColor(item.percentage);

              return (
                <motion.div
                  key={item.date}
                  className="rounded-xl border overflow-hidden"
                  style={{
                    background: "rgba(13,31,60,0.9)",
                    borderColor: "#1a3a5c",
                  }}
                  initial={{ opacity: 0, y: 15 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: i * 0.05 }}
                >
                  <button
                    className="w-full p-4 text-left flex items-center gap-4"
                    onClick={() => setExpandedId(isExpanded ? null : item.date)}
                  >
                    {/* Score circle */}
                    <div
                      className="w-12 h-12 rounded-full flex items-center justify-center font-bold text-sm flex-shrink-0"
                      style={{
                        border: `2px solid ${color}`,
                        color: color,
                        background: `${color}15`,
                      }}
                    >
                      {item.percentage}%
                    </div>

                    <div className="flex-1 min-w-0">
                      <div className="font-semibold text-white text-sm truncate">{item.topicTitle}</div>
                      <div className="text-xs mt-0.5 truncate" style={{ color: "#6b8aaa" }}>
                        {item.chapterTitle}
                      </div>
                      <div className="flex items-center gap-3 mt-1">
                        <span className="text-xs" style={{ color: "#00ff88" }}>
                          ✓ {item.score}/{item.totalQuestions}
                        </span>
                        <span className="text-xs" style={{ color: "#2a4a6a" }}>
                          {formatTime(item.timeTaken)}
                        </span>
                        <span className="text-xs" style={{ color: "#2a4a6a" }}>
                          {formatDate(item.date)}
                        </span>
                      </div>
                    </div>
                    {isExpanded ? <ChevronUp size={14} style={{ color: "#6b8aaa" }} /> : <ChevronDown size={14} style={{ color: "#6b8aaa" }} />}
                  </button>

                  <AnimatePresence>
                    {isExpanded && (
                      <motion.div
                        initial={{ height: 0, opacity: 0 }}
                        animate={{ height: "auto", opacity: 1 }}
                        exit={{ height: 0, opacity: 0 }}
                        className="px-4 pb-4"
                      >
                        {/* Question summary */}
                        <div className="space-y-2 mb-3 max-h-60 overflow-y-auto pr-1">
                          {item.questions && item.answers && item.questions.map((q, qi) => {
                            const ans = item.answers[qi];
                            if (!ans) return null;
                            const isCorrect = ans.selected === ans.correct;
                            const optionLetters = ["A", "B", "C", "D"];
                            return (
                              <div
                                key={qi}
                                className="flex items-start gap-2 text-xs p-2.5 rounded-lg"
                                style={{
                                  background: isCorrect ? "rgba(0,255,136,0.05)" : "rgba(255,61,113,0.05)",
                                }}
                              >
                                {isCorrect
                                  ? <CheckCircle size={12} className="flex-shrink-0 mt-0.5" style={{ color: "#00ff88" }} />
                                  : <XCircle size={12} className="flex-shrink-0 mt-0.5" style={{ color: "#ff3d71" }} />
                                }
                                <div className="flex-1 min-w-0">
                                  <div className="text-white truncate">{q.question}</div>
                                  {!isCorrect && (
                                    <div className="flex gap-2 mt-0.5">
                                      <span style={{ color: "#ff3d71" }}>You: {optionLetters[ans.selected]}</span>
                                      <span style={{ color: "#00ff88" }}>Ans: {optionLetters[ans.correct]}</span>
                                    </div>
                                  )}
                                </div>
                              </div>
                            );
                          })}
                        </div>
                        <button
                          className="w-full py-2 rounded-lg text-xs flex items-center justify-center gap-1.5 border"
                          style={{ borderColor: "#1a3a5c", color: "#00d4ff", background: "rgba(0,212,255,0.06)" }}
                          onClick={() => onReview(item)}
                        >
                          <Eye size={13} /> Full Review
                        </button>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </motion.div>
              );
            })}
          </div>
        )}
      </div>
    </div>
  );
}
