import { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { History } from "lucide-react";
import HomePage from "./components/HomePage";
import TopicPage from "./components/TopicPage";
import QuizPage from "./components/QuizPage";
import ResultsPage from "./components/ResultsPage";
import HistoryPage from "./components/HistoryPage";
import { chapters, questions } from "./data/questions";
import { useLocalStorage } from "./hooks/useLocalStorage";

const PAGE = {
  HOME: "home",
  TOPIC: "topic",
  QUIZ: "quiz",
  RESULTS: "results",
  HISTORY: "history",
};

export default function App() {
  const [page, setPage] = useState(PAGE.HOME);
  const [selectedChapter, setSelectedChapter] = useState(null);
  const [selectedTopic, setSelectedTopic] = useState(null);
  const [currentResult, setCurrentResult] = useState(null);
  const [quizHistory, setQuizHistory] = useLocalStorage("physicsiq_history", []);

  const handleSelectChapter = (chapter) => {
    setSelectedChapter(chapter);
    setPage(PAGE.TOPIC);
  };

  const handleSelectTopic = (topic) => {
    setSelectedTopic(topic);
    setPage(PAGE.QUIZ);
  };

  const handleFinishQuiz = (result) => {
    setCurrentResult(result);
    setQuizHistory((prev) => [result, ...prev].slice(0, 100));
    setPage(PAGE.RESULTS);
  };

  const handleRetry = () => {
    setPage(PAGE.QUIZ);
  };

  const handleReviewFromHistory = (historyItem) => {
    setCurrentResult(historyItem);
    setPage(PAGE.RESULTS);
  };

  const pageVariants = {
    initial: { opacity: 0, y: 10 },
    animate: { opacity: 1, y: 0 },
    exit: { opacity: 0, y: -10 },
  };

  return (
    <div className="relative">
      <div className="scanline" />

      {page !== PAGE.QUIZ && page !== PAGE.HISTORY && (
        <motion.button
          className="fixed top-4 right-4 z-50 flex items-center gap-1.5 px-3 py-2 rounded-lg text-xs border"
          style={{
            background: "rgba(13,31,60,0.9)",
            borderColor: "#1a3a5c",
            color: "#6b8aaa",
            backdropFilter: "blur(10px)",
          }}
          whileHover={{ scale: 1.05, borderColor: "#00d4ff", color: "#00d4ff" }}
          onClick={() => setPage(PAGE.HISTORY)}
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
        >
          <History size={13} />
          History
          {quizHistory.length > 0 && (
            <span
              className="w-4 h-4 rounded-full text-xs flex items-center justify-center font-bold"
              style={{ background: "#1a6bff", color: "white" }}
            >
              {quizHistory.length > 9 ? "9+" : quizHistory.length}
            </span>
          )}
        </motion.button>
      )}

      <AnimatePresence mode="wait">
        {page === PAGE.HOME && (
          <motion.div key="home" {...pageVariants} transition={{ duration: 0.25 }}>
            <HomePage
              chapters={chapters}
              onSelectChapter={handleSelectChapter}
              quizHistory={quizHistory}
            />
          </motion.div>
        )}

        {page === PAGE.TOPIC && selectedChapter && (
          <motion.div key="topic" {...pageVariants} transition={{ duration: 0.25 }}>
            <TopicPage
              chapter={selectedChapter}
              onSelectTopic={handleSelectTopic}
              onBack={() => setPage(PAGE.HOME)}
              quizHistory={quizHistory}
            />
          </motion.div>
        )}

        {page === PAGE.QUIZ && selectedTopic && selectedChapter && (
          <motion.div key="quiz" {...pageVariants} transition={{ duration: 0.25 }}>
            <QuizPage
              chapter={selectedChapter}
              topic={selectedTopic}
              questions={questions[selectedTopic.id] || []}
              onFinish={handleFinishQuiz}
              onBack={() => setPage(PAGE.TOPIC)}
            />
          </motion.div>
        )}

        {page === PAGE.RESULTS && currentResult && (
          <motion.div key="results" {...pageVariants} transition={{ duration: 0.25 }}>
            <ResultsPage
              result={currentResult}
              onRetry={handleRetry}
              onHome={() => setPage(PAGE.HOME)}
            />
          </motion.div>
        )}

        {page === PAGE.HISTORY && (
          <motion.div key="history" {...pageVariants} transition={{ duration: 0.25 }}>
            <HistoryPage
              history={quizHistory}
              onBack={() => setPage(PAGE.HOME)}
              onClear={() => setQuizHistory([])}
              onReview={handleReviewFromHistory}
            />
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
