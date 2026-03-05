import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import * as Icons from 'lucide-react';
import Header from '../components/Header';
import Footer from '../components/Footer';

const Icon = ({ name, ...props }) => {
  const LucideIcon = Icons?.[name] || Icons.HelpCircle;
  return <LucideIcon {...props} />;
};

const mockQuestions = [
  {
    id: 1,
    category: 'Technical',
    question: 'Describe a challenging technical problem you solved recently. What was your approach and what was the outcome?',
    type: 'behavioral'
  },
  {
    id: 2,
    category: 'Behavioral',
    question: 'Tell me about a time when you had to work with a difficult team member. How did you handle the situation?',
    type: 'behavioral'
  },
  {
    id: 3,
    category: 'Situational',
    question: 'If you were given a project with an impossible deadline, how would you approach it?',
    type: 'situational'
  },
  {
    id: 4,
    category: 'Technical',
    question: 'Explain the difference between a stack and a queue. When would you use each one?',
    type: 'technical'
  },
  {
    id: 5,
    category: 'Communication',
    question: 'How do you explain complex technical concepts to non-technical stakeholders?',
    type: 'behavioral'
  }
];

export default function InterviewSession() {
  const navigate = useNavigate();
  const [currentQuestionIndex, setCurrentQuestionIndex] = useState(0);
  const [answer, setAnswer] = useState('');
  const [timer, setTimer] = useState(0);
  const [isTimerRunning, setIsTimerRunning] = useState(true);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [showPauseModal, setShowPauseModal] = useState(false);
  const [showEndModal, setShowEndModal] = useState(false);
  const [wordCount, setWordCount] = useState(0);

  const currentQuestion = mockQuestions[currentQuestionIndex];

  useEffect(() => {
    let interval;
    if (isTimerRunning) {
      interval = setInterval(() => {
        setTimer(prev => prev + 1);
      }, 1000);
    }
    return () => clearInterval(interval);
  }, [isTimerRunning]);

  useEffect(() => {
    setWordCount(answer.trim().split(/\s+/).filter(word => word.length > 0).length);
  }, [answer]);

  const formatTime = (seconds) => {
    const mins = Math.floor(seconds / 60);
    const secs = seconds % 60;
    return `${mins.toString().padStart(2, '0')}:${secs.toString().padStart(2, '0')}`;
  };

  const handleSubmitAnswer = async () => {
    if (wordCount < 50) {
      alert('Please write at least 50 words before submitting.');
      return;
    }

    setIsSubmitting(true);
    setIsTimerRunning(false);

    // TODO: connect API endpoint using src/config/api.js
    // Simulate API call
    setTimeout(() => {
      setIsSubmitting(false);
      
      if (currentQuestionIndex < mockQuestions.length - 1) {
        // Move to next question
        setCurrentQuestionIndex(prev => prev + 1);
        setAnswer('');
        setTimer(0);
        setIsTimerRunning(true);
      } else {
        // Interview completed
        navigate('/interview/results');
      }
    }, 2000);
  };

  const handlePauseInterview = () => {
    setIsTimerRunning(false);
    setShowPauseModal(true);
  };

  const handleResumeInterview = () => {
    setShowPauseModal(false);
    setIsTimerRunning(true);
  };

  const handleEndInterview = () => {
    setShowEndModal(true);
  };

  const confirmEndInterview = () => {
    navigate('/dashboard');
  };

  const getCategoryColor = (category) => {
    const colors = {
      'Technical': 'bg-blue-500/20 text-blue-400',
      'Behavioral': 'bg-purple-500/20 text-purple-400',
      'Situational': 'bg-green-500/20 text-green-400',
      'Communication': 'bg-orange-500/20 text-orange-400'
    };
    return colors[category] || 'bg-gray-500/20 text-gray-400';
  };

  return (
    <div className="min-h-screen bg-[#050506] text-white">
      <Header />
      
      <div className="relative py-8 md:py-12">
        <div className="absolute inset-0 bg-gradient-to-br from-[#5E6AD2]/20 via-transparent to-[#7C3AED]/20 opacity-30"></div>
        <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-[#5E6AD2]/10 rounded-full blur-3xl animate-pulse"></div>
        <div className="absolute bottom-1/4 right-1/4 w-96 h-96 bg-[#7C3AED]/10 rounded-full blur-3xl animate-pulse delay-2000"></div>
        
        <div className="container mx-auto px-4 md:px-6 relative z-10">
          <div className="max-w-4xl mx-auto">
            {/* Progress Indicator */}
            <div className="mb-8">
              <div className="flex items-center justify-between mb-4">
                <h1 className="text-2xl md:text-3xl font-bold">Interview Session</h1>
                <div className="flex items-center space-x-4">
                  <div className="flex items-center space-x-2">
                    <Icon name="Clock" className="w-5 h-5 text-[#00D9FF]" />
                    <span className="text-lg font-mono">{formatTime(timer)}</span>
                  </div>
                  <div className="text-sm text-gray-400">
                    {currentQuestionIndex + 1} of {mockQuestions.length}
                  </div>
                </div>
              </div>
              
              <div className="flex space-x-2">
                {mockQuestions.map((_, index) => (
                  <div
                    key={index}
                    className={`flex-1 h-2 rounded-full transition-all duration-300 ${
                      index < currentQuestionIndex
                        ? 'bg-gradient-to-r from-[#5E6AD2] to-[#00D9FF]'
                        : index === currentQuestionIndex
                        ? 'bg-gradient-to-r from-[#5E6AD2] to-[#7C3AED]'
                        : 'bg-white/10'
                    }`}
                  ></div>
                ))}
              </div>
            </div>

            {/* Question Display Card */}
            <div className="bg-white/5 backdrop-blur-lg rounded-xl p-6 md:p-8 border border-white/10 mb-8">
              <div className="flex items-center justify-between mb-6">
                <span className={`px-3 py-1 rounded-full text-sm font-medium ${getCategoryColor(currentQuestion.category)}`}>
                  {currentQuestion.category}
                </span>
                <div className="flex items-center space-x-2 text-sm text-gray-400">
                  <Icon name="MessageSquare" className="w-4 h-4" />
                  <span>Question {currentQuestionIndex + 1}</span>
                </div>
              </div>
              
              <h2 className="text-xl md:text-2xl font-semibold mb-6 leading-relaxed">
                {currentQuestion.question}
              </h2>
              
              <div className="bg-white/5 rounded-lg p-4 border border-white/10">
                <label className="block text-sm font-medium mb-3">Your Answer</label>
                <textarea
                  value={answer}
                  onChange={(e) => setAnswer(e.target.value)}
                  placeholder="Type your answer here... (minimum 50 words)"
                  className="w-full h-48 bg-transparent border-none outline-none resize-none text-white placeholder-gray-400"
                />
                <div className="flex items-center justify-between mt-4 pt-4 border-t border-white/10">
                  <div className="text-sm text-gray-400">
                    Word count: <span className={wordCount >= 50 ? 'text-green-400' : 'text-yellow-400'}>
                      {wordCount}
                    </span> / 50 minimum
                  </div>
                  <div className="flex items-center space-x-2">
                    <button className="p-2 text-gray-400 hover:text-white transition-colors">
                      <Icon name="Bold" className="w-4 h-4" />
                    </button>
                    <button className="p-2 text-gray-400 hover:text-white transition-colors">
                      <Icon name="Italic" className="w-4 h-4" />
                    </button>
                    <button className="p-2 text-gray-400 hover:text-white transition-colors">
                      <Icon name="List" className="w-4 h-4" />
                    </button>
                  </div>
                </div>
              </div>
            </div>

            {/* Action Buttons */}
            <div className="flex flex-col sm:flex-row items-center justify-between gap-4">
              <div className="flex items-center space-x-4">
                <button
                  onClick={handlePauseInterview}
                  className="flex items-center space-x-2 px-4 py-2 border border-white/20 rounded-lg hover:bg-white/5 transition-colors"
                >
                  <Icon name="Pause" className="w-4 h-4" />
                  <span>Pause</span>
                </button>
                <button
                  onClick={handleEndInterview}
                  className="flex items-center space-x-2 px-4 py-2 border border-red-500/20 text-red-400 rounded-lg hover:bg-red-500/10 transition-colors"
                >
                  <Icon name="Square" className="w-4 h-4" />
                  <span>End Interview</span>
                </button>
              </div>
              
              <button
                onClick={handleSubmitAnswer}
                disabled={isSubmitting || wordCount < 50}
                className="bg-gradient-to-r from-[#5E6AD2] to-[#7C3AED] text-white px-8 py-3 rounded-lg font-semibold hover:shadow-lg hover:shadow-[#5E6AD2]/25 transition-all duration-300 active:scale-95 disabled:opacity-50 disabled:cursor-not-allowed"
              >
                {isSubmitting ? (
                  <div className="flex items-center">
                    <Icon name="Loader2" className="w-5 h-5 animate-spin mr-2" />
                    Submitting...
                  </div>
                ) : (
                  currentQuestionIndex < mockQuestions.length - 1 ? 'Submit & Next' : 'Complete Interview'
                )}
              </button>
            </div>
          </div>
        </div>
      </div>
      
      <Footer />

      {/* Pause Modal */}
      {showPauseModal && (
        <div className="fixed inset-0 bg-black/80 backdrop-blur-sm flex items-center justify-center z-50">
          <div className="bg-white/10 backdrop-blur-lg rounded-xl p-8 border border-white/20 max-w-md mx-4">
            <div className="text-center">
              <div className="w-16 h-16 bg-gradient-to-r from-yellow-500 to-orange-500 rounded-full flex items-center justify-center mx-auto mb-4">
                <Icon name="Pause" className="w-8 h-8 text-white" />
              </div>
              <h3 className="text-xl font-semibold mb-2">Interview Paused</h3>
              <p className="text-gray-400 mb-6">
                Your progress has been saved. You can resume whenever you're ready.
              </p>
              <div className="flex space-x-4">
                <button
                  onClick={() => navigate('/dashboard')}
                  className="flex-1 px-4 py-2 border border-white/20 rounded-lg hover:bg-white/5 transition-colors"
                >
                  Exit to Dashboard
                </button>
                <button
                  onClick={handleResumeInterview}
                  className="flex-1 bg-gradient-to-r from-[#5E6AD2] to-[#7C3AED] text-white py-2 rounded-lg font-semibold hover:shadow-lg hover:shadow-[#5E6AD2]/25 transition-all duration-300"
                >
                  Resume
                </button>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* End Interview Modal */}
      {showEndModal && (
        <div className="fixed inset-0 bg-black/80 backdrop-blur-sm flex items-center justify-center z-50">
          <div className="bg-white/10 backdrop-blur-lg rounded-xl p-8 border border-white/20 max-w-md mx-4">
            <div className="text-center">
              <div className="w-16 h-16 bg-gradient-to-r from-red-500 to-pink-500 rounded-full flex items-center justify-center mx-auto mb-4">
                <Icon name="AlertTriangle" className="w-8 h-8 text-white" />
              </div>
              <h3 className="text-xl font-semibold mb-2">End Interview?</h3>
              <p className="text-gray-400 mb-6">
                Are you sure you want to end this interview? Your progress will be saved but you won't be able to continue this session.
              </p>
              <div className="flex space-x-4">
                <button
                  onClick={() => setShowEndModal(false)}
                  className="flex-1 px-4 py-2 border border-white/20 rounded-lg hover:bg-white/5 transition-colors"
                >
                  Cancel
                </button>
                <button
                  onClick={confirmEndInterview}
                  className="flex-1 bg-gradient-to-r from-red-500 to-pink-500 text-white py-2 rounded-lg font-semibold hover:shadow-lg hover:shadow-red-500/25 transition-all duration-300"
                >
                  End Interview
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}