import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import * as Icons from 'lucide-react';
import Header from '../components/Header';
import Footer from '../components/Footer';

const Icon = ({ name, ...props }) => {
  const LucideIcon = Icons?.[name] || Icons.HelpCircle;
  return <LucideIcon {...props} />;
};

const jobRoles = [
  { 
    title: 'Software Engineer', 
    description: 'Practice coding, system design, and technical problem-solving',
    icon: 'Code',
    gradient: 'from-blue-500 to-cyan-500'
  },
  { 
    title: 'Product Manager', 
    description: 'Master product strategy, roadmap planning, and stakeholder management',
    icon: 'Briefcase',
    gradient: 'from-purple-500 to-pink-500'
  },
  { 
    title: 'Data Scientist', 
    description: 'Prepare for statistics, ML, and data analysis questions',
    icon: 'BarChart3',
    gradient: 'from-green-500 to-emerald-500'
  },
  { 
    title: 'Marketing Manager', 
    description: 'Practice campaign strategy, analytics, and brand management',
    icon: 'TrendingUp',
    gradient: 'from-orange-500 to-red-500'
  },
  { 
    title: 'Sales Representative', 
    description: 'Perfect your pitch, objection handling, and closing techniques',
    icon: 'DollarSign',
    gradient: 'from-yellow-500 to-orange-500'
  },
  { 
    title: 'UX Designer', 
    description: 'Master design thinking, user research, and portfolio presentation',
    icon: 'Palette',
    gradient: 'from-indigo-500 to-purple-500'
  }
];

const successStories = [
  {
    name: 'Sarah Chen',
    role: 'Software Engineer',
    company: 'Google',
    beforeScore: 65,
    afterScore: 92,
    testimonial: 'The AI feedback helped me identify my weak spots and improve dramatically. Landed my dream job!',
    image: 'https://images.unsplash.com/photo-1494790108755-2616b612b5bc?w=150&h=150&fit=crop&auto=format'
  },
  {
    name: 'Michael Rodriguez',
    role: 'Product Manager',
    company: 'Stripe',
    beforeScore: 58,
    afterScore: 88,
    testimonial: 'Practicing with realistic questions and getting instant feedback was a game-changer.',
    image: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=150&h=150&fit=crop&auto=format'
  },
  {
    name: 'Emily Johnson',
    role: 'Data Scientist',
    company: 'Netflix',
    beforeScore: 71,
    afterScore: 94,
    testimonial: 'The structured approach and detailed analytics helped me track my progress perfectly.',
    image: 'https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=150&h=150&fit=crop&auto=format'
  }
];

const steps = [
  {
    number: 1,
    title: 'Select Job Role',
    description: 'Choose from 50+ job roles and customize your interview experience',
    icon: 'MousePointer'
  },
  {
    number: 2,
    title: 'Answer AI Questions',
    description: 'Practice with realistic questions tailored to your role and experience level',
    icon: 'MessageSquare'
  },
  {
    number: 3,
    title: 'Get Instant Feedback',
    description: 'Receive detailed analysis of your answers with improvement suggestions',
    icon: 'TrendingUp'
  }
];

