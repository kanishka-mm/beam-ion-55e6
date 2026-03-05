import React from 'react';
import { Link } from 'react-router-dom';
import * as Icons from 'lucide-react';

const Icon = ({ name, ...props }) => {
  const LucideIcon = Icons?.[name] || Icons.HelpCircle;
  return <LucideIcon {...props} />;
};

export default function Header() {
  return (
    <header className="sticky top-0 z-50 bg-[#050506]/80 backdrop-blur-xl border-b border-white/10">
      <div className="container mx-auto px-4 md:px-6">
        <div className="flex items-center justify-between h-16">
          <Link to="/" className="flex items-center space-x-2">
            <div className="w-8 h-8 bg-gradient-to-br from-[#5E6AD2] to-[#7C3AED] rounded-lg flex items-center justify-center">
              <Icon name="Cpu" className="w-5 h-5 text-white" />
            </div>
            <span className="text-white font-semibold text-lg">MockInterview AI</span>
          </Link>
          
          <nav className="hidden md:flex items-center space-x-8">
            <Link to="/login" className="text-gray-300 hover:text-white transition-colors duration-300">Login</Link>
            <Link to="/dashboard" className="text-gray-300 hover:text-white transition-colors duration-300">Dashboard</Link>
            <Link 
              to="/interview/setup" 
              className="bg-gradient-to-r from-[#5E6AD2] to-[#7C3AED] text-white px-6 py-2 rounded-lg hover:shadow-lg hover:shadow-[#5E6AD2]/25 transition-all duration-300 active:scale-95"
            >
              Start Interview
            </Link>
          </nav>

          <button className="md:hidden text-gray-300">
            <Icon name="Menu" className="w-6 h-6" />
          </button>
        </div>
      </div>
    </header>
  );
}