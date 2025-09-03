'use client';

import { useState, useEffect } from 'react';
import Link from 'next/link';

const HeroSection = () => {
  const [currentTextIndex, setCurrentTextIndex] = useState(0);
  const [isTyping, setIsTyping] = useState(true);

  const securityTexts = [
    "Secure your Web3 assets",
    "Protect your digital identity", 
    "Verify Token Audit status",
    "Detect Rugpull scams",
    "Be safe"
  ];

  useEffect(() => {
    const typingInterval = setInterval(() => {
      setIsTyping(false);
      setTimeout(() => {
        setCurrentTextIndex((prev) => (prev + 1) % securityTexts.length);
        setIsTyping(true);
      }, 1000);
    }, 3000);

    return () => clearInterval(typingInterval);
  }, [securityTexts.length]);

  return (
    <div className="relative min-h-screen bg-gradient-to-br from-[#000000] via-[#0a0a0a] to-[#000000] overflow-hidden">
      {/* Animated Background Elements */}
      <div className="absolute inset-0">
        <div className="absolute top-20 left-10 w-2 h-2 bg-[#fdee30] rounded-full animate-pulse"></div>
        <div className="absolute top-40 right-20 w-1 h-1 bg-[#fefefe] rounded-full animate-bounce"></div>
        <div className="absolute bottom-40 left-1/4 w-3 h-3 bg-[#fdee30] rounded-full animate-ping"></div>
        <div className="absolute top-1/2 right-1/3 w-1 h-1 bg-[#fefefe] rounded-full animate-pulse"></div>
        <div className="absolute bottom-20 right-10 w-2 h-2 bg-[#fdee30] rounded-full animate-bounce"></div>
      </div>

      {/* Grid Pattern */}
      <div className="absolute inset-0 opacity-10">
        <div className="absolute inset-0" style={{
          backgroundImage: `radial-gradient(circle at 1px 1px, #fefefe 1px, transparent 0)`,
          backgroundSize: '50px 50px'
        }}></div>
      </div>

      {/* Main Content */}
      <div className="relative z-10 flex flex-col items-center justify-center min-h-screen px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-6xl mx-auto">
          {/* Security Badge */}
          <div className="inline-flex items-center space-x-2 bg-[#fdee30]/10 border border-[#fdee30]/30 rounded-full px-6 py-3 mb-8">
            <div className="w-3 h-3 bg-[#fdee30] rounded-full animate-pulse"></div>
            <span className="text-[#fdee30] font-montserrat font-semibold text-sm tracking-wide">
              SECURITY FIRST • WEB3 PROTECTION
            </span>
          </div>

          {/* Main Heading */}
          <h1 className="text-4xl sm:text-5xl lg:text-7xl font-bold text-[#fefefe] mb-6 font-montserrat leading-tight">
            Your Web3
            <span className="block text-[#fdee30] relative">
              Security Guardian
              <div className="absolute -bottom-2 left-0 w-full h-1 bg-gradient-to-r from-transparent via-[#fdee30] to-transparent"></div>
            </span>
          </h1>

          {/* Animated Subtitle */}
          <div className="h-16 flex items-center justify-center mb-8">
            <p className="text-xl sm:text-2xl text-[#fefefe]/80 font-montserrat font-medium">
              {isTyping ? (
                <span className="inline-block">
                  {securityTexts[currentTextIndex]}
                  <span className="animate-pulse">|</span>
                </span>
              ) : (
                <span className="inline-block opacity-70">
                  {securityTexts[currentTextIndex]}
                </span>
              )}
            </p>
          </div>

          {/* Description */}
          <p className="text-lg sm:text-xl text-[#fefefe]/70 font-montserrat max-w-3xl mx-auto mb-12 leading-relaxed">
            Advanced AI-powered security agent that helps you protect your digital assets, Detect fraudulent tokens, answer questions on web3 security and more.
          </p>

          {/* AI Agent Chat Button */}
          <div className="flex flex-col sm:flex-row gap-4 justify-center items-center mb-16">
            <Link 
              href="/chat"
              className="relative flex items-center px-8 py-4 bg-[#18181b] border-2 border-[#fdee30] text-[#fdee30] font-montserrat font-bold text-lg rounded-full shadow-lg hover:bg-[#23232a] hover:border-[#ffe600] transition-all duration-300 focus:outline-none focus:ring-2 focus:ring-[#fdee30]/60"
            >
              <span className="mr-3 text-2xl animate-bounce">🤖</span>
              <span className="relative z-10">Chat with AI Security Agent</span>
              <span className="ml-3 w-2 h-2 bg-[#fdee30] rounded-full animate-pulse"></span>
            </Link>
          </div>

      

          
        </div>
      </div>

      {/* Floating Security Icons */}
      <div className="absolute inset-0 pointer-events-none">
        <div className="absolute top-1/4 left-1/6 text-[#fdee30]/20 text-6xl animate-float">🔒</div>
        <div className="absolute top-1/3 right-1/4 text-[#fefefe]/10 text-4xl animate-float-delayed">⚡</div>
        <div className="absolute bottom-1/4 left-1/3 text-[#fdee30]/15 text-5xl animate-float">🛡️</div>
        <div className="absolute bottom-1/3 right-1/6 text-[#fefefe]/10 text-3xl animate-float-delayed">🔐</div>
      </div>
    </div>
  );
};

export default HeroSection; 