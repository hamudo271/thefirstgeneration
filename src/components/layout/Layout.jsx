import React from 'react';
import Header from './Header';
import Footer from './Footer';
import ApertureIntro from '../common/ApertureIntro.jsx';

const Layout = ({ children }) => {
  return (
    <div className="min-h-screen bg-bg-primary text-text-primary flex flex-col font-sans transition-colors duration-300">
      <ApertureIntro />
      <Header />
      <main className="flex-grow">
        {children}
      </main>
      <Footer />
    </div>
  );
};

export default Layout;
