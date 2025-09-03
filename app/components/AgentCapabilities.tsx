'use client';


import Link from 'next/link';

const AgentCapabilities = () => {


  return (
    <section className="py-20 bg-gradient-to-b from-[#0a0a0a] to-[#000000] relative overflow-hidden">
      <div className="absolute inset-0">
        <div className="absolute top-1/3 left-1/4 w-1 h-1 bg-[#fdee30] rounded-full animate-pulse"></div>
        <div className="absolute top-2/3 right-1/3 w-2 h-2 bg-[#fefefe] rounded-full animate-bounce"></div>
        <div className="absolute bottom-1/4 left-1/2 w-1 h-1 bg-[#fdee30] rounded-full animate-ping"></div>
        <div className="absolute top-1/2 left-1/6 w-1.5 h-1.5 bg-[#fefefe] rounded-full animate-pulse"></div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <div className="inline-flex items-center space-x-2 bg-[#fdee30]/10 border border-[#fdee30]/30 rounded-full px-6 py-3 mb-6">
            <div className="w-3 h-3 bg-[#fdee30] rounded-full animate-pulse"></div>
            <span className="text-[#fdee30] font-semibold text-sm tracking-wide">
              SUPER AGENT TOOLS
            </span>
          </div>
          
          <h2 className="text-4xl sm:text-5xl lg:text-6xl font-bold text-[#fefefe] mb-6">
            Agent Capabilities
          </h2>
          
          <p className="text-xl text-[#fefefe]/70 max-w-3xl mx-auto leading-relaxed">
            Access powerful AI-powered tools for token analysis, Audit status checker, Rugpull checker, and market insights. 
            Each tool provides comprehensive analysis and actionable recommendations.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-16">
          <ToolCard
            icon="🔍"
            title="Rugpull Checker Agent"
            description="Analyze token security and detect potential scams"
            features={["Token address analysis", "Website verification", "Risk assessment", "Security scoring"]}
            color="from-red-500/20 to-red-600/20"
            borderColor="border-red-500/30"
           
          />
          
          <ToolCard
            icon="📊"
            title="Token Price Analysis Agent"
            description="Get real-time market data and trading insights"
            features={["Price tracking", "Market trends", "Volume analysis", "Professional recommendations"]}
            color="from-blue-500/20 to-blue-600/20"
            borderColor="border-blue-500/30"
           
          />
          
          <ToolCard
            icon="🛡️"
            title="Wallet Security Expert Agent"
            description="Comprehensive Web3 security advice and best practices"
            features={["Security protocols", "Threat prevention", "Best practices", "Emergency procedures"]}
            color="from-green-500/20 to-green-600/20"
            borderColor="border-green-500/30"
            
          />
          
          <ToolCard
            icon="📋"
            title="Audit Finder Agent"
            description="Check project audit status and security documentation"
            features={["Audit verification", "Security reports", "Documentation review", "Compliance check"]}
            color="from-purple-500/20 to-purple-600/20"
            borderColor="border-purple-500/30"
           
          />
        </div>

        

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
    </section>
  );
};

function ToolCard({ 
  icon, 
  title, 
  description, 
  features, 
  color, 
  borderColor,
  onClick
}: { 
  icon: string;
  title: string;
  description: string;
  features: string[];
  color: string;
  borderColor: string;
  onClick?: () => void;
}) {
  return (
    <div 
      className={`rounded-2xl shadow-2xl bg-gradient-to-br ${color} border-2 ${borderColor} overflow-hidden hover:scale-105 transition-all duration-300 cursor-pointer group`}
      onClick={onClick}
    >
      <div className="p-6 border-b border-white/10">
        <div className="flex items-center space-x-4 mb-4">
          <div className="text-4xl group-hover:scale-110 transition-transform duration-300">{icon}</div>
          <div className="flex-1">
            <h3 className="text-xl font-bold text-white mb-2">{title}</h3>
            <p className="text-gray-200 text-sm leading-relaxed">{description}</p>
          </div>
        </div>
      </div>
      
      <div className="p-6">
        <h4 className="text-white font-semibold text-sm mb-3 uppercase tracking-wide">Key Features</h4>
        <div className="space-y-2">
          {features.map((feature, index) => (
            <div key={index} className="flex items-center space-x-2">
              <div className="w-1.5 h-1.5 bg-[#fdee30] rounded-full"></div>
              <span className="text-gray-200 text-sm">{feature}</span>
            </div>
          ))}
        </div>
      </div>
      
      <div className="px-6 py-4 bg-black/20 border-t border-white/10">
        <div className="flex items-center justify-between">
          
         
        </div>
      </div>
    </div>
  );
}

export default AgentCapabilities;
