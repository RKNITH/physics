import { motion } from "framer-motion";
import { Zap, BookOpen, Trophy, Clock, ChevronRight, Atom } from "lucide-react";

export default function HomePage({ chapters, onSelectChapter, quizHistory }) {
  const totalQuizzes = quizHistory.length;
  const avgScore =
    totalQuizzes > 0
      ? Math.round(quizHistory.reduce((s, h) => s + h.percentage, 0) / totalQuizzes)
      : 0;
  const bestScore =
    totalQuizzes > 0 ? Math.max(...quizHistory.map((h) => h.percentage)) : 0;

  const stats = [
    { icon: BookOpen, label: "Quizzes Taken", value: totalQuizzes, color: "#00d4ff" },
    { icon: Trophy, label: "Best Score", value: `${bestScore}%`, color: "#ffbb00" },
    { icon: Zap, label: "Avg Score", value: `${avgScore}%`, color: "#00ff88" },
  ];

  return (
    <div className="min-h-screen grid-bg p-4 md:p-8">
      <div className="max-w-5xl mx-auto">
        {/* Header */}
        <motion.div
          className="text-center mb-12 pt-8"
          initial={{ opacity: 0, y: -30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
        >
          <motion.div
            className="flex justify-center mb-4"
            animate={{ rotate: [0, 10, -10, 0] }}
            transition={{ duration: 3, repeat: Infinity, ease: "easeInOut" }}
          >
            <Atom size={56} className="text-cyan-400" style={{ color: "#00d4ff" }} />
          </motion.div>
          <h1
            className="font-title text-5xl md:text-7xl font-bold mb-3 tracking-widest uppercase"
            style={{ color: "#00d4ff", textShadow: "0 0 30px rgba(0,212,255,0.5)" }}
          >
            PhysicsIQ
          </h1>
          <p className="text-lg md:text-xl" style={{ color: "#6b8aaa" }}>
            Class XII · NCERT
          </p>
          <div className="neon-line mt-4 mx-auto max-w-xs" />
        </motion.div>

        {/* Stats */}
        {totalQuizzes > 0 && (
          <motion.div
            className="grid grid-cols-3 gap-3 mb-10"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 }}
          >
            {stats.map((s, i) => (
              <motion.div
                key={s.label}
                className="rounded-xl p-3 md:p-4 text-center border border-gradient"
                style={{ background: "rgba(13,31,60,0.8)", borderColor: "#1a3a5c" }}
                initial={{ opacity: 0, scale: 0.8 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ delay: 0.1 * i + 0.3 }}
                whileHover={{ scale: 1.05 }}
              >
                <s.icon size={20} className="mx-auto mb-1" style={{ color: s.color }} />
                <div className="font-title text-2xl md:text-3xl font-bold" style={{ color: s.color }}>
                  {s.value}
                </div>
                <div className="text-xs" style={{ color: "#6b8aaa" }}>
                  {s.label}
                </div>
              </motion.div>
            ))}
          </motion.div>
        )}

        {/* Chapters */}
        <motion.h2
          className="font-title text-2xl font-bold mb-5 tracking-wider uppercase"
          style={{ color: "#6b8aaa" }}
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.4 }}
        >
          Select Chapter
        </motion.h2>

        <div className="space-y-4">
          {chapters.map((chapter, i) => (
            <motion.button
              key={chapter.id}
              className="w-full text-left rounded-2xl p-5 md:p-6 border relative overflow-hidden group"
              style={{
                background: "rgba(13,31,60,0.9)",
                borderColor: "#1a3a5c",
              }}
              initial={{ opacity: 0, x: -40 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: 0.1 * i + 0.5 }}
              whileHover={{ scale: 1.01, borderColor: "#00d4ff" }}
              whileTap={{ scale: 0.99 }}
              onClick={() => onSelectChapter(chapter)}
            >
              {/* Hover glow */}
              <motion.div
                className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-300"
                style={{ background: "linear-gradient(135deg, rgba(0,212,255,0.05), rgba(26,107,255,0.05))" }}
              />

              <div className="flex items-center justify-between relative z-10">
                <div className="flex items-center gap-4">
                  <span className="text-3xl md:text-4xl">{chapter.icon}</span>
                  <div>
                    <div className="flex items-center gap-2 mb-1">
                      <span
                        className="font-mono text-xs px-2 py-0.5 rounded"
                        style={{ background: "rgba(0,212,255,0.1)", color: "#00d4ff" }}
                      >
                        Chapter {chapter.id}
                      </span>
                      <span
                        className="text-xs px-2 py-0.5 rounded"
                        style={{ background: "rgba(0,255,136,0.1)", color: "#00ff88" }}
                      >
                        {chapter.topics.length} Topics
                      </span>
                    </div>
                    <h3 className="font-title text-xl md:text-2xl font-bold text-white">
                      {chapter.title}
                    </h3>
                    <p className="text-sm mt-1" style={{ color: "#6b8aaa" }}>
                      {chapter.description}
                    </p>
                  </div>
                </div>
                <motion.div
                  className="rounded-full p-2 flex-shrink-0"
                  style={{ background: "rgba(0,212,255,0.1)" }}
                  whileHover={{ x: 4 }}
                >
                  <ChevronRight size={20} style={{ color: "#00d4ff" }} />
                </motion.div>
              </div>

              {/* Coming soon badge for future chapters */}
              {chapter.comingSoon && (
                <div
                  className="absolute top-3 right-3 text-xs px-2 py-1 rounded font-mono"
                  style={{ background: "rgba(255,187,0,0.2)", color: "#ffbb00" }}
                >
                  COMING SOON
                </div>
              )}
            </motion.button>
          ))}
        </div>

        {/* Footer */}
        <motion.p
          className="text-center text-xs mt-10 pb-6"
          style={{ color: "#2a4a6a" }}
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.8 }}
        >
          20 Questions per topic · Instant feedback · Track your progress
        </motion.p>
      </div>
    </div>
  );
}
