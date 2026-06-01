import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { ArrowLeft, ArrowRight, CheckCircle, XCircle, Lightbulb, Clock } from "lucide-react";

export default function QuizPage({ chapter, topic, questions, onFinish, onBack }) {
  const [currentIdx, setCurrentIdx] = useState(0);
  const [selected, setSelected] = useState(null);
  const [answered, setAnswered] = useState(false);
  const [answers, setAnswers] = useState([]);
  const [showExplanation, setShowExplanation] = useState(false);
  const [seconds, setSeconds] = useState(0);
  const [direction, setDirection] = useState(1);

  const current = questions[currentIdx];
  const isLast = currentIdx === questions.length - 1;
  const progress = ((currentIdx) / questions.length) * 100;

  useEffect(() => {
    const timer = setInterval(() => setSeconds((s) => s + 1), 1000);
    return () => clearInterval(timer);
  }, []);

  const formatTime = (s) => {
    const m = Math.floor(s / 60);
    return `${m}:${String(s % 60).padStart(2, "0")}`;
  };

  const handleSelect = (optionIdx) => {
    if (answered) return;
    setSelected(optionIdx);
    setAnswered(true);
    setAnswers((prev) => [
      ...prev,
      { questionId: current.id, selected: optionIdx, correct: current.answer },
    ]);
  };

  const handleNext = () => {
    if (isLast) {
      const score = answers.filter((a) => a.selected === a.correct).length + (selected === current.answer ? 1 : 0);
      const allAnswers = answers;
      // compute final
      const finalAnswers = answers.length < questions.length
        ? [...answers]
        : answers;
      onFinish({
        topicId: topic.id,
        topicTitle: topic.title,
        chapterId: chapter.id,
        chapterTitle: chapter.title,
        answers: finalAnswers,
        totalQuestions: questions.length,
        score: finalAnswers.filter((a) => a.selected === a.correct).length,
        percentage: Math.round((finalAnswers.filter((a) => a.selected === a.correct).length / questions.length) * 100),
        timeTaken: seconds,
        date: Date.now(),
        questions: questions,
      });
      return;
    }
    setDirection(1);
    setCurrentIdx((i) => i + 1);
    setSelected(null);
    setAnswered(false);
    setShowExplanation(false);
  };

  const getOptionStyle = (optIdx) => {
    if (!answered) {
      return {
        background: selected === optIdx ? "rgba(26,107,255,0.2)" : "rgba(13,31,60,0.8)",
        borderColor: selected === optIdx ? "#1a6bff" : "#1a3a5c",
        color: "#e8f4ff",
      };
    }
    if (optIdx === current.answer) {
      return {
        background: "rgba(0,255,136,0.1)",
        borderColor: "#00ff88",
        color: "#00ff88",
      };
    }
    if (optIdx === selected && selected !== current.answer) {
      return {
        background: "rgba(255,61,113,0.1)",
        borderColor: "#ff3d71",
        color: "#ff3d71",
      };
    }
    return {
      background: "rgba(13,31,60,0.4)",
      borderColor: "#0a1628",
      color: "#2a4a6a",
    };
  };

  const optionLetters = ["A", "B", "C", "D"];

  return (
    <div className="min-h-screen grid-bg p-4 md:p-6">
      <div className="max-w-2xl mx-auto">
        {/* Top bar */}
        <motion.div
          className="flex items-center justify-between mb-5"
          initial={{ opacity: 0, y: -10 }}
          animate={{ opacity: 1, y: 0 }}
        >
          <motion.button
            className="flex items-center gap-1.5 text-sm px-3 py-2 rounded-lg"
            style={{ color: "#6b8aaa", background: "rgba(13,31,60,0.6)" }}
            whileHover={{ x: -2 }}
            onClick={onBack}
          >
            <ArrowLeft size={14} /> Exit
          </motion.button>

          <div className="text-center">
            <div className="font-title text-sm font-bold text-white">{topic.title}</div>
            <div className="text-xs" style={{ color: "#6b8aaa" }}>
              Chapter {chapter.id}
            </div>
          </div>

          <div
            className="flex items-center gap-1.5 text-sm px-3 py-2 rounded-lg font-mono"
            style={{ color: "#00d4ff", background: "rgba(0,212,255,0.1)" }}
          >
            <Clock size={13} />
            {formatTime(seconds)}
          </div>
        </motion.div>

        {/* Progress bar */}
        <div className="mb-5">
          <div className="flex justify-between text-xs mb-1.5" style={{ color: "#6b8aaa" }}>
            <span>Question {currentIdx + 1} of {questions.length}</span>
            <span className="font-mono">
              {answers.filter((a) => a.selected === a.correct).length} correct so far
            </span>
          </div>
          <div className="h-1.5 rounded-full overflow-hidden" style={{ background: "#0a1628" }}>
            <motion.div
              className="h-full rounded-full"
              style={{ background: "linear-gradient(90deg, #00d4ff, #1a6bff)" }}
              animate={{ width: `${((currentIdx + (answered ? 1 : 0)) / questions.length) * 100}%` }}
              transition={{ duration: 0.5 }}
            />
          </div>
          {/* Dots */}
          <div className="flex gap-1 mt-2 flex-wrap">
            {questions.map((_, i) => {
              const ans = answers[i];
              let color = "#1a3a5c";
              if (ans) color = ans.selected === ans.correct ? "#00ff88" : "#ff3d71";
              if (i === currentIdx) color = "#1a6bff";
              return (
                <motion.div
                  key={i}
                  className="rounded-full"
                  style={{ background: color, width: i === currentIdx ? 20 : 8, height: 8 }}
                  transition={{ duration: 0.3 }}
                />
              );
            })}
          </div>
        </div>

        {/* Question card */}
        <AnimatePresence mode="wait">
          <motion.div
            key={currentIdx}
            className="rounded-2xl p-5 md:p-7 mb-4 border"
            style={{ background: "rgba(13,31,60,0.95)", borderColor: "#1a3a5c" }}
            initial={{ opacity: 0, x: 50 * direction }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: -50 * direction }}
            transition={{ duration: 0.25, ease: "easeOut" }}
          >
            {/* Q number badge */}
            <div className="flex items-center gap-2 mb-4">
              <span
                className="font-mono text-xs px-2 py-0.5 rounded"
                style={{ background: "rgba(26,107,255,0.15)", color: "#1a6bff" }}
              >
                Q{currentIdx + 1}
              </span>
              {answered && (
                <motion.span
                  initial={{ opacity: 0, scale: 0.5 }}
                  animate={{ opacity: 1, scale: 1 }}
                  className="text-xs"
                  style={{ color: selected === current.answer ? "#00ff88" : "#ff3d71" }}
                >
                  {selected === current.answer ? "✓ Correct!" : "✗ Wrong"}
                </motion.span>
              )}
            </div>

            <h2 className="text-base md:text-lg font-semibold text-white leading-relaxed mb-5">
              {current.question}
            </h2>

            {/* Options */}
            <div className="space-y-2.5">
              {current.options.map((opt, optIdx) => (
                <motion.button
                  key={optIdx}
                  className="w-full text-left rounded-xl p-3.5 border transition-all duration-200 flex items-center gap-3"
                  style={getOptionStyle(optIdx)}
                  whileHover={!answered ? { scale: 1.01, x: 3 } : {}}
                  whileTap={!answered ? { scale: 0.99 } : {}}
                  onClick={() => handleSelect(optIdx)}
                >
                  {/* Letter */}
                  <span
                    className="font-mono text-xs font-bold w-6 h-6 rounded flex items-center justify-center flex-shrink-0"
                    style={{
                      background: answered && optIdx === current.answer
                        ? "rgba(0,255,136,0.2)"
                        : answered && optIdx === selected && selected !== current.answer
                        ? "rgba(255,61,113,0.2)"
                        : "rgba(255,255,255,0.05)",
                      color: "inherit",
                    }}
                  >
                    {optionLetters[optIdx]}
                  </span>
                  <span className="text-sm leading-snug">{opt}</span>
                  {answered && optIdx === current.answer && (
                    <CheckCircle size={16} className="ml-auto flex-shrink-0" style={{ color: "#00ff88" }} />
                  )}
                  {answered && optIdx === selected && selected !== current.answer && (
                    <XCircle size={16} className="ml-auto flex-shrink-0" style={{ color: "#ff3d71" }} />
                  )}
                </motion.button>
              ))}
            </div>

            {/* Explanation */}
            {answered && (
              <motion.div
                initial={{ opacity: 0, height: 0 }}
                animate={{ opacity: 1, height: "auto" }}
                transition={{ delay: 0.3 }}
                className="mt-4"
              >
                <button
                  className="flex items-center gap-1.5 text-xs mb-2"
                  style={{ color: "#ffbb00" }}
                  onClick={() => setShowExplanation((s) => !s)}
                >
                  <Lightbulb size={13} />
                  {showExplanation ? "Hide" : "Show"} Explanation
                </button>
                <AnimatePresence>
                  {showExplanation && (
                    <motion.div
                      initial={{ opacity: 0, y: -5 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, y: -5 }}
                      className="rounded-xl p-4 text-sm leading-relaxed"
                      style={{ background: "rgba(255,187,0,0.06)", border: "1px solid rgba(255,187,0,0.2)", color: "#c8a840" }}
                    >
                      {current.explanation}
                    </motion.div>
                  )}
                </AnimatePresence>
              </motion.div>
            )}
          </motion.div>
        </AnimatePresence>

        {/* Next button */}
        {answered && (
          <motion.button
            className="w-full rounded-xl py-4 flex items-center justify-center gap-2 font-title text-lg font-bold tracking-wider uppercase"
            style={{
              background: isLast
                ? "linear-gradient(135deg, #00ff88, #00d4ff)"
                : "linear-gradient(135deg, #1a6bff, #00d4ff)",
              color: "#050a14",
            }}
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            whileHover={{ scale: 1.02 }}
            whileTap={{ scale: 0.98 }}
            onClick={handleNext}
          >
            {isLast ? "See Results" : "Next Question"}
            <ArrowRight size={18} />
          </motion.button>
        )}
      </div>
    </div>
  );
}
