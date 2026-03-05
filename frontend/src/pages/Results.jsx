import React, { useState } from 'react';
import * as Icons from 'lucide-react';
import Header from '../components/Header';
import Footer from '../components/Footer';

const Icon = ({ name, ...props }) => {
  const LucideIcon = Icons?.[name] || Icons.HelpCircle;
  return <LucideIcon {...props} />;
};

const mockResults = {
  overallScore: 85,
  category: 'Excellent',
  totalQuestions: 5,
  answeredQuestions: 5,
  questionBreakdown: [
    {
      id: 1,
      question: 'Describe a challenging technical problem you solved recently.',
      category: 'Technical',
      userScore: 90,
      userAnswer: 'I recently worked on optimizing a database query that was taking 30+ seconds to execute. I analyzed the query execution plan, identified missing indexes, and restructured the query to reduce the execution time to under 2 seconds. This improvement saved the company significant server costs and improved user experience.',
      feedback: 'Excellent response! You clearly explained the problem, your approach, and the measurable impact. The specific metrics (30+ seconds to under 2 seconds) make your answer compelling.',
      bestAnswer: 'When answering technical problem questions, always follow the STAR method: Situation, Task, Action, Result. Include specific metrics and quantify your impact whenever possible.',
      bestAnswerExample: 'Situation: Our e-commerce platform was experiencing 30+ second load times during peak hours, causing 40% user abandonment. Task: As the lead developer, I needed to optimize database performance. Action: I analyzed query execution plans, implemented database indexing strategies, and refactored N+1 queries. Result: Load times reduced to under 2 seconds, user abandonment dropped to 15%, and we saved $50,000 annually in server costs.'
    },
    {
      id: 2,
      question: 'Tell me about a time when you had to work with a difficult team member.',
      category: 'Behavioral',
      userScore: 78,
      userAnswer: 'I worked with a team member who was consistently missing deadlines. I scheduled a one-on-one meeting to understand their challenges and discovered they were overwhelmed with personal issues. We worked together to redistribute workload and they improved significantly.',
      feedback: 'Good approach to handling conflict, but could be more detailed about the specific actions you took and the outcomes.',
      bestAnswer: 'Focus on your specific actions, show empathy, and highlight the positive resolution. Include what you learned from the experience.',
      bestAnswerExample: 'Situation: A senior developer on my team was consistently missing deadlines, affecting project delivery. Task: I needed to address this while maintaining team morale. Action: I scheduled a private meeting, approached with empathy, discovered they were dealing with health issues. I proposed redistributing tasks, offered to help with their workload, and suggested flexible hours. Result: They met all subsequent deadlines, productivity increased 30%, and we built a stronger working relationship.'
    },
    {
      id: 3,
      question: 'If you were given a project with an impossible deadline, how would you approach it?',
      category: 'Situational',
      userScore: 88,
      userAnswer: 'I would first analyze the project requirements and identify the minimum viable product. Then I would communicate with stakeholders about realistic timelines and propose a phased approach to deliver value incrementally.',
      feedback: 'Strong strategic thinking and communication focus. You demonstrated prioritization skills and stakeholder management.',
      bestAnswer: 'Always show your problem-solving approach, communication skills, and ability to manage expectations while still delivering value.',
      bestAnswerExample: 'Approach: 1) Analyze scope and identify MVP features that deliver 80% value in 20% time. 2) Communicate transparently with stakeholders about constraints. 3) Propose phased delivery with critical features first. 4) Assemble the most efficient team and eliminate non-essential processes. 5) Set daily check-ins to track progress and adjust quickly. This approach ensures we deliver maximum value while managing expectations realistically.'
    },
    {
      id: 4,
      question: 'Explain the difference between a stack and a queue.',
      category: 'Technical',
      userScore: 95,
      userAnswer: 'A stack follows LIFO (Last In, First Out) principle where the last element added is the first one removed. A queue follows FIFO (First In, First Out) where the first element added is the first one removed. Stacks are used for undo operations, while queues are used for task scheduling.',
      feedback: 'Perfect! Clear explanation with correct terminology and practical examples of usage.',
      bestAnswer: 'Include visual examples and real-world applications to make your explanation more concrete.',
      bestAnswerExample: 'Stack (LIFO): Like a stack of plates - you add and remove from the top. Used in: Undo operations, Browser history, Expression evaluation. Queue (FIFO): Like a line at a coffee shop - first person in line is served first. Used in: Print spoolers, Task scheduling, Message queues. Code example: Stack uses push()/pop(), Queue uses enqueue()/dequeue().'
    },
    {
      id: 5,
      question: 'How do you explain complex technical concepts to non-technical stakeholders?',
      category: 'Communication',
      userScore: 82,
      userAnswer: 'I use analogies and visual aids to explain technical concepts. I focus on business benefits rather than technical details and check for understanding throughout the explanation.',
      feedback: 'Good approach with analogies and focus on business value. Could include a specific example.',
      bestAnswer: 'Always provide a specific example and show how you tailor communication to different audiences.',
      bestAnswerExample: 'Method: 1) Assess audience technical level. 2) Use relevant analogies (e.g., "API is like a waiter taking orders between kitchen and customers"). 3) Focus on business impact and benefits. 4) Use visual aids when possible. 5) Check understanding with questions. Example: When explaining database migration to executives, I compared it to "moving houses while living in it" - emphasizing minimal disruption, careful planning, and improved "neighborhood" (performance) rather than technical migration steps.'
    }
  ],
  strengths: [
    'Excellent technical problem-solving skills with clear, structured responses',
    'Strong ability to quantify impact and provide specific metrics',
    'Good strategic thinking in situational questions',
    'Clear communication of technical concepts'
  ],
  improvements: [
    'Add more specific examples and details in behavioral responses',
    'Include more quantifiable results in all answers',
    'Practice the STAR method more consistently',
    'Develop more analogies for technical explanations'
  ],
  recommendations: [
    'Practice behavioral questions using the STAR method with specific metrics',
    'Prepare 5-7 detailed stories that showcase different skills',
    'Work on building a repertoire of technical analogies',
    'Practice explaining projects to non-technical audiences'
  ]
};

