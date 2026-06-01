import { motion } from "framer-motion";
import { ArrowLeft, Play, CheckCircle, Clock } from "lucide-react";

export default function TopicPage({ chapter, onSelectTopic, onBack, quizHistory }) {
  const getTopicHistory = (topicId) => {
    return quizHistory
      .filter((h) => h.topicId === topicId)
      .sort((a, b) => b.date - a.date);
  };

  const getScoreColor = (pct) => {
    if (pct >= 80) return "#00ff88";
    if (pct >= 50) return "#ffbb00";
    return "#ff3d71";
  };

  return (
    <div className="min-h-screen grid-bg p-4 md:p-8">
      <div className="max-w-3xl mx-auto">
        {/* Header */}
        <motion.div
          className="mb-8 pt-4"
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
        >
          <motion.button
            className="flex items-center gap-2 text-sm mb-6 px-3 py-2 rounded-lg"
            style={{ color: "#6b8aaa", background: "rgba(13,31,60,0.6)" }}
            whileHover={{ x: -3, color: "#00d4ff" }}
            onClick={onBack}
          >
            <ArrowLeft size={16} />
            Back to Chapters
          </motion.button>

          <div className="flex items-center gap-3 mb-2">
            <span className="text-4xl">{chapter.icon}</span>
            <div>
              <span
                className="font-mono text-xs px-2 py-0.5 rounded block mb-1"
                style={{ background: "rgba(0,212,255,0.1)", color: "#00d4ff", display: "inline-block" }}
              >
                Chapter {chapter.id}
              </span>
              <h1 className="font-title text-3xl md:text-4xl font-bold text-white">
                {chapter.title}
              </h1>
            </div>
          </div>
          <div className="neon-line mt-4" />
        </motion.div>

        {/* Topics */}
        <motion.h2
          className="font-title text-xl font-bold mb-4 tracking-wider uppercase"
          style={{ color: "#6b8aaa" }}
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.2 }}
        >
          Choose a Topic · 20 Questions Each
        </motion.h2>

        <div className="space-y-3">
          {chapter.topics.map((topic, i) => {
            const history = getTopicHistory(topic.id);
            const latest = history[0];
            const attempted = history.length > 0;

            return (
              <motion.button
                key={topic.id}
                className="w-full text-left rounded-xl p-4 md:p-5 border relative overflow-hidden group"
                style={{
                  background: "rgba(13,31,60,0.9)",
                  borderColor: attempted ? "rgba(0,255,136,0.2)" : "#1a3a5c",
                }}
                initial={{ opacity: 0, x: -30 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: i * 0.07 + 0.3 }}
                whileHover={{ scale: 1.01 }}
                whileTap={{ scale: 0.98 }}
                onClick={() => onSelectTopic(topic)}
              >
                <motion.div
                  className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity"
                  style={{ background: "linear-gradient(135deg, rgba(0,212,255,0.04), transparent)" }}
                />

                <div className="flex items-center justify-between relative z-10">
                  <div className="flex items-center gap-4">
                    {/* Index */}
                    <div
                      className="w-9 h-9 rounded-lg flex items-center justify-center font-mono text-sm font-bold flex-shrink-0"
                      style={{
                        background: attempted ? "rgba(0,255,136,0.1)" : "rgba(26,107,255,0.1)",
                        color: attempted ? "#00ff88" : "#1a6bff",
                        border: `1px solid ${attempted ? "rgba(0,255,136,0.3)" : "rgba(26,107,255,0.3)"}`,
                      }}
                    >
                      {String(i + 1).padStart(2, "0")}
                    </div>

                    <div>
                      <div className="font-semibold text-white text-sm md:text-base">
                        {topic.title}
                      </div>
                      {attempted ? (
                        <div className="flex items-center gap-2 mt-1">
                          <CheckCircle size={12} style={{ color: "#00ff88" }} />
                          <span className="text-xs" style={{ color: "#6b8aaa" }}>
                            Last: {" "}
                            <span style={{ color: getScoreColor(latest.percentage) }}>
                              {latest.percentage}%
                            </span>
                            {" "}· {history.length} attempt{history.length > 1 ? "s" : ""}
                          </span>
                        </div>
                      ) : (
                        <div className="flex items-center gap-1 mt-1">
                          <Clock size={12} style={{ color: "#2a4a6a" }} />
                          <span className="text-xs" style={{ color: "#2a4a6a" }}>
                            Not attempted
                          </span>
                        </div>
                      )}
                    </div>
                  </div>

                  <div className="flex items-center gap-3">
                    {attempted && (
                      <div
                        className="text-sm font-bold font-mono"
                        style={{ color: getScoreColor(latest.percentage) }}
                      >
                        {latest.percentage}%
                      </div>
                    )}
                    <motion.div
                      className="rounded-full p-2"
                      style={{ background: "rgba(26,107,255,0.15)" }}
                      whileHover={{ scale: 1.1 }}
                    >
                      <Play size={14} style={{ color: "#1a6bff" }} />
                    </motion.div>
                  </div>
                </div>
              </motion.button>
            );
          })}
        </div>
      </div>
    </div>
  );
}
