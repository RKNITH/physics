import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Trophy, Clock, CheckCircle, XCircle, RotateCcw, Home, Eye, ChevronDown, ChevronUp } from "lucide-react";

export default function ResultsPage({ result, onRetry, onHome, onViewHistory }) {
  const { score, totalQuestions, percentage, timeTaken, topicTitle, chapterTitle, answers, questions } = result;
  const [showReview, setShowReview] = useState(false);
  const [expandedQ, setExpandedQ] = useState(null);

  const formatTime = (s) => {
    const m = Math.floor(s / 60);
    return `${m}m ${s % 60}s`;
  };

  const getGrade = (pct) => {
    if (pct >= 90) return { label: "OUTSTANDING", color: "#00ff88", emoji: "🏆" };
    if (pct >= 75) return { label: "EXCELLENT", color: "#00d4ff", emoji: "⭐" };
    if (pct >= 60) return { label: "GOOD", color: "#1a6bff", emoji: "👍" };
    if (pct >= 40) return { label: "AVERAGE", color: "#ffbb00", emoji: "📚" };
    return { label: "NEEDS WORK", color: "#ff3d71", emoji: "💪" };
  };

  const grade = getGrade(percentage);
  const optionLetters = ["A", "B", "C", "D"];
  const wrong = answers.filter((a) => a.selected !== a.correct);
  const correct = answers.filter((a) => a.selected === a.correct);

  return (
    <div className="min-h-screen grid-bg p-4 md:p-6 pb-16">
      <div className="max-w-2xl mx-auto">
        {/* Score Card */}
        <motion.div
          className="rounded-2xl p-6 md:p-8 mb-5 text-center border relative overflow-hidden"
          style={{ background: "rgba(13,31,60,0.95)", borderColor: "#1a3a5c" }}
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.5, ease: "easeOut" }}
        >
          {/* Background glow */}
          <div
            className="absolute inset-0 opacity-20"
            style={{ background: `radial-gradient(circle at center, ${grade.color}, transparent 70%)` }}
          />

          <motion.div
            className="text-5xl mb-2"
            animate={{ scale: [1, 1.1, 1] }}
            transition={{ duration: 1, delay: 0.5 }}
          >
            {grade.emoji}
          </motion.div>

          <div className="font-mono text-xs tracking-widest mb-2" style={{ color: grade.color }}>
            {grade.label}
          </div>

          {/* Score circle */}
          <motion.div className="relative inline-block mb-4">
            <svg width="140" height="140" viewBox="0 0 140 140">
              <circle cx="70" cy="70" r="60" fill="none" stroke="#1a3a5c" strokeWidth="8" />
              <motion.circle
                cx="70" cy="70" r="60"
                fill="none"
                stroke={grade.color}
                strokeWidth="8"
                strokeLinecap="round"
                strokeDasharray={`${2 * Math.PI * 60}`}
                strokeDashoffset={`${2 * Math.PI * 60 * (1 - percentage / 100)}`}
                transform="rotate(-90 70 70)"
                initial={{ strokeDashoffset: `${2 * Math.PI * 60}` }}
                animate={{ strokeDashoffset: `${2 * Math.PI * 60 * (1 - percentage / 100)}` }}
                transition={{ duration: 1.2, delay: 0.3, ease: "easeOut" }}
                style={{ filter: `drop-shadow(0 0 8px ${grade.color})` }}
              />
            </svg>
            <div className="absolute inset-0 flex flex-col items-center justify-center">
              <motion.div
                className="font-title text-4xl font-bold"
                style={{ color: grade.color }}
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: 0.8 }}
              >
                {percentage}%
              </motion.div>
              <div className="text-xs" style={{ color: "#6b8aaa" }}>score</div>
            </div>
          </motion.div>

          <div className="font-title text-xl font-bold text-white mb-1">{topicTitle}</div>
          <div className="text-sm" style={{ color: "#6b8aaa" }}>{chapterTitle}</div>

          {/* Stats row */}
          <div className="grid grid-cols-3 gap-3 mt-5">
            {[
              { icon: CheckCircle, label: "Correct", value: correct.length, color: "#00ff88" },
              { icon: XCircle, label: "Wrong", value: wrong.length, color: "#ff3d71" },
              { icon: Clock, label: "Time", value: formatTime(timeTaken), color: "#00d4ff" },
            ].map((s) => (
              <div
                key={s.label}
                className="rounded-xl p-3"
                style={{ background: "rgba(5,10,20,0.6)" }}
              >
                <s.icon size={16} className="mx-auto mb-1" style={{ color: s.color }} />
                <div className="font-bold text-lg" style={{ color: s.color }}>{s.value}</div>
                <div className="text-xs" style={{ color: "#6b8aaa" }}>{s.label}</div>
              </div>
            ))}
          </div>
        </motion.div>

        {/* Action buttons */}
        <motion.div
          className="grid grid-cols-2 gap-3 mb-5"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.5 }}
        >
          <motion.button
            className="rounded-xl py-3.5 flex items-center justify-center gap-2 font-title font-bold tracking-wider uppercase text-sm"
            style={{ background: "linear-gradient(135deg, #1a6bff, #00d4ff)", color: "#050a14" }}
            whileHover={{ scale: 1.03 }}
            whileTap={{ scale: 0.97 }}
            onClick={onRetry}
          >
            <RotateCcw size={15} /> Retry Quiz
          </motion.button>
          <motion.button
            className="rounded-xl py-3.5 flex items-center justify-center gap-2 font-title font-bold tracking-wider uppercase text-sm border"
            style={{ background: "rgba(13,31,60,0.8)", borderColor: "#1a3a5c", color: "#e8f4ff" }}
            whileHover={{ scale: 1.03, borderColor: "#00d4ff" }}
            whileTap={{ scale: 0.97 }}
            onClick={onHome}
          >
            <Home size={15} /> Home
          </motion.button>
        </motion.div>

        {/* Review Button */}
        <motion.button
          className="w-full rounded-xl py-3.5 flex items-center justify-center gap-2 border mb-5"
          style={{
            background: "rgba(13,31,60,0.6)",
            borderColor: showReview ? "#ffbb00" : "#1a3a5c",
            color: showReview ? "#ffbb00" : "#6b8aaa",
          }}
          whileHover={{ scale: 1.01 }}
          onClick={() => setShowReview((s) => !s)}
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.6 }}
        >
          <Eye size={15} />
          {showReview ? "Hide" : "Review"} All Questions
          {showReview ? <ChevronUp size={14} /> : <ChevronDown size={14} />}
        </motion.button>

        {/* Review Panel */}
        <AnimatePresence>
          {showReview && (
            <motion.div
              initial={{ opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: "auto" }}
              exit={{ opacity: 0, height: 0 }}
              className="space-y-3"
            >
              {questions.map((q, i) => {
                const ans = answers[i];
                if (!ans) return null;
                const isCorrect = ans.selected === ans.correct;
                const isExpanded = expandedQ === i;

                return (
                  <motion.div
                    key={q.id}
                    className="rounded-xl border overflow-hidden"
                    style={{
                      borderColor: isCorrect ? "rgba(0,255,136,0.3)" : "rgba(255,61,113,0.3)",
                      background: "rgba(13,31,60,0.9)",
                    }}
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: i * 0.03 }}
                  >
                    <button
                      className="w-full p-4 text-left flex items-start gap-3"
                      onClick={() => setExpandedQ(isExpanded ? null : i)}
                    >
                      <div
                        className="w-6 h-6 rounded-full flex items-center justify-center flex-shrink-0 mt-0.5"
                        style={{
                          background: isCorrect ? "rgba(0,255,136,0.15)" : "rgba(255,61,113,0.15)",
                        }}
                      >
                        {isCorrect
                          ? <CheckCircle size={14} style={{ color: "#00ff88" }} />
                          : <XCircle size={14} style={{ color: "#ff3d71" }} />
                        }
                      </div>
                      <div className="flex-1 min-w-0">
                        <div className="flex items-center gap-2 mb-1">
                          <span className="font-mono text-xs" style={{ color: "#6b8aaa" }}>Q{i + 1}</span>
                          {!isCorrect && (
                            <span className="text-xs px-1.5 rounded" style={{ background: "rgba(255,61,113,0.1)", color: "#ff3d71" }}>
                              WRONG
                            </span>
                          )}
                        </div>
                        <p className="text-sm text-white leading-snug">{q.question}</p>
                        <div className="flex gap-3 mt-2 text-xs flex-wrap">
                          {!isCorrect && (
                            <span style={{ color: "#ff3d71" }}>
                              Your answer: {optionLetters[ans.selected]}
                            </span>
                          )}
                          <span style={{ color: "#00ff88" }}>
                            Correct: {optionLetters[ans.correct]}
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
                          {/* All options */}
                          <div className="space-y-1.5 mb-3">
                            {q.options.map((opt, optIdx) => (
                              <div
                                key={optIdx}
                                className="flex items-center gap-2 px-3 py-2 rounded-lg text-sm"
                                style={{
                                  background: optIdx === q.answer
                                    ? "rgba(0,255,136,0.08)"
                                    : optIdx === ans.selected && !isCorrect
                                    ? "rgba(255,61,113,0.08)"
                                    : "rgba(255,255,255,0.02)",
                                  color: optIdx === q.answer
                                    ? "#00ff88"
                                    : optIdx === ans.selected && !isCorrect
                                    ? "#ff3d71"
                                    : "#6b8aaa",
                                }}
                              >
                                <span className="font-mono text-xs font-bold">{optionLetters[optIdx]}.</span>
                                {opt}
                                {optIdx === q.answer && (
                                  <CheckCircle size={12} className="ml-auto" style={{ color: "#00ff88" }} />
                                )}
                                {optIdx === ans.selected && !isCorrect && (
                                  <XCircle size={12} className="ml-auto" style={{ color: "#ff3d71" }} />
                                )}
                              </div>
                            ))}
                          </div>
                          {/* Explanation */}
                          <div
                            className="rounded-lg p-3 text-xs leading-relaxed"
                            style={{ background: "rgba(255,187,0,0.06)", border: "1px solid rgba(255,187,0,0.15)", color: "#c8a840" }}
                          >
                            💡 {q.explanation}
                          </div>
                        </motion.div>
                      )}
                    </AnimatePresence>
                  </motion.div>
                );
              })}
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </div>
  );
}
