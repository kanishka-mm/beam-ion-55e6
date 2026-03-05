import React, { useState, useEffect } from 'react';
import * as Icons from 'lucide-react';
import Header from '../components/Header';
import Footer from '../components/Footer';

const Icon = ({ name, ...props }) => {
  const LucideIcon = Icons?.[name] || Icons.HelpCircle;
  return <LucideIcon {...props} />;
};

const mockInterviewHistory = [
  {
    id: 1,
    date: '2024-01-15',
    role: 'Software Engineer',
    score: 85,
    status: 'Completed',
    duration: '45 min',
    difficulty: 'Medium'
  },
  {
    id: 2,
    date: '2024-01-12',
    role: 'Product Manager',
    score: 78,
    status: 'Completed',
    duration: '38 min',
    difficulty: 'Hard'
  },
  {
    id: 3,
    date: '2024-01-10',
    role: 'Data Scientist',
    score: 92,
    status: 'Completed',
    duration: '52 min',
    difficulty: 'Medium'
  },
  {
    id: 4,
    date: '2024-01-08',
    role: 'UX Designer',
    score: 73,
    status: 'Completed',
    duration: '35 min',
    difficulty: 'Easy'
  },
  {
    id: 5,
    date: '2024-01-05',
    role: 'Marketing Manager',
    score: 88,
    status: 'Completed',
    duration: '41 min',
    difficulty: 'Medium'
  }
];

const mockProgressData = [
  { month: 'Oct', score: 65 },
  { month: 'Nov', score: 72 },
  { month: 'Dec', score: 78 },
  { month: 'Jan', score: 85 }
];

const mockSkillAnalytics = [
  { category: 'Technical', score: 82, color: 'from-blue-500 to-cyan-500' },
  { category: 'Behavioral', score: 78, color: 'from-purple-500 to-pink-500' },
  { category: 'Communication', score: 85, color: 'from-green-500 to-emerald-500' },
  { category: 'Problem Solving', score: 79, color: 'from-orange-500 to-red-500' }
];

const achievements = [
  { id: 1, name: 'First Interview', description: 'Completed your first mock interview', icon: 'Award', earned: true },
  { id: 2, name: 'Score Improvement', description: 'Improved score by 20+ points', icon: 'TrendingUp', earned: true },
  { id: 3, name: 'Consistency', description: 'Completed 5 interviews in a month', icon: 'Calendar', earned: true },
  { id: 4, name: 'Perfect Score', description: 'Achieved 95%+ on any interview', icon: 'Star', earned: false },
  { id: 5, name: 'Speed Demon', description: 'Completed interview in under 30 minutes', icon: 'Zap', earned: false },
  { id: 6, name: 'Role Master', description: 'Practiced 3+ different job roles', icon: 'Briefcase', earned: false }
];

