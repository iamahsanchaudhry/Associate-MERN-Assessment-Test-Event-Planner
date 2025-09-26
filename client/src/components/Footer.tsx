import React from 'react';
import { Calendar } from 'lucide-react';

const Footer: React.FC = () => {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="bg-white border-t border-gray-200 mt-auto">
      <div className="max-w-4xl mx-auto px-6 py-8">
        <div className="flex flex-col md:flex-row justify-between items-center">
          <div className="flex items-center space-x-2 mb-4 md:mb-0">
            <Calendar className="w-6 h-6 text-blue-600" />
            <span className="font-semibold text-lg text-gray-900">Event Planner</span>
          </div>
          <div className="text-gray-600 text-sm">
            © {currentYear} Event Planner. Built with MERN Stack & TypeScript.
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;