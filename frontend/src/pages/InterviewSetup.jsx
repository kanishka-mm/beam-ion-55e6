import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import * as Icons from 'lucide-react';
import Header from '../components/Header';
import Footer from '../components/Footer';

const Icon = ({ name, ...props }) => {
  const LucideIcon = Icons?.[name] || Icons.HelpCircle;
  return <LucideIcon {...props} />;
};

const jobRoles = [
  { id: 'software-engineer', name: 'Software Engineer', icon: 'Code', description: 'Full-stack, frontend, backend, and DevOps roles' },
  { id: 'product-manager', name: 'Product Manager', icon: 'Briefcase', description: 'Product strategy, roadmap, and stakeholder management' },
  { id: 'data-scientist', name: 'Data Scientist', icon: 'BarChart3', description: 'Machine learning, statistics, and data analysis' },
  { id: 'ux-designer', name: 'UX Designer', icon: 'Palette', description: 'User experience, design thinking, and research' },
  { id: 'marketing-manager', name: 'Marketing Manager', icon: 'TrendingUp', description: 'Digital marketing, strategy, and analytics' },
  { id: 'sales-representative', name: 'Sales Representative', icon: 'DollarSign', description: 'B2B sales, negotiation, and relationship building' }
];

const experienceLevels = [
  { id: 'entry', name: 'Entry Level', description: '0-2 years experience', icon: 'User' },
  { id: 'mid', name: 'Mid Level', description: '3-5 years experience', icon: 'Users' },
  { id: 'senior', name: 'Senior Level', description: '5+ years experience', icon: 'Crown' }
];