export default function Dashboard() {
  const [selectedFilter, setSelectedFilter] = useState('All');
  const [interviewHistory, setInterviewHistory] = useState(mockInterviewHistory);

  const filteredHistory = interviewHistory.filter(interview => {
    if (selectedFilter === 'All') return true;
    return interview.difficulty === selectedFilter;
  });

  const getScoreColor = (score) => {
    if (score >= 90) return 'text-green-400';
    if (score >= 70) return 'text-yellow-400';
    return 'text-red-400';
  };

  const getStatusBadge = (status) => {
    const colors = {
      'Completed': 'bg-green-500/20 text-green-400',
      'In Progress': 'bg-yellow-500/20 text-yellow-400',
      'Scheduled': 'bg-blue-500/20 text-blue-400'
    };
    return colors[status] || 'bg-gray-500/20 text-gray-400';
  };

  return (
    <div className="min-h-screen bg-[#050506] text-white">
      <Header />
      
      <div className="container mx-auto px-4 md:px-6 py-8">
        {/* Welcome Section */}
        <div className="mb-8">
          <h1 className="text-3xl md:text-4xl font-bold mb-2">Welcome back, Alex!</h1>
          <p className="text-gray-400">Track your interview progress and improve your skills</p>
        </div>

        {/* Quick Stats */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-6 mb-8">
          <div className="bg-white/5 backdrop-blur-lg rounded-xl p-6 border border-white/10">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-gray-400 text-sm">Total Interviews</p>
                <p className="text-2xl font-bold">12</p>
              </div>
              <div className="w-12 h-12 bg-gradient-to-r from-blue-500 to-cyan-500 rounded-lg flex items-center justify-center">
                <Icon name="Briefcase" className="w-6 h-6 text-white" />
              </div>
            </div>
          </div>
          
          <div className="bg-white/5 backdrop-blur-lg rounded-xl p-6 border border-white/10">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-gray-400 text-sm">Average Score</p>
                <p className="text-2xl font-bold">82.4%</p>
              </div>
              <div className="w-12 h-12 bg-gradient-to-r from-green-500 to-emerald-500 rounded-lg flex items-center justify-center">
                <Icon name="TrendingUp" className="w-6 h-6 text-white" />
              </div>
            </div>
          </div>
          
          <div className="bg-white/5 backdrop-blur-lg rounded-xl p-6 border border-white/10">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-gray-400 text-sm">Practice Hours</p>
                <p className="text-2xl font-bold">8.5</p>
              </div>
              <div className="w-12 h-12 bg-gradient-to-r from-purple-500 to-pink-500 rounded-lg flex items-center justify-center">
                <Icon name="Clock" className="w-6 h-6 text-white" />
              </div>
            </div>
          </div>
          
          <div className="bg-white/5 backdrop-blur-lg rounded-xl p-6 border border-white/10">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-gray-400 text-sm">Best Score</p>
                <p className="text-2xl font-bold">92%</p>
              </div>
              <div className="w-12 h-12 bg-gradient-to-r from-yellow-500 to-orange-500 rounded-lg flex items-center justify-center">
                <Icon name="Award" className="w-6 h-6 text-white" />
              </div>
            </div>
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Left Column */}
          <div className="lg:col-span-2 space-y-8">
            {/* Progress Chart */}
            <div className="bg-white/5 backdrop-blur-lg rounded-xl p-6 border border-white/10">
              <div className="flex items-center justify-between mb-6">
                <h2 className="text-xl font-semibold">Score Progress</h2>
                <div className="flex items-center space-x-2">
                  <Icon name="TrendingUp" className="w-5 h-5 text-green-400" />
                  <span className="text-sm text-green-400">+20% improvement</span>
                </div>
              </div>
              <div className="h-64 flex items-end justify-between space-x-4">
                {mockProgressData.map((data, index) => (
                  <div key={index} className="flex-1 flex flex-col items-center">
                    <div 
                      className="w-full bg-gradient-to-t from-[#5E6AD2] to-[#00D9FF] rounded-t-lg transition-all duration-500 hover:from-[#7C3AED] hover:to-[#5E6AD2]"
                      style={{ height: `${data.score}%` }}
                    ></div>
                    <p className="text-sm text-gray-400 mt-2">{data.month}</p>
                    <p className="text-sm font-semibold">{data.score}%</p>
                  </div>
                ))}
              </div>
            </div>

            {/* Interview History */}
            <div className="bg-white/5 backdrop-blur-lg rounded-xl p-6 border border-white/10">
              <div className="flex items-center justify-between mb-6">
                <h2 className="text-xl font-semibold">Interview History</h2>
                <select 
                  value={selectedFilter}
                  onChange={(e) => setSelectedFilter(e.target.value)}
                  className="bg-white/10 border border-white/20 rounded-lg px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-[#5E6AD2]"
                >
                  <option value="All">All Levels</option>
                  <option value="Easy">Easy</option>
                  <option value="Medium">Medium</option>
                  <option value="Hard">Hard</option>
                </select>
              </div>
              
              <div className="space-y-4">
                {filteredHistory.map((interview) => (
                  <div key={interview.id} className="bg-white/5 rounded-lg p-4 border border-white/10 hover:border-[#5E6AD2]/50 transition-colors">
                    <div className="flex items-center justify-between">
                      <div className="flex-1">
                        <div className="flex items-center space-x-3 mb-2">
                          <h3 className="font-semibold">{interview.role}</h3>
                          <span className={`px-2 py-1 text-xs rounded-full ${getStatusBadge(interview.status)}`}>
                            {interview.status}
                          </span>
                          <span className="px-2 py-1 text-xs rounded-full bg-white/10 text-gray-400">
                            {interview.difficulty}
                          </span>
                        </div>
                        <div className="flex items-center space-x-4 text-sm text-gray-400">
                          <span className="flex items-center">
                            <Icon name="Calendar" className="w-4 h-4 mr-1" />
                            {interview.date}
                          </span>
                          <span className="flex items-center">
                            <Icon name="Clock" className="w-4 h-4 mr-1" />
                            {interview.duration}
                          </span>
                        </div>
                      </div>
                      <div className="text-right">
                        <p className={`text-2xl font-bold ${getScoreColor(interview.score)}`}>
                          {interview.score}%
                        </p>
                        <p className="text-sm text-gray-400">Score</p>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Right Column */}
          <div className="space-y-8">
            {/* Quick Start Card */}
            <div className="bg-gradient-to-br from-[#5E6AD2]/20 to-[#7C3AED]/20 backdrop-blur-lg rounded-xl p-6 border border-[#5E6AD2]/30">
              <div className="flex items-center justify-between mb-4">
                <h3 className="text-lg font-semibold">Quick Start</h3>
                <Icon name="Zap" className="w-6 h-6 text-[#00D9FF]" />
              </div>
              <p className="text-gray-400 mb-4">Start a new interview practice session</p>
              <button className="w-full bg-gradient-to-r from-[#5E6AD2] to-[#7C3AED] text-white py-3 rounded-lg font-semibold hover:shadow-lg hover:shadow-[#5E6AD2]/25 transition-all duration-300 active:scale-95">
                Start New Interview
              </button>
            </div>

            {/* Skill Analytics */}
            <div className="bg-white/5 backdrop-blur-lg rounded-xl p-6 border border-white/10">
              <h2 className="text-xl font-semibold mb-6">Skill Analytics</h2>
              <div className="space-y-4">
                {mockSkillAnalytics.map((skill, index) => (
                  <div key={index}>
                    <div className="flex items-center justify-between mb-2">
                      <span className="text-sm font-medium">{skill.category}</span>
                      <span className="text-sm text-gray-400">{skill.score}%</span>
                    </div>
                    <div className="w-full bg-white/10 rounded-full h-2 overflow-hidden">
                      <div 
                        className={`h-full bg-gradient-to-r ${skill.color} rounded-full transition-all duration-500`}
                        style={{ width: `${skill.score}%` }}
                      ></div>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Achievements */}
            <div className="bg-white/5 backdrop-blur-lg rounded-xl p-6 border border-white/10">
              <h2 className="text-xl font-semibold mb-6">Achievements</h2>
              <div className="grid grid-cols-2 gap-3">
                {achievements.map((achievement) => (
                  <div 
                    key={achievement.id}
                    className={`p-3 rounded-lg border ${
                      achievement.earned 
                        ? 'bg-gradient-to-br from-yellow-500/20 to-orange-500/20 border-yellow-500/30' 
                        : 'bg-white/5 border-white/10'
                    } transition-all duration-300`}
                  >
                    <div className="flex items-center mb-2">
                      <div className={`w-8 h-8 rounded-lg flex items-center justify-center ${
                        achievement.earned ? 'bg-gradient-to-r from-yellow-500 to-orange-500' : 'bg-white/10'
                      }`}>
                        <Icon name={achievement.icon} className="w-4 h-4 text-white" />
                      </div>
                    </div>
                    <h4 className="text-sm font-semibold mb-1">{achievement.name}</h4>
                    <p className="text-xs text-gray-400">{achievement.description}</p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
      
      <Footer />
    </div>
  );
}