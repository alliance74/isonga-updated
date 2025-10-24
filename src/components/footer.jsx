import React from 'react'
import { Phone, Facebook, Twitter, Instagram, Linkedin, Youtube } from 'lucide-react'

export default function Footer() {
  return (
    <footer className="bg-[#288FFF] text-white w-full">
      <div className="relative py-2 px-4 md:px-6 lg:px-20">
       <img src="/images/foot1.png" alt="footer" className='w-full mt-8 md:mt-14' />
      </div>

      <div className="px-4 md:px-6 py-4 mx-auto max-w-7xl">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 md:gap-8 mb-8 px-4">
          {['SUPPORT & HELP', 'QUICK LINKS', 'CONTACT US'].map((title, index) => (
            <div key={index} className="text-start border-l-2 border-white pl-4 md:pl-6">
              <h3 className="font-bold text-base md:text-lg mb-3">{title}</h3>
              <div className="space-y-2 text-gray-200">
                {title === 'SUPPORT & HELP' && (
                  <>
                    <p className="cursor-pointer hover:text-white text-sm md:text-base transition-colors">Customer Support</p>
                    <p className="cursor-pointer hover:text-white text-sm md:text-base transition-colors">Terms & Conditions</p>
                    <p className="cursor-pointer hover:text-white text-sm md:text-base transition-colors">Privacy Policy</p>
                  </>
                )}
                {title === 'QUICK LINKS' && (
                  <>
                    <p className="cursor-pointer hover:text-white text-sm md:text-base transition-colors">Home</p>
                    <p className="cursor-pointer hover:text-white text-sm md:text-base transition-colors">About Us</p>
                    <p className="cursor-pointer hover:text-white text-sm md:text-base transition-colors">Services</p>
                  </>
                )}
                {title === 'CONTACT US' && (
                  <div className="space-y-2">
                    <p className="text-sm md:text-base">Email: info@isonga.com</p>
                    <p className="text-sm md:text-base">Phone: (250) 7910302010</p>
                    <p className="text-sm md:text-base">Kigali, Rwanda</p>
                  </div>
                )}
              </div>
            </div>
          ))}
        </div>

        <div className="text-center mb-8 px-4">
          <h3 className="text-lg md:text-xl font-bold mb-4">Subscribe to our isonga platform</h3>
          <div className="max-w-2xl mx-auto">
            <div className="flex flex-col sm:flex-row gap-3 w-full">
              <div className="flex-1">
                <input
                  type="text"
                  placeholder="First name"
                  className="w-full px-4 py-3 rounded-lg text-[#286091] bg-white focus:outline-none focus:ring-2 focus:ring-blue-300 text-sm md:text-base"
                />
              </div>
              <div className="flex-1">
                <input
                  type="email"
                  placeholder="Email address"
                  className="w-full px-4 py-3 rounded-lg text-[#286091] bg-white focus:outline-none focus:ring-2 focus:ring-blue-300 text-sm md:text-base"
                />
              </div>
              <button 
                type="submit" 
                className="w-full sm:w-auto min-w-[140px] text-[#1A74ED] bg-white px-6 py-3 whitespace-nowrap rounded-full cursor-pointer hover:bg-[#1A74ED] hover:text-white transition-all duration-300 text-sm md:text-base font-medium shadow-md hover:shadow-lg"
              >
                Subscribe Now
              </button>
            </div>
          </div>
        </div>

        <div className="text-center px-4">
          <div className="w-full h-px bg-white/30 my-6"></div>
          <h3 className="text-base md:text-lg mb-6 font-medium">SPONSORED AND SUPPORTED BY</h3>
          
          <div className="flex flex-wrap justify-center items-center gap-6 md:gap-12 mb-8">
            <img 
              src="/images/afd.png"
              alt="AFD Sponsor"
              className="h-12 md:h-16 w-auto object-contain"
            />
            <img 
              src="/images/mni.png"
              alt="Ministry of National Identification"
              className="h-12 md:h-16 w-auto object-contain"
            />
          </div>
          
          <div className="flex flex-col md:flex-row justify-between items-center border-t border-blue-400 pt-6 pb-4 gap-4">
            <div className="flex flex-col sm:flex-row items-center gap-4">
              <div className="flex items-center gap-2">
                <img src="/images/phone.png" alt="phone" className="h-4 w-4" />
                <h5 className="text-xs md:text-sm font-semibold">FOR MORE INFO</h5>
              </div>
              <p className="text-xs md:text-sm text-gray-200">(250) 7910302010 / 078342414</p>
            </div>

            <div className="flex gap-4">
              <a href="#" className="text-white hover:text-blue-200 transition-colors">
                <Facebook className="w-5 h-5" />
              </a>
              <a href="#" className="text-white hover:text-blue-200 transition-colors">
                <Twitter className="w-5 h-5" />
              </a>
              <a href="#" className="text-white hover:text-blue-200 transition-colors">
                <Instagram className="w-5 h-5" />
              </a>
              <a href="#" className="text-white hover:text-blue-200 transition-colors">
                <Linkedin className="w-5 h-5" />
              </a>
              <a href="#" className="text-white hover:text-blue-200 transition-colors">
                <Youtube className="w-5 h-5" />
              </a>
            </div>
          </div>
          
          <div className="mt-6 pb-4">
            <p className="text-xs text-blue-100">
              {new Date().getFullYear()} Isonga. All rights reserved.
            </p>
          </div>
        </div>

      </div>
    </footer>
  )
}