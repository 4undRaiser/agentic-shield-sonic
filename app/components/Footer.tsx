'use client';

import Link from 'next/link';
import Image from 'next/image';

const Footer = () => {
  const currentYear = new Date().getFullYear();

  const footerLinks = {
   
    features: [
      
      { name: 'Audit Finder', href: '/audit' },
      { name: 'Rugpull Checker', href: '/rugpull' },
      { name: 'Wallet Security Expert', href: '/wallet' },
      { name: 'Token Price Analysis', href: '/price' },
      { name: 'Rugpull Checker', href: '/rugpull' },
    ],
    company: [
      { name: 'About', href: '/about' },
      { name: 'Blog', href: '/blog' },
      { name: 'Careers', href: '/careers' },
      { name: 'Contact', href: '/contact' }
    ],
  
  };

  const socialLinks = [
    { name: 'Twitter', href: '#', icon: '𝕏' },
    
  ];

  return (
    <footer className="bg-[#000000] border-t border-[#fefefe]/10 relative overflow-hidden">
      {/* Background Elements */}
      <div className="absolute inset-0">
        <div className="absolute top-10 left-1/4 w-1 h-1 bg-[#fdee30] rounded-full animate-pulse"></div>
        <div className="absolute top-20 right-1/3 w-2 h-2 bg-[#fefefe] rounded-full animate-bounce"></div>
        <div className="absolute bottom-20 left-1/3 w-1 h-1 bg-[#fdee30] rounded-full animate-ping"></div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        {/* Main Footer Content */}
        <div className="py-16">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-6 gap-8">
            {/* Brand Section */}
            <div className="lg:col-span-2">
              <div className="flex items-center space-x-2 mb-6">
              <Image src="/lo.png" alt="Logo" width={68} height={68} className="w-17 h-17 rounded-lg" />
                <span className="text-[#fefefe] font-bold text-2xl font-montserrat">
                  Agentic Shield
                </span>
              </div>
              
              <p className="text-[#fefefe]/70 font-montserrat leading-relaxed mb-6 max-w-md">
                Advanced web3 security AI Agent
              </p>

              {/* Social Links */}
              <div className="flex space-x-4">
                {socialLinks.map((social) => (
                  <a
                    key={social.name}
                    href={social.href}
                    className="w-10 h-10 bg-[#000000] border border-[#fefefe]/20 rounded-full flex items-center justify-center text-[#fefefe] hover:text-[#fdee30] hover:border-[#fdee30]/50 transition-all duration-300 group"
                  >
                    <span className="text-lg group-hover:scale-110 transition-transform duration-300">
                      {social.icon}
                    </span>
                  </a>
                ))}
              </div>
            </div>

           

            {/* Security Links */}
            <div>
              <h3 className="text-[#fefefe] font-montserrat font-bold text-lg mb-4">
                Features
              </h3>
              <ul className="space-y-3">
                {footerLinks.features.map((link) => (
                  <li key={link.name}>
                    <Link 
                      href={link.href}
                      className="text-[#fefefe]/70 font-montserrat hover:text-[#fdee30] transition-colors duration-300"
                    >
                      {link.name}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>

            {/* Company Links */}
            <div>
              <h3 className="text-[#fefefe] font-montserrat font-bold text-lg mb-4">
                Company
              </h3>
              <ul className="space-y-3">
                {footerLinks.company.map((link) => (
                  <li key={link.name}>
                    <Link 
                      href={link.href}
                      className="text-[#fefefe]/70 font-montserrat hover:text-[#fdee30] transition-colors duration-300"
                    >
                      {link.name}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>

           
          </div>
        </div>

        

        {/* Bottom Bar */}
        <div className="py-6 border-t border-[#fefefe]/10">
          <div className="flex flex-col md:flex-row items-center justify-between">
            <div className="text-[#fefefe]/50 font-montserrat text-sm mb-4 md:mb-0">
              © {currentYear} CoAgents. All rights reserved.
            </div>
            
            <div className="flex items-center space-x-6 text-sm">
              <Link 
                href="/privacy"
                className="text-[#fefefe]/50 font-montserrat hover:text-[#fdee30] transition-colors duration-300"
              >
                Privacy Policy
              </Link>
              <Link 
                href="/terms"
                className="text-[#fefefe]/50 font-montserrat hover:text-[#fdee30] transition-colors duration-300"
              >
                Terms of Service
              </Link>
              <Link 
                href="/cookies"
                className="text-[#fefefe]/50 font-montserrat hover:text-[#fdee30] transition-colors duration-300"
              >
                Cookie Policy
              </Link>
            </div>
          </div>
        </div>
      </div>

     
      
    </footer>
  );
};

export default Footer; 