export default function Home() {
  const [currentStory, setCurrentStory] = useState(0);
  const [isAnimating, setIsAnimating] = useState(false);

  useEffect(() => {
    const interval = setInterval(() => {
      setIsAnimating(true);
      setTimeout(() => {
        setCurrentStory((prev) => (prev + 1) % successStories.length);
        setIsAnimating(false);
      }, 300);
    }, 5000);

    return () => clearInterval(interval);
  }, []);

  return (
    <div className="min-h-screen bg-[#050506] text-white overflow-hidden">
      <Header />
      
      {/* Hero Section */}
      <section className="relative py-20 md:py-32">
        <div className="absolute inset-0 bg-gradient-to-br from-[#5E6AD2]/20 via-transparent to-[#7C3AED]/20 opacity-30"></div>
        <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-[#5E6AD2]/10 rounded-full blur-3xl animate-pulse"></div>
        <div className="absolute bottom-1/4 right-1/4 w-96 h-96 bg-[#7C3AED]/10 rounded-full blur-3xl animate-pulse delay-2000"></div>
        
        <div className="container mx-auto px-4 md:px-6 relative z-10">
          <div className="max-w-5xl mx-auto text-center">
            <h1 className="text-5xl md:text-7xl lg:text-8xl font-bold mb-6 leading-tight">
              Master Your Next
              <span className="bg-gradient-to-r from-[#5E6AD2] to-[#00D9FF] bg-clip-text text-transparent block">
                Interview
              </span>
            </h1>
            <p className="text-xl md:text-2xl text-gray-300 mb-8 max-w-3xl mx-auto">
              Practice with AI-powered interviews. Get instant feedback, detailed analytics, and land your dream job.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Link 
                to="/interview/setup"
                className="bg-gradient-to-r from-[#5E6AD2] to-[#7C3AED] text-white px-8 py-4 rounded-xl text-lg font-semibold hover:shadow-2xl hover:shadow-[#5E6AD2]/25 transition-all duration-300 active:scale-95"
              >
                Start Practicing Now
              </Link>
              <button className="border border-white/20 text-white px-8 py-4 rounded-xl text-lg font-semibold hover:bg-white/5 transition-all duration-300 active:scale-95">
                Watch Demo
              </button>
            </div>
          </div>
          
          <div className="mt-16 relative">
            <div className="max-w-4xl mx-auto">
              <div className="bg-gradient-to-br from-white/10 to-white/5 rounded-2xl p-8 backdrop-blur-lg border border-white/10 shadow-2xl">
                <div className="grid md:grid-cols-2 gap-8 items-center">
                  <div>
                    <h3 className="text-2xl font-bold mb-4">AI Interview Assistant</h3>
                    <div className="space-y-4">
                      <div className="flex items-start space-x-3">
                        <div className="w-8 h-8 bg-gradient-to-r from-[#5E6AD2] to-[#7C3AED] rounded-lg flex items-center justify-center flex-shrink-0">
                          <Icon name="MessageSquare" className="w-4 h-4 text-white" />
                        </div>
                        <div className="bg-white/5 rounded-lg p-3 flex-1">
                          <p className="text-sm text-gray-300">"Tell me about a challenging project you worked on and how you overcame obstacles."</p>
                        </div>
                      </div>
                      <div className="flex items-start space-x-3">
                        <div className="w-8 h-8 bg-[#00D9FF] rounded-lg flex items-center justify-center flex-shrink-0">
                          <Icon name="User" className="w-4 h-4 text-black" />
                        </div>
                        <div className="bg-white/10 rounded-lg p-3 flex-1">
                          <p className="text-sm text-gray-300">"I led a team to build..."</p>
                          <div className="mt-2 h-2 bg-white/5 rounded-full overflow-hidden">
                            <div className="h-full bg-gradient-to-r from-[#00D9FF] to-[#5E6AD2] rounded-full w-3/4"></div>
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>
                  <div className="relative">
                    <img 
                      src="https://images.unsplash.com/photo-1551288049-bebda4e38f71?w=600&h=400&fit=crop&auto=format"
                      alt="AI Interview Assistant"
                      className="rounded-xl shadow-2xl"
                      onError={(e) => {
                        e.target.onerror = null;
                        e.target.src = 'https://placehold.co/600x400/1a1a2e/eaeaea?text=AI+Assistant';
                      }}
                    />
                    <div className="absolute -top-4 -right-4 w-24 h-24 bg-gradient-to-r from-[#5E6AD2] to-[#00D9FF] rounded-full blur-2xl opacity-50 animate-pulse"></div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* How It Works */}
      <section className="py-20 md:py-32">
        <div className="container mx-auto px-4 md:px-6">
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-6xl font-bold mb-4">How It Works</h2>
            <p className="text-xl text-gray-400">Get interview-ready in 3 simple steps</p>
          </div>
          
          <div className="grid md:grid-cols-3 gap-8 max-w-6xl mx-auto">
            {steps.map((step, index) => (
              <div key={index} className="text-center group">
                <div className="relative mb-8">
                  <div className="w-20 h-20 bg-gradient-to-r from-[#5E6AD2] to-[#7C3AED] rounded-2xl flex items-center justify-center mx-auto mb-4 group-hover:scale-110 transition-transform duration-300">
                    <Icon name={step.icon} className="w-10 h-10 text-white" />
                  </div>
                  <div className="absolute -top-4 left-1/2 transform -translate-x-1/2 w-8 h-8 bg-[#00D9FF] text-black rounded-full flex items-center justify-center font-bold text-sm">
                    {step.number}
                  </div>
                </div>
                <h3 className="text-xl font-semibold mb-2">{step.title}</h3>
                <p className="text-gray-400">{step.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Job Roles Grid */}
      <section className="py-20 md:py-32 bg-gradient-to-b from-[#050506] to-[#0a0a0c]">
        <div className="container mx-auto px-4 md:px-6">
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-6xl font-bold mb-4">Popular Job Roles</h2>
            <p className="text-xl text-gray-400">Practice for your specific role with tailored questions</p>
          </div>
          
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6 max-w-7xl mx-auto">
            {jobRoles.map((role, index) => (
              <div 
                key={index} 
                className="group bg-white/5 backdrop-blur-lg rounded-2xl p-6 border border-white/10 hover:border-[#5E6AD2]/50 transition-all duration-300 hover:shadow-2xl hover:shadow-[#5E6AD2]/10 hover:-translate-y-2"
              >
                <div className={`w-16 h-16 bg-gradient-to-r ${role.gradient} rounded-xl flex items-center justify-center mb-4 group-hover:scale-110 transition-transform duration-300`}>
                  <Icon name={role.icon} className="w-8 h-8 text-white" />
                </div>
                <h3 className="text-xl font-semibold mb-2">{role.title}</h3>
                <p className="text-gray-400 text-sm">{role.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Success Stories */}
      <section className="py-20 md:py-32">
        <div className="container mx-auto px-4 md:px-6">
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-6xl font-bold mb-4">Success Stories</h2>
            <p className="text-xl text-gray-400">See how our users improved their interview performance</p>
          </div>
          
          <div className="max-w-4xl mx-auto">
            <div className="bg-gradient-to-br from-white/10 to-white/5 rounded-2xl p-8 backdrop-blur-lg border border-white/10">
              <div className={`transition-opacity duration-300 ${isAnimating ? 'opacity-0' : 'opacity-100'}`}>
                <div className="flex items-center mb-6">
                  <img 
                    src={successStories[currentStory].image}
                    alt={successStories[currentStory].name}
                    className="w-16 h-16 rounded-full mr-4"
                    onError={(e) => {
                      e.target.onerror = null;
                      e.target.src = 'https://placehold.co/150x150/1a1a2e/eaeaea?text=User';
                    }}
                  />
                  <div>
                    <h3 className="text-xl font-semibold">{successStories[currentStory].name}</h3>
                    <p className="text-gray-400">{successStories[currentStory].role} at {successStories[currentStory].company}</p>
                  </div>
                </div>
                
                <blockquote className="text-lg mb-6 italic">
                  "{successStories[currentStory].testimonial}"
                </blockquote>
                
                <div className="flex items-center justify-between">
                  <div className="flex items-center space-x-4">
                    <div className="text-center">
                      <div className="text-2xl font-bold text-red-400">{successStories[currentStory].beforeScore}%</div>
                      <div className="text-sm text-gray-400">Before</div>
                    </div>
                    <div className="w-24 h-2 bg-white/10 rounded-full overflow-hidden">
                      <div className="h-full bg-gradient-to-r from-red-400 to-green-400 rounded-full" style={{width: '100%'}}></div>
                    </div>
                    <div className="text-center">
                      <div className="text-2xl font-bold text-green-400">{successStories[currentStory].afterScore}%</div>
                      <div className="text-sm text-gray-400">After</div>
                    </div>
                  </div>
                  <div className="text-3xl font-bold text-[#00D9FF]">
                    +{successStories[currentStory].afterScore - successStories[currentStory].beforeScore}%
                  </div>
                </div>
              </div>
              
              <div className="flex justify-center mt-8 space-x-2">
                {successStories.map((_, index) => (
                  <button
                    key={index}
                    onClick={() => setCurrentStory(index)}
                    className={`w-2 h-2 rounded-full transition-colors duration-300 ${
                      index === currentStory ? 'bg-[#5E6AD2]' : 'bg-white/20'
                    }`}
                  />
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 md:py-32 bg-gradient-to-b from-[#050506] to-[#0a0a0c]">
        <div className="container mx-auto px-4 md:px-6 text-center">
          <div className="max-w-3xl mx-auto">
            <h2 className="text-4xl md:text-6xl font-bold mb-6">
              Ready to Ace Your
              <span className="bg-gradient-to-r from-[#5E6AD2] to-[#00D9FF] bg-clip-text text-transparent block">
                Next Interview?
              </span>
            </h2>
            <p className="text-xl text-gray-400 mb-8">
              Join thousands of professionals who've landed their dream jobs with our AI interview preparation platform.
            </p>
            <Link 
              to="/interview/setup"
              className="inline-block bg-gradient-to-r from-[#5E6AD2] to-[#7C3AED] text-white px-12 py-4 rounded-xl text-xl font-semibold hover:shadow-2xl hover:shadow-[#5E6AD2]/25 transition-all duration-300 active:scale-95"
            >
              Start Your Interview Prep
            </Link>
          </div>
        </div>
      </section>

      <Footer />
    </div>
  );
}