export default function InterviewSetup() {
  const navigate = useNavigate();
  const [selectedRole, setSelectedRole] = useState('');
  const [selectedExperience, setSelectedExperience] = useState('');
  const [difficulty, setDifficulty] = useState('medium');
  const [questionCount, setQuestionCount] = useState(10);
  const [uploadedFile, setUploadedFile] = useState(null);
  const [progress, setProgress] = useState(0);
  const [isLoading, setIsLoading] = useState(false);

  useEffect(() => {
    const completedSteps = [selectedRole, selectedExperience, difficulty].filter(Boolean).length;
    setProgress((completedSteps / 3) * 100);
  }, [selectedRole, selectedExperience, difficulty]);

  const handleFileUpload = (e) => {
    const file = e.target.files[0];
    if (file && file.type === 'application/pdf') {
      setUploadedFile(file);
    } else {
      alert('Please upload a PDF file');
    }
  };

  const handleDragOver = (e) => {
    e.preventDefault();
  };

  const handleDrop = (e) => {
    e.preventDefault();
    const file = e.dataTransfer.files[0];
    if (file && file.type === 'application/pdf') {
      setUploadedFile(file);
    } else {
      alert('Please upload a PDF file');
    }
  };

  const handleStartInterview = async () => {
    if (!selectedRole || !selectedExperience) {
      alert('Please select a job role and experience level');
      return;
    }

    setIsLoading(true);
    
    // TODO: connect API endpoint using src/config/api.js
    // Simulate API call to create interview session
    setTimeout(() => {
      setIsLoading(false);
      navigate('/interview/session');
    }, 2000);
  };

  return (
    <div className="min-h-screen bg-[#050506] text-white">
      <Header />
      
      <div className="relative py-12 md:py-20">
        <div className="absolute inset-0 bg-gradient-to-br from-[#5E6AD2]/20 via-transparent to-[#7C3AED]/20 opacity-30"></div>
        <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-[#5E6AD2]/10 rounded-full blur-3xl animate-pulse"></div>
        <div className="absolute bottom-1/4 right-1/4 w-96 h-96 bg-[#7C3AED]/10 rounded-full blur-3xl animate-pulse delay-2000"></div>
        
        <div className="container mx-auto px-4 md:px-6 relative z-10">
          <div className="max-w-4xl mx-auto">
            {/* Progress Indicator */}
            <div className="mb-8">
              <div className="flex items-center justify-between mb-2">
                <h1 className="text-2xl md:text-3xl font-bold">Setup Your Interview</h1>
                <span className="text-sm text-gray-400">{Math.round(progress)}% Complete</span>
              </div>
              <div className="w-full bg-white/10 rounded-full h-2 overflow-hidden">
                <div 
                  className="h-full bg-gradient-to-r from-[#5E6AD2] to-[#00D9FF] rounded-full transition-all duration-500"
                  style={{ width: `${progress}%` }}
                ></div>
              </div>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
              {/* Left Column */}
              <div className="space-y-8">
                {/* Job Role Selection */}
                <div className="bg-white/5 backdrop-blur-lg rounded-xl p-6 border border-white/10">
                  <h2 className="text-xl font-semibold mb-4">Select Job Role</h2>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                    {jobRoles.map((role) => (
                      <button
                        key={role.id}
                        onClick={() => setSelectedRole(role.id)}
                        className={`p-4 rounded-lg border transition-all duration-300 ${
                          selectedRole === role.id
                            ? 'border-[#5E6AD2] bg-[#5E6AD2]/20 shadow-lg shadow-[#5E6AD2]/20'
                            : 'border-white/20 hover:border-white/40 hover:bg-white/5'
                        }`}
                      >
                        <div className="flex items-center mb-2">
                          <div className="w-8 h-8 bg-gradient-to-r from-[#5E6AD2] to-[#7C3AED] rounded-lg flex items-center justify-center mr-3">
                            <Icon name={role.icon} className="w-4 h-4 text-white" />
                          </div>
                          <span className="font-medium text-sm">{role.name}</span>
                        </div>
                        <p className="text-xs text-gray-400 text-left">{role.description}</p>
                      </button>
                    ))}
                  </div>
                </div>

                {/* Experience Level */}
                <div className="bg-white/5 backdrop-blur-lg rounded-xl p-6 border border-white/10">
                  <h2 className="text-xl font-semibold mb-4">Experience Level</h2>
                  <div className="space-y-3">
                    {experienceLevels.map((level) => (
                      <button
                        key={level.id}
                        onClick={() => setSelectedExperience(level.id)}
                        className={`w-full p-4 rounded-lg border transition-all duration-300 flex items-center ${
                          selectedExperience === level.id
                            ? 'border-[#5E6AD2] bg-[#5E6AD2]/20 shadow-lg shadow-[#5E6AD2]/20'
                            : 'border-white/20 hover:border-white/40 hover:bg-white/5'
                        }`}
                      >
                        <div className="w-10 h-10 bg-gradient-to-r from-[#7C3AED] to-[#00D9FF] rounded-lg flex items-center justify-center mr-4">
                          <Icon name={level.icon} className="w-5 h-5 text-white" />
                        </div>
                        <div className="text-left">
                          <h3 className="font-medium">{level.name}</h3>
                          <p className="text-sm text-gray-400">{level.description}</p>
                        </div>
                      </button>
                    ))}
                  </div>
                </div>
              </div>

              {/* Right Column */}
              <div className="space-y-8">
                {/* Resume Upload */}
                <div className="bg-white/5 backdrop-blur-lg rounded-xl p-6 border border-white/10">
                  <h2 className="text-xl font-semibold mb-4">Upload Resume (Optional)</h2>
                  <div 
                    className="border-2 border-dashed border-white/20 rounded-lg p-8 text-center hover:border-[#5E6AD2]/50 transition-colors cursor-pointer"
                    onDragOver={handleDragOver}
                    onDrop={handleDrop}
                  >
                    {uploadedFile ? (
                      <div className="flex items-center justify-center">
                        <Icon name="FileText" className="w-8 h-8 text-[#00D9FF] mr-3" />
                        <div className="text-left">
                          <p className="font-medium">{uploadedFile.name}</p>
                          <p className="text-sm text-gray-400">{(uploadedFile.size / 1024).toFixed(1)} KB</p>
                        </div>
                        <button
                          onClick={() => setUploadedFile(null)}
                          className="ml-4 text-gray-400 hover:text-red-400 transition-colors"
                        >
                          <Icon name="X" className="w-5 h-5" />
                        </button>
                      </div>
                    ) : (
                      <div>
                        <div className="w-12 h-12 bg-gradient-to-r from-[#5E6AD2] to-[#00D9FF] rounded-lg flex items-center justify-center mx-auto mb-4">
                          <Icon name="Upload" className="w-6 h-6 text-white" />
                        </div>
                        <p className="text-gray-400 mb-2">Drag and drop your resume here, or</p>
                        <label className="text-[#5E6AD2] hover:text-[#7C3AED] cursor-pointer transition-colors">
                          browse to upload
                          <input
                            type="file"
                            accept=".pdf"
                            onChange={handleFileUpload}
                            className="hidden"
                          />
                        </label>
                        <p className="text-xs text-gray-500 mt-2">PDF files only, max 5MB</p>
                      </div>
                    )}
                  </div>
                </div>

                {/* Interview Preferences */}
                <div className="bg-white/5 backdrop-blur-lg rounded-xl p-6 border border-white/10">
                  <h2 className="text-xl font-semibold mb-4">Interview Preferences</h2>
                  
                  <div className="mb-6">
                    <label className="block text-sm font-medium mb-3">Question Difficulty</label>
                    <div className="grid grid-cols-3 gap-3">
                      {['easy', 'medium', 'hard'].map((level) => (
                        <button
                          key={level}
                          onClick={() => setDifficulty(level)}
                          className={`py-2 px-4 rounded-lg border capitalize transition-all duration-300 ${
                            difficulty === level
                              ? 'border-[#5E6AD2] bg-[#5E6AD2]/20'
                              : 'border-white/20 hover:border-white/40 hover:bg-white/5'
                          }`}
                        >
                          {level}
                        </button>
                      ))}
                    </div>
                  </div>

                  <div>
                    <label className="block text-sm font-medium mb-3">Number of Questions</label>
                    <div className="flex items-center space-x-4">
                      {[5, 10, 15].map((count) => (
                        <button
                          key={count}
                          onClick={() => setQuestionCount(count)}
                          className={`py-2 px-4 rounded-lg border transition-all duration-300 ${
                            questionCount === count
                              ? 'border-[#5E6AD2] bg-[#5E6AD2]/20'
                              : 'border-white/20 hover:border-white/40 hover:bg-white/5'
                          }`}
                        >
                          {count}
                        </button>
                      ))}
                    </div>
                  </div>
                </div>
              </div>
            </div>

            {/* Start Interview Button */}
            <div className="mt-8 text-center">
              <button
                onClick={handleStartInterview}
                disabled={isLoading || !selectedRole || !selectedExperience}
                className="bg-gradient-to-r from-[#5E6AD2] to-[#7C3AED] text-white px-12 py-4 rounded-xl text-xl font-semibold hover:shadow-2xl hover:shadow-[#5E6AD2]/25 transition-all duration-300 active:scale-95 disabled:opacity-50 disabled:cursor-not-allowed"
              >
                {isLoading ? (
                  <div className="flex items-center justify-center">
                    <Icon name="Loader2" className="w-6 h-6 animate-spin mr-2" />
                    Starting Interview...
                  </div>
                ) : (
                  'Start Interview'
                )}
              </button>
            </div>
          </div>
        </div>
      </div>
      
      <Footer />
    </div>
  );
}