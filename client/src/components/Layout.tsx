import Footer from "./Footer";

import React from 'react'
import Header from "./Header";
interface LayoutProps {
  children: React.ReactNode;
}

export const Layout: React.FC<LayoutProps> = ({ children }) => {
  return (
    <div className="min-h-screen bg-gray-50 flex flex-col">
      <Header />
      <div className="flex-1">
        {children}  
      </div>
      <Footer />
    </div>
  );
};