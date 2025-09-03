'use client';

import NavigationBar from "../components/NavigationBar";
import Footer from "../components/Footer";
import Link from "next/link";

const AboutPage = () => {
  const teamMembers = [
    {
      name: "Jonathan Iheme",
      role: "CEO & Founder",
      bio: "Blockchain and AI developer with 5+ years in  Web3 and ai development",
      avatar: "👨‍💼",
      expertise: ["Smart Contracts", "Smartcontract security", "AI Developement", "Team Leadership"]
    },
    /*{
      name: "Sarah Kim",
      role: "CTO & Lead Developer",
      bio: "Full-stack developer specializing in AI/ML and blockchain technologies",
      avatar: "👩‍💻",
      expertise: ["AI/ML", "Blockchain Development", "System Architecture"]
    },
    {
      name: "Marcus Rodriguez",
      role: "Head of Security",
      bio: "Former cybersecurity consultant with deep expertise in threat detection and prevention",
      avatar: "🛡️",
      expertise: ["Threat Detection", "Security Auditing", "Incident Response"]
    },
    {
      name: "Dr. Emily Watson",
      role: "Lead AI Researcher",
      bio: "PhD in Computer Science with focus on machine learning and pattern recognition",
      avatar: "👩‍🔬",
      expertise: ["Machine Learning", "Pattern Recognition", "AI Ethics"]
    }
      */
  ];

  const milestones = [
    {
      year: "2024",
      title: "Platform Launch",
      description: "Successfully launched CoAgents with advanced Web3 security capabilities"
    },
    {
      year: "2023",
      title: "AI Development",
      description: "Developed proprietary AI algorithms for blockchain threat detection"
    },
    {
      year: "2022",
      title: "Company Founded",
      description: "Founded CoAgents with mission to secure the Web3 ecosystem"
    },
    {
      year: "2021",
      title: "Research Begins",
      description: "Started research into blockchain security and AI applications"
    }
  ];

  // Values array removed as it was not being used

  return (
    <div className="min-h-screen bg-gradient-to-b from-[#000000] via-[#0a0a0a] to-[#000000]">
      <NavigationBar />
      
      {/* Hero Section */}
      <section className="pt-10 pb-20 relative overflow-hidden">
        {/* Background Elements */}
        <div className="absolute inset-0">
          <div className="absolute top-20 left-10 w-2 h-2 bg-[#fdee30] rounded-full animate-pulse"></div>
          <div className="absolute top-40 right-20 w-1 h-1 bg-[#fefefe] rounded-full animate-bounce"></div>
          <div className="absolute bottom-40 left-1/4 w-3 h-3 bg-[#fdee30] rounded-full animate-ping"></div>
          <div className="absolute top-1/2 right-1/3 w-1 h-1 bg-[#fefefe] rounded-full animate-pulse"></div>
        </div>

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <div className="text-center">
            <div className="inline-flex items-center space-x-2 bg-[#fdee30]/10 border border-[#fdee30]/30 rounded-full px-6 py-3 mb-8">
              <div className="w-3 h-3 bg-[#fdee30] rounded-full animate-pulse"></div>
              <span className="text-[#fdee30] font-montserrat font-semibold text-sm tracking-wide">
                ABOUT US
              </span>
            </div>
            
            <h1 className="text-4xl sm:text-5xl lg:text-7xl font-bold text-[#fefefe] mb-6 font-montserrat leading-tight">
              Securing the Future of
              <span className="block text-[#fdee30] relative">
                Web3
                <div className="absolute -bottom-2 left-0 w-full h-1 bg-gradient-to-r from-transparent via-[#fdee30] to-transparent"></div>
              </span>
            </h1>
            
                          <p className="text-xl sm:text-2xl text-[#fefefe]/70 font-montserrat max-w-4xl mx-auto leading-relaxed">
                We&apos;re building the most advanced AI agent for web3 Security to protect digital assets and ensure safe Web3 interactions for everyone.
              </p>
          </div>
        </div>
      </section>

      {/* Mission Section */}
      <section className="py-20 relative">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
            <div>
              <h2 className="text-3xl sm:text-4xl font-bold text-[#fefefe] mb-6 font-montserrat">
                Our Mission
              </h2>
              <p className="text-lg text-[#fefefe]/70 font-montserrat leading-relaxed mb-6">
                The Web3 ecosystem is growing rapidly, but with this growth comes increased 
                security risks. Our mission is to provide the average user with the necessary tools and analysis to secure their assets.
              </p>
              <p className="text-lg text-[#fefefe]/70 font-montserrat leading-relaxed mb-8">
               Our Super agent assigns tasks to multiple sub agents to provide realtime analysis, information and guidance to the user to secure their assets and make informed safe decisions.
                </p>
              
              
            </div>
            
            <div className="relative">
              <div className="bg-[#000000]/50 border border-[#fefefe]/10 rounded-3xl p-8">
                <div className="text-6xl mb-6">🎯</div>
                <h3 className="text-2xl font-bold text-[#fefefe] mb-4 font-montserrat">
                  Vision Statement
                </h3>
                <p className="text-[#fefefe]/80 font-montserrat leading-relaxed">
                  To create a world where Web3 is more secure and safe for everyone.
                </p>
              </div>
              
              {/* Floating Elements */}
              <div className="absolute -top-4 -right-4 w-8 h-8 bg-[#fdee30] rounded-full animate-bounce"></div>
              <div className="absolute -bottom-4 -left-4 w-6 h-6 bg-[#fefefe] rounded-full animate-pulse"></div>
            </div>
          </div>
        </div>
      </section>

    

      {/* Team Section */}
      <section className="py-20 relative">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl sm:text-4xl font-bold text-[#fefefe] mb-6 font-montserrat">
              Meet Our Team
            </h2>
            <p className="text-xl text-[#fefefe]/70 font-montserrat max-w-3xl mx-auto">
              The brilliant minds behind CoAgents, dedicated to securing the Web3 ecosystem
            </p>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {teamMembers.map((member, index) => (
              <div 
                key={index}
                className="group bg-[#000000]/50 border border-[#fefefe]/10 rounded-3xl p-8 text-center hover:border-[#fdee30]/30 transition-all duration-300 hover:transform hover:scale-105"
              >
                <div className="text-6xl mb-6 group-hover:scale-110 transition-transform duration-300">
                  {member.avatar}
                </div>
                <h3 className="text-xl font-bold text-[#fefefe] mb-2 font-montserrat group-hover:text-[#fdee30] transition-colors duration-300">
                  {member.name}
                </h3>
                <p className="text-[#fdee30] font-montserrat font-semibold mb-4">
                  {member.role}
                </p>
                <p className="text-[#fefefe]/70 font-montserrat text-sm leading-relaxed mb-4">
                  {member.bio}
                </p>
                <div className="flex flex-wrap justify-center gap-2">
                  {member.expertise.map((skill, skillIndex) => (
                    <span 
                      key={skillIndex}
                      className="px-3 py-1 bg-[#fdee30]/10 border border-[#fdee30]/20 rounded-full text-[#fdee30] text-xs font-montserrat"
                    >
                      {skill}
                    </span>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>
         
      {/* Timeline Section */}
      <section className="py-20 bg-gradient-to-b from-[#0a0a0a] to-[#000000] relative">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl sm:text-4xl font-bold text-[#fefefe] mb-6 font-montserrat">
              Our Journey
            </h2>
            <p className="text-xl text-[#fefefe]/70 font-montserrat max-w-3xl mx-auto">
              Key milestones in our mission to secure Web3
            </p>
          </div>
          
          <div className="relative">
            {/* Timeline Line */}
            <div className="absolute left-1/2 transform -translate-x-px w-0.5 h-full bg-gradient-to-b from-[#fdee30] to-transparent"></div>
            
            <div className="space-y-12">
              {milestones.map((milestone, index) => (
                <div 
                  key={index}
                  className={`relative flex items-center ${
                    index % 2 === 0 ? 'flex-row' : 'flex-row-reverse'
                  }`}
                >
                  {/* Timeline Dot */}
                  <div className="absolute left-1/2 transform -translate-x-1/2 w-4 h-4 bg-[#fdee30] rounded-full border-4 border-[#000000] z-10"></div>
                  
                  {/* Content */}
                  <div className={`w-5/12 ${index % 2 === 0 ? 'pr-8 text-right' : 'pl-8 text-left'}`}>
                    <div className="bg-[#000000]/50 border border-[#fefefe]/10 rounded-2xl p-6 hover:border-[#fdee30]/30 transition-all duration-300">
                      <div className="text-2xl font-bold text-[#fdee30] font-montserrat mb-2">
                        {milestone.year}
                      </div>
                      <h3 className="text-xl font-bold text-[#fefefe] mb-3 font-montserrat">
                        {milestone.title}
                      </h3>
                      <p className="text-[#fefefe]/70 font-montserrat leading-relaxed">
                        {milestone.description}
                      </p>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>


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


      <Footer />
    </div>
  );
};

export default AboutPage; 