'use client';

//import { useState } from 'react';

const HowItWorks = () => {
 // const [activeStep, setActiveStep] = useState(0);

  const steps = [
    {
      number: "01",
      title: "User Enters Prompt",
      description: "Ask questions like 'Is this token a rugpull?' or 'Check this smart contract for vulnerabilities'",
      icon: "💬",
      illustration: (
        <div className="relative w-full h-48 bg-gradient-to-br from-[#000000] to-[#0a0a0a] rounded-2xl border border-[#fefefe]/20 p-6">
          {/* Chat Interface */}
          <div className="flex items-center space-x-3 mb-4">
            <div className="w-8 h-8 bg-[#fdee30] rounded-full flex items-center justify-center">
              <span className="text-[#000000] font-bold text-sm">U</span>
            </div>
            <div className="text-[#fefefe] font-montserrat font-medium">User</div>
          </div>
          
          {/* Message Bubble */}
          <div className="bg-[#fdee30]/10 border border-[#fdee30]/30 rounded-2xl p-4 mb-4">
            <p className="text-[#fefefe] font-montserrat text-sm">
              &quot;Is this token a rugpull?&quot;
            </p>
          </div>
          
          {/* Typing Indicator */}
          <div className="flex space-x-1">
            <div className="w-2 h-2 bg-[#fdee30] rounded-full animate-bounce"></div>
            <div className="w-2 h-2 bg-[#fdee30] rounded-full animate-bounce" style={{animationDelay: '0.1s'}}></div>
            <div className="w-2 h-2 bg-[#fdee30] rounded-full animate-bounce" style={{animationDelay: '0.2s'}}></div>
          </div>
          
          {/* Floating Elements */}
          <div className="absolute top-2 right-2 w-2 h-2 bg-[#fdee30] rounded-full animate-pulse"></div>
          <div className="absolute bottom-2 left-2 w-1 h-1 bg-[#fefefe] rounded-full animate-bounce"></div>
        </div>
      )
    },
    {
      number: "02",
      title: "AI Agent Analyzes",
      description: "Our AI uses advanced MCP tools to analyze blockchain data, smart contracts, and security patterns",
      icon: "🤖",
      illustration: (
        <div className="relative w-full h-48 bg-gradient-to-br from-[#000000] to-[#0a0a0a] rounded-2xl border border-[#fefefe]/20 p-6">
          {/* AI Agent */}
          <div className="flex items-center space-x-3 mb-4">
            <div className="w-8 h-8 bg-[#fdee30] rounded-full flex items-center justify-center animate-pulse">
              <span className="text-[#000000] font-bold text-sm">AI</span>
            </div>
            <div className="text-[#fefefe] font-montserrat font-medium">Security Agent</div>
          </div>
          
          {/* Analysis Process */}
          <div className="grid grid-cols-3 gap-2 mb-4">
            <div className="bg-[#fdee30]/10 border border-[#fdee30]/20 rounded-lg p-2 text-center">
              <div className="text-[#fdee30] text-lg mb-1">🔍</div>
              <div className="text-[#fefefe] text-xs font-montserrat">Scan</div>
            </div>
            <div className="bg-[#fdee30]/10 border border-[#fdee30]/20 rounded-lg p-2 text-center">
              <div className="text-[#fdee30] text-lg mb-1">⚡</div>
              <div className="text-[#fefefe] text-xs font-montserrat">Analyze</div>
            </div>
            <div className="bg-[#fdee30]/10 border border-[#fdee30]/20 rounded-lg p-2 text-center">
              <div className="text-[#fdee30] text-lg mb-1">🛡️</div>
              <div className="text-[#fefefe] text-xs font-montserrat">Verify</div>
            </div>
          </div>
          
          {/* Progress Bar */}
          <div className="w-full bg-[#fefefe]/10 rounded-full h-2">
            <div className="bg-[#fdee30] h-2 rounded-full animate-pulse" style={{width: '75%'}}></div>
          </div>
          
          {/* Floating Tools */}
          <div className="absolute top-2 right-2 text-[#fdee30]/30 text-sm">MCP</div>
          <div className="absolute bottom-2 left-2 text-[#fefefe]/20 text-xs">Tools</div>
        </div>
      )
    },
    {
      number: "03",
      title: "Get Secure Response",
      description: "Receive detailed security analysis with actionable insights and recommendations",
      icon: "✅",
      illustration: (
        <div className="relative w-full h-48 bg-gradient-to-br from-[#000000] to-[#0a0a0a] rounded-2xl border border-[#fefefe]/20 p-6">
          {/* Response Header */}
          <div className="flex items-center space-x-3 mb-4">
            <div className="w-8 h-8 bg-[#fdee30] rounded-full flex items-center justify-center">
              <span className="text-[#000000] font-bold text-sm">✓</span>
            </div>
            <div className="text-[#fefefe] font-montserrat font-medium">Security Report</div>
          </div>
          
          {/* Response Content */}
          <div className="bg-[#fdee30]/10 border border-[#fdee30]/30 rounded-2xl p-4">
            <div className="flex items-center space-x-2 mb-2">
              <div className="w-3 h-3 bg-green-500 rounded-full animate-pulse"></div>
              <span className="text-[#fefefe] font-montserrat font-semibold text-sm">Safe Token</span>
            </div>
            <p className="text-[#fefefe]/80 font-montserrat text-xs leading-relaxed">
              Analysis complete. This token appears to be legitimate with no rugpull indicators detected.
            </p>
          </div>
          
          {/* Security Score */}
          <div className="mt-3 flex items-center space-x-2">
            <div className="text-[#fdee30] text-sm font-montserrat font-bold">Security Score:</div>
            <div className="flex space-x-1">
              {[...Array(5)].map((_, i) => (
                <div key={i} className="w-2 h-2 bg-[#fdee30] rounded-full"></div>
              ))}
            </div>
          </div>
          
          {/* Success Animation */}
          <div className="absolute top-2 right-2 text-[#fdee30] text-lg animate-bounce">✨</div>
        </div>
      )
    }
  ];

  return (
    <section className="py-20 bg-gradient-to-b from-[#000000] to-[#0a0a0a] relative overflow-hidden">
      {/* Background Elements */}
      <div className="absolute inset-0">
        <div className="absolute top-1/4 left-1/6 w-1 h-1 bg-[#fdee30] rounded-full animate-pulse"></div>
        <div className="absolute top-1/2 right-1/4 w-2 h-2 bg-[#fefefe] rounded-full animate-bounce"></div>
        <div className="absolute bottom-1/3 left-1/3 w-1 h-1 bg-[#fdee30] rounded-full animate-ping"></div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="text-center mb-16">
          <div className="inline-flex items-center space-x-2 bg-[#fdee30]/10 border border-[#fdee30]/30 rounded-full px-6 py-3 mb-6">
            <div className="w-3 h-3 bg-[#fdee30] rounded-full animate-pulse"></div>
            <span className="text-[#fdee30] font-montserrat font-semibold text-sm tracking-wide">
              SIMPLE & POWERFUL
            </span>
          </div>
          
          <h2 className="text-4xl sm:text-5xl lg:text-6xl font-bold text-[#fefefe] mb-6 font-montserrat">
            How It Works
          </h2>
          
          <p className="text-xl text-[#fefefe]/70 font-montserrat max-w-3xl mx-auto leading-relaxed">
            Our AI-powered security agent makes Web3 protection simple and accessible. 
            Just ask a question and get instant, reliable realtime security insights, analysis and information that will help keep you safe.
          </p>
        </div>

        {/* Steps */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 mb-16">
          {steps.map((step, index) => (
            <div 
              key={index}
              className="group relative"
              //onMouseEnter={() => setActiveStep(index)}
            >
              {/* Step Number */}
              <div className="absolute -top-4 -left-4 w-12 h-12 bg-[#fdee30] rounded-full flex items-center justify-center z-10">
                <span className="text-[#000000] font-montserrat font-bold text-lg">
                  {step.number}
                </span>
              </div>

              {/* Step Card */}
              <div className="relative bg-[#000000]/50 border border-[#fefefe]/10 rounded-3xl p-8 h-full hover:border-[#fdee30]/30 transition-all duration-300 hover:transform hover:scale-105 group-hover:shadow-xl group-hover:shadow-[#fdee30]/10">
                {/* Icon */}
                <div className="text-6xl mb-6 text-center group-hover:scale-110 transition-transform duration-300">
                  {step.icon}
                </div>

                {/* Content */}
                <div className="text-center">
                  <h3 className="text-2xl font-bold text-[#fefefe] mb-4 font-montserrat group-hover:text-[#fdee30] transition-colors duration-300">
                    {step.title}
                  </h3>
                  
                  <p className="text-[#fefefe]/70 font-montserrat leading-relaxed mb-6">
                    {step.description}
                  </p>
                </div>

                {/* Illustration */}
                <div className="mt-6">
                  {step.illustration}
                </div>

                {/* Hover Effect */}
                <div className="absolute inset-0 bg-gradient-to-r from-[#fdee30]/5 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 rounded-3xl"></div>
              </div>

              {/* Connection Line */}
              {index < steps.length - 1 && (
                <div className="hidden lg:block absolute top-1/2 -right-4 w-8 h-0.5 bg-gradient-to-r from-[#fdee30] to-transparent transform -translate-y-1/2"></div>
              )}
            </div>
          ))}
        </div>

       
      </div>
    </section>
  );
};

export default HowItWorks; 