export default function Results() {
  const [activeTab, setActiveTab] = useState('overview');
  const [selectedQuestion, setSelectedQuestion] = useState(0);

  const getScoreColor = (score) => {
    if (score >= 90) return 'text-green-400';
    if (score >= 70) return 'text-yellow-400';
    return 'text-red-400';
  };

  const getCategoryColor = (score) => {
    if (score >= 90) return 'Excellent';
    if (score >= 80) return 'Good';
    if (score >= 70) return 'Average';
    return 'Needs Improvement';
  };

  const handleDownloadReport = () => {
    // TODO: connect API endpoint using src/config/api.js
    console.log('Downloading PDF report...');
  };

  const handleShareResults = () => {
    // TODO: connect API endpoint using src/config/api.js
    console.log('Sharing results...');
  };

  return (
    <div className="min-h-screen bg-[#050506] text-white">
      <Header />
      
      <div className="relative py-12 md:py-20">
        <div className="absolute inset-0 bg-gradient-to-br from-[#5E6AD2]/20 via-transparent to-[#7C3AED]/20 opacity-30"></div>
        <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-[#5E6AD2]/10 rounded-full blur-3xl animate-pulse"></div>
        <div className="absolute bottom-1/4 right-1/4 w-96 h-96 bg-[#7C3AED]/10 rounded-full blur-3xl animate-pulse delay-2000"></div>
        
        <div className="container mx-auto px-4 md:px-6 relative z-10">
          <div className="max-w-6xl mx-auto">
            {/* Header */}
            <div className="text-center mb-8">
              <h1 className="text-3xl md:text-4xl font-bold mb-2">Interview Results</h1>
              <p className="text-gray-400">Detailed feedback and performance analysis</p>
            </div>

            {/* Overall Score Card */}
            <div className="bg-white/5 backdrop-blur-lg rounded-xl p-6 md:p-8 border border-white/10 mb-8">
              <div className="grid grid-cols-1 md:grid-cols-3 gap-8 items-center">
                <div className="text-center">
                  <div className="relative w-32 h-32 mx-auto mb-4">
                    <svg className="w-32 h-32 transform -rotate-90" viewBox="0 0 36 36">
                      <path
                        className="text-white/10"
                        stroke="currentColor"
                        strokeWidth="3"
                        fill="none"
                        d="M18 2.0845 a 15.9155 15.9155 0 0 1 0 31.831 a 15.9155 15.9155 0 0 1 0 -31.831"
                      />
                      <path
                        className="text-[#5E6AD2]"
                        stroke="currentColor"
                        strokeWidth="3"
                        strokeDasharray={`${mockResults.overallScore}, 100`}
                        strokeLinecap="round"
                        fill="none"
                        d="M18 2.0845 a 15.9155 15.9155 0 0 1 0 31.831 a 15.9155 15.9155 0 0 1 0 -31.831"
                      />
                    </svg>
                    <div className="absolute inset-0 flex items-center justify-center">
                      <div className="text-center">
                        <div className={`text-2xl font-bold ${getScoreColor(mockResults.overallScore)}`}>
                          {mockResults.overallScore}%
                        </div>
                        <div className="text-xs text-gray-400">Overall</div>
                      </div>
                    </div>
                  </div>
                  <div className={`text-lg font-semibold ${getScoreColor(mockResults.overallScore)}`}>
                    {getCategoryColor(mockResults.overallScore)}
                  </div>
                </div>
                
                <div className="space-y-4">
                  <div className="flex justify-between items-center">
                    <span className="text-gray-400">Total Questions</span>
                    <span className="font-semibold">{mockResults.totalQuestions}</span>
                  </div>
                  <div className="flex justify-between items-center">
                    <span className="text-gray-400">Answered</span>
                    <span className="font-semibold">{mockResults.answeredQuestions}</span>
                  </div>
                  <div className="flex justify-between items-center">
                    <span className="text-gray-400">Average Score</span>
                    <span className="font-semibold">{mockResults.overallScore}%</span>
                  </div>
                  <div className="flex justify-between items-center">
                    <span className="text-gray-400">Best Category</span>
                    <span className="font-semibold">Technical</span>
                  </div>
                </div>
                
                <div className="space-y-3">
                  <button
                    onClick={handleDownloadReport}
                    className="w-full bg-gradient-to-r from-[#5E6AD2] to-[#7C3AED] text-white py-3 rounded-lg font-semibold hover:shadow-lg hover:shadow-[#5E6AD2]/25 transition-all duration-300 active:scale-95"
                  >
                    <Icon name="Download" className="w-4 h-4 inline mr-2" />
                    Download Report
                  </button>
                  <button
                    onClick={handleShareResults}
                    className="w-full border border-white/20 text-white py-3 rounded-lg font-semibold hover:bg-white/5 transition-all duration-300 active:scale-95"
                  >
                    <Icon name="Share2" className="w-4 h-4 inline mr-2" />
                    Share Results
                  </button>
                </div>
              </div>
            </div>

            {/* Navigation Tabs */}
            <div className="flex space-x-1 mb-8 bg-white/5 rounded-lg p-1">
              {[
                { id: 'overview', label: 'Overview', icon: 'BarChart3' },
                { id: 'questions', label: 'Questions', icon: 'MessageSquare' },
                { id: 'analysis', label: 'Analysis', icon: 'TrendingUp' },
                { id: 'recommendations', label: 'Recommendations', icon: 'Lightbulb' }
              ].map((tab) => (
                <button
                  key={tab.id}
                  onClick={() => setActiveTab(tab.id)}
                  className={`flex-1 flex items-center justify-center space-x-2 py-3 px-4 rounded-lg transition-all duration-300 ${
                    activeTab === tab.id
                      ? 'bg-gradient-to-r from-[#5E6AD2] to-[#7C3AED] text-white'
                      : 'text-gray-400 hover:text-white hover:bg-white/10'
                  }`}
                >
                  <Icon name={tab.icon} className="w-4 h-4" />
                  <span className="text-sm font-medium">{tab.label}</span>
                </button>
              ))}
            </div>

            {/* Tab Content */}
            {activeTab === 'overview' && (
              <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
                {/* Strengths */}
                <div className="bg-white/5 backdrop-blur-lg rounded-xl p-6 border border-white/10">
                  <h3 className="text-xl font-semibold mb-4 flex items-center">
                    <Icon name="ThumbsUp" className="w-5 h-5 text-green-400 mr-2" />
                    Strengths
                  </h3>
                  <ul className="space-y-3">
                    {mockResults.strengths.map((strength, index) => (
                      <li key={index} className="flex items-start">
                        <div className="w-2 h-2 bg-green-400 rounded-full mt-2 mr-3 flex-shrink-0"></div>
                        <span className="text-gray-300">{strength}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                {/* Areas for Improvement */}
                <div className="bg-white/5 backdrop-blur-lg rounded-xl p-6 border border-white/10">
                  <h3 className="text-xl font-semibold mb-4 flex items-center">
                    <Icon name="Target" className="w-5 h-5 text-yellow-400 mr-2" />
                    Areas for Improvement
                  </h3>
                  <ul className="space-y-3">
                    {mockResults.improvements.map((improvement, index) => (
                      <li key={index} className="flex items-start">
                        <div className="w-2 h-2 bg-yellow-400 rounded-full mt-2 mr-3 flex-shrink-0"></div>
                        <span className="text-gray-300">{improvement}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            )}

            {activeTab === 'questions' && (
              <div className="space-y-6">
                {mockResults.questionBreakdown.map((item, index) => (
                  <div key={item.id} className="bg-white/5 backdrop-blur-lg rounded-xl p-6 border border-white/10">
                    <div className="flex items-center justify-between mb-4">
                      <span className={`px-3 py-1 rounded-full text-sm font-medium ${
                        item.category === 'Technical' ? 'bg-blue-500/20 text-blue-400' :
                        item.category === 'Behavioral' ? 'bg-purple-500/20 text-purple-400' :
                        'bg-green-500/20 text-green-400'
                      }`}>
                        {item.category}
                      </span>
                      <div className={`text-2xl font-bold ${getScoreColor(item.userScore)}`}>
                        {item.userScore}%
                      </div>
                    </div>
                    
                    <h4 className="font-semibold mb-2">{item.question}</h4>
                    
                    <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mt-4">
                      <div>
                        <h5 className="font-medium text-green-400 mb-2">Your Answer</h5>
                        <p className="text-sm text-gray-300 bg-white/5 rounded-lg p-4">{item.userAnswer}</p>
                      </div>
                      <div>
                        <h5 className="font-medium text-blue-400 mb-2">Best Answer Example</h5>
                        <p className="text-sm text-gray-300 bg-white/5 rounded-lg p-4">{item.bestAnswerExample}</p>
                      </div>
                    </div>
                    
                    <div className="mt-4 p-4 bg-gradient-to-r from-[#5E6AD2]/20 to-[#7C3AED]/20 rounded-lg border border-[#5E6AD2]/30">
                      <h5 className="font-medium text-yellow-400 mb-2">AI Feedback</h5>
                      <p className="text-sm text-gray-300">{item.feedback}</p>
                    </div>
                  </div>
                ))}
              </div>
            )}

            {activeTab === 'analysis' && (
              <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
                <div className="bg-white/5 backdrop-blur-lg rounded-xl p-6 border border-white/10">
                  <h3 className="text-xl font-semibold mb-4">Performance by Category</h3>
                  <div className="space-y-4">
                    {['Technical', 'Behavioral', 'Situational', 'Communication'].map((category, index) => {
                      const categoryScores = mockResults.questionBreakdown
                        .filter(q => q.category === category)
                        .map(q => q.userScore);
                      const avgScore = categoryScores.length > 0 
                        ? Math.round(categoryScores.reduce((a, b) => a + b, 0) / categoryScores.length)
                        : 0;
                      
                      return (
                        <div key={category}>
                          <div className="flex justify-between items-center mb-2">
                            <span className="font-medium">{category}</span>
                            <span className={getScoreColor(avgScore)}>{avgScore}%</span>
                          </div>
                          <div className="w-full bg-white/10 rounded-full h-2 overflow-hidden">
                            <div 
                              className="h-full bg-gradient-to-r from-[#5E6AD2] to-[#00D9FF] rounded-full transition-all duration-500"
                              style={{ width: `${avgScore}%` }}
                            ></div>
                          </div>
                        </div>
                      );
                    })}
                  </div>
                </div>

                <div className="bg-white/5 backdrop-blur-lg rounded-xl p-6 border border-white/10">
                  <h3 className="text-xl font-semibold mb-4">Score Distribution</h3>
                  <div className="space-y-3">
                    {mockResults.questionBreakdown.map((item, index) => (
                      <div key={item.id} className="flex items-center justify-between">
                        <div className="flex-1">
                          <div className="flex items-center space-x-2">
                            <span className="text-sm text-gray-400">Q{index + 1}</span>
                            <span className="text-sm">{item.category}</span>
                          </div>
                        </div>
                        <div className="flex items-center space-x-2">
                          <div className="w-24 bg-white/10 rounded-full h-2 overflow-hidden">
                            <div 
                              className="h-full bg-gradient-to-r from-[#5E6AD2] to-[#7C3AED] rounded-full"
                              style={{ width: `${item.userScore}%` }}
                            ></div>
                          </div>
                          <span className={`text-sm font-medium ${getScoreColor(item.userScore)}`}>
                            {item.userScore}%
                          </span>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            )}

            {activeTab === 'recommendations' && (
              <div className="bg-white/5 backdrop-blur-lg rounded-xl p-6 border border-white/10">
                <h3 className="text-xl font-semibold mb-6 flex items-center">
                  <Icon name="Lightbulb" className="w-5 h-5 text-[#00D9FF] mr-2" />
                  Practice Recommendations
                </h3>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  {mockResults.recommendations.map((recommendation, index) => (
                    <div key={index} className="bg-white/5 rounded-lg p-4 border border-white/10">
                      <div className="flex items-start">
                        <div className="w-8 h-8 bg-gradient-to-r from-[#00D9FF] to-[#5E6AD2] rounded-lg flex items-center justify-center mr-3 flex-shrink-0">
                          <span className="text-sm font-bold">{index + 1}</span>
                        </div>
                        <p className="text-gray-300">{recommendation}</p>
                      </div>
                    </div>
                  ))}
                </div>
                
                <div className="mt-8 text-center">
                  <button className="bg-gradient-to-r from-[#5E6AD2] to-[#7C3AED] text-white px-8 py-3 rounded-lg font-semibold hover:shadow-lg hover:shadow-[#5E6AD2]/25 transition-all duration-300 active:scale-95">
                    Start Practicing Again
                  </button>
                </div>
              </div>
            )}
          </div>
        </div>
      </div>
      
      <Footer />
    </div>
  );
}