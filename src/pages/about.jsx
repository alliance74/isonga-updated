import React from 'react';
import { Link } from 'react-router-dom';
import { Phone, Mail, MapPin, Facebook, Twitter, Instagram, Linkedin } from 'lucide-react';

// Placeholder image URLs
const team1 = 'https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?ixlib=rb-4.0.3&auto=format&fit=crop&w=400&q=80';
const team2 = 'https://images.unsplash.com/photo-1519085360753-af0119f7cbe7?ixlib=rb-4.0.3&auto=format&fit=crop&w=400&q=80';
const team3 = 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?ixlib=rb-4.0.3&auto=format&fit=crop&w=400&q=80';

const About = () => {
  const teamMembers = [
    {
      name: 'John Doe',
      role: 'CEO & Founder',
      image: team1,
      bio: 'John has over 10 years of experience in sports journalism and media management.',
      social: {
        twitter: '#',
        linkedin: '#',
        email: 'john@isonga.rw'
      }
    },
    {
      name: 'Jane Smith',
      role: 'Editor-in-Chief',
      image: team2,
      bio: 'Jane leads our editorial team with a passion for sports storytelling.',
      social: {
        twitter: '#',
        linkedin: '#',
        email: 'jane@isonga.rw'
      }
    },
    {
      name: 'Aline Uwase',
      role: 'Marketing Director',
      image: team3,
      bio: 'Aline oversees all marketing and community engagement initiatives.',
      social: {
        twitter: '#',
        linkedin: '#',
        email: 'aline@isonga.rw'
      }
    },
    {
      name: 'Jean de Dieu Uwihanganye',
      role: 'CEO & Founder',
      image: '/images/team1.jpg',
      bio: 'Visionary leader with 10+ years of experience in sports management and media.',
      social: {
        twitter: '#',
        linkedin: '#',
        email: 'jean@isonga.rw'
      }
    },
    {
      name: 'Marie Claire Uwamahoro',
      role: 'Editor in Chief',
      image: '/images/team2.jpg',
      bio: 'Award-winning journalist with a passion for authentic sports storytelling.',
      social: {
        twitter: '#',
        linkedin: '#',
        email: 'marie@isonga.rw'
      }
    },
    {
      name: 'Eric Nshimiyimana',
      role: 'Lead Journalist',
      image: '/images/team3.jpg',
      bio: 'Sports analyst and commentator with expertise in African football leagues.',
      social: {
        twitter: '#',
        linkedin: '#',
        email: 'eric@isonga.rw'
      }
    },
    {
      name: 'Aline Umutoni',
      role: 'Content Manager',
      image: '/images/team4.jpg',
      bio: 'Digital content strategist focused on engaging sports content creation.',
      social: {
        twitter: '#',
        linkedin: '#',
        email: 'aline@isonga.rw'
      }
    }
  ];

  return (
    <div className="min-h-screen bg-white font-sans">
      {/* Hero Section with Background Image and Text on Right */}
      <section className="relative h-[70vh] flex items-center">
        {/* Background Image */}
        <div className="absolute inset-0">
          <img 
            src="https://images.unsplash.com/photo-1543351611-58f69d7c1781?ixlib=rb-4.0.3&auto=format&fit=crop&w=1920&q=80" 
            alt="Sports Team" 
            className="w-full h-full object-cover"
          />
          <div className="absolute inset-0 bg-black/40"></div>
        </div>
        
        {/* Content */}
        <div className="container mx-auto px-4 relative z-10">
          <div className="max-w-2xl ml-auto bg-white/90 p-8 rounded-lg shadow-xl">
            <h1 className="text-4xl font-bold text-gray-900 mb-4">About Isonga</h1>
            <div className="w-20 h-1 bg-blue-500 mb-6"></div>
            <p className="text-gray-700 mb-6 leading-relaxed">
              Isonga is Rwanda's premier sports media platform, dedicated to bringing you the latest sports news, 
              live scores, and in-depth analysis. Our team of experienced journalists and sports enthusiasts 
              work tirelessly to provide accurate and engaging content for sports fans across the nation.
            </p>
            <p className="text-gray-700 mb-8 leading-relaxed">
              With a focus on both local and international sports, we aim to promote sports development and 
              excellence in Rwanda while celebrating the achievements of our athletes and teams.
            </p>
            <button className="bg-blue-500 hover:bg-blue-600 text-white px-6 py-2.5 rounded-md font-medium transition-colors shadow-md hover:shadow-lg">
              Learn More
            </button>
          </div>
        </div>
      </section>

      {/* Team Section */}
      <section className="py-20 bg-gray-50">
        <div className="container mx-auto px-4">
          <div className="text-center mb-16">
            <h2 className="text-3xl font-bold text-gray-900">Meet Our Team</h2>
            <div className="w-16 h-1 bg-blue-500 mx-auto mt-4 mb-6"></div>
            <p className="text-gray-600 max-w-2xl mx-auto">
              Our dedicated team of professionals works tirelessly to bring you the best sports coverage in Rwanda.
            </p>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {teamMembers.map((member, index) => (
              <div key={index} className="bg-white rounded-lg overflow-hidden shadow-md hover:shadow-lg transition-shadow">
                <div className="h-64 overflow-hidden">
                  <img 
                    src={member.image} 
                    alt={member.name}
                    className="w-full h-full object-cover hover:scale-105 transition-transform duration-500"
                    onError={(e) => {
                      e.target.onerror = null;
                      e.target.src = 'https://ui-avatars.com/api/?name=' + encodeURIComponent(member.name) + '&background=0D8ABC&color=fff&size=400';
                    }}
                  />
                </div>
                <div className="p-6 text-center">
                  <h3 className="text-xl font-bold text-gray-800">{member.name}</h3>
                  <p className="text-blue-500 font-medium mb-4">{member.role}</p>
                  <p className="text-gray-600 mb-4">{member.bio}</p>
                  <div className="flex justify-center space-x-4">
                    <a href={member.social.twitter} className="text-gray-400 hover:text-blue-500 transition-colors">
                      <Twitter className="w-5 h-5" />
                    </a>
                    <a href={member.social.linkedin} className="text-gray-400 hover:text-blue-700 transition-colors">
                      <Linkedin className="w-5 h-5" />
                    </a>
                    <a href={`mailto:${member.social.email}`} className="text-gray-400 hover:text-red-500 transition-colors">
                      <Mail className="w-5 h-5" />
                    </a>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Contact Section */}
      <section className="py-20 bg-white">
        <div className="container mx-auto px-4">
          <div className="max-w-4xl mx-auto">
            <div className="text-center mb-16">
              <h2 className="text-3xl font-bold text-gray-900">Get In Touch</h2>
              <div className="w-16 h-1 bg-blue-500 mx-auto mt-4 mb-6"></div>
              <p className="text-gray-600 max-w-2xl mx-auto">
                Have questions or want to learn more about Isonga? We'd love to hear from you.
              </p>
            </div>
            
            <div className="grid md:grid-cols-2 gap-12">
              {/* Contact Form */}
              <div className="bg-gray-50 p-8 rounded-lg shadow-md">
                <h3 className="text-xl font-semibold text-gray-800 mb-6">Send us a message</h3>
                <form className="space-y-6">
                  <div>
                    <label htmlFor="name" className="block text-sm font-medium text-gray-700 mb-1">Name</label>
                    <input 
                      type="text" 
                      id="name" 
                      className="w-full px-4 py-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                      placeholder="Your name"
                    />
                  </div>
                  <div>
                    <label htmlFor="email" className="block text-sm font-medium text-gray-700 mb-1">Email</label>
                    <input 
                      type="email" 
                      id="email" 
                      className="w-full px-4 py-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                      placeholder="your.email@example.com"
                    />
                  </div>
                  <div>
                    <label htmlFor="message" className="block text-sm font-medium text-gray-700 mb-1">Message</label>
                    <textarea 
                      id="message" 
                      rows="4" 
                      className="w-full px-4 py-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                      placeholder="Your message..."
                    ></textarea>
                  </div>
                  <button 
                    type="submit" 
                    className="w-full bg-blue-500 hover:bg-blue-600 text-white font-medium py-2.5 px-6 rounded-md transition-colors shadow-md hover:shadow-lg"
                  >
                    Send Message
                  </button>
                </form>
              </div>
              
              {/* Contact Info */}
              <div className="space-y-8">
                <div>
                  <h3 className="text-xl font-semibold text-gray-800 mb-6">Contact Information</h3>
                  <div className="space-y-6">
                    <div className="flex items-start">
                      <div className="flex-shrink-0 bg-blue-100 p-3 rounded-full">
                        <MapPin className="w-6 h-6 text-blue-500" />
                      </div>
                      <div className="ml-4">
                        <h4 className="font-medium text-gray-900">Our Location</h4>
                        <p className="mt-1 text-gray-600">KG 7 Ave, Kigali, Rwanda</p>
                      </div>
                    </div>
                    <div className="flex items-start">
                      <div className="flex-shrink-0 bg-blue-100 p-3 rounded-full">
                        <Mail className="w-6 h-6 text-blue-500" />
                      </div>
                      <div className="ml-4">
                        <h4 className="font-medium text-gray-900">Email Us</h4>
                        <p className="mt-1 text-gray-600">info@isonga.rw</p>
                        <p className="text-gray-600">support@isonga.rw</p>
                      </div>
                    </div>
                    <div className="flex items-start">
                      <div className="flex-shrink-0 bg-blue-100 p-3 rounded-full">
                        <Phone className="w-6 h-6 text-blue-500" />
                      </div>
                      <div className="ml-4">
                        <h4 className="font-medium text-gray-900">Call Us</h4>
                        <p className="mt-1 text-gray-600">+250 788 123 456</p>
                        <p className="text-gray-600">+250 788 789 012</p>
                      </div>
                    </div>
                  </div>
                </div>
                
                <div className="pt-6 border-t border-gray-200">
                  <h4 className="font-medium text-gray-900 mb-4">Follow Us</h4>
                  <div className="flex space-x-4">
                    <a href="#" className="text-gray-400 hover:text-blue-500 transition-colors">
                      <Facebook className="w-6 h-6" />
                    </a>
                    <a href="#" className="text-gray-400 hover:text-blue-400 transition-colors">
                      <Twitter className="w-6 h-6" />
                    </a>
                    <a href="#" className="text-gray-400 hover:text-pink-600 transition-colors">
                      <Instagram className="w-6 h-6" />
                    </a>
                    <a href="#" className="text-gray-400 hover:text-blue-700 transition-colors">
                      <Linkedin className="w-6 h-6" />
                    </a>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
      
      {/* Footer */}
      <footer className="bg-gray-900 text-white py-12">
        <div className="container mx-auto px-4">
          <div className="grid md:grid-cols-4 gap-8">
            <div>
              <h3 className="text-xl font-bold mb-4">Isonga</h3>
              <p className="text-gray-400">
                Your premier destination for sports news, updates, and insights from Rwanda and beyond.
              </p>
              <div className="flex space-x-4 mt-6">
                <a href="#" className="text-gray-400 hover:text-white transition-colors">
                  <Facebook className="w-5 h-5" />
                </a>
                <a href="#" className="text-gray-400 hover:text-white transition-colors">
                  <Twitter className="w-5 h-5" />
                </a>
                <a href="#" className="text-gray-400 hover:text-white transition-colors">
                  <Instagram className="w-5 h-5" />
                </a>
                <a href="#" className="text-gray-400 hover:text-white transition-colors">
                  <Linkedin className="w-5 h-5" />
                </a>
              </div>
            </div>
            <div>
              <h4 className="font-semibold text-lg mb-4">Quick Links</h4>
              <ul className="space-y-2">
                <li><a href="#" className="text-gray-400 hover:text-white transition-colors">Home</a></li>
                <li><a href="#" className="text-gray-400 hover:text-white transition-colors">About Us</a></li>
                <li><a href="#" className="text-gray-400 hover:text-white transition-colors">News</a></li>
                <li><a href="#" className="text-gray-400 hover:text-white transition-colors">Events</a></li>
                <li><a href="#" className="text-gray-400 hover:text-white transition-colors">Contact</a></li>
              </ul>
            </div>
            <div>
              <h4 className="font-semibold text-lg mb-4">Categories</h4>
              <ul className="space-y-2">
                <li><a href="#" className="text-gray-400 hover:text-white transition-colors">Football</a></li>
                <li><a href="#" className="text-gray-400 hover:text-white transition-colors">Basketball</a></li>
                <li><a href="#" className="text-gray-400 hover:text-white transition-colors">Athletics</a></li>
                <li><a href="#" className="text-gray-400 hover:text-white transition-colors">Volleyball</a></li>
                <li><a href="#" className="text-gray-400 hover:text-white transition-colors">More Sports</a></li>
              </ul>
            </div>
            <div>
              <h4 className="font-semibold text-lg mb-4">Contact Info</h4>
              <ul className="space-y-3">
                <li className="flex items-start">
                  <MapPin className="w-5 h-5 mt-1 mr-3 text-blue-400 flex-shrink-0" />
                  <span className="text-gray-400">KG 123 St, Kigali, Rwanda</span>
                </li>
                <li className="flex items-center">
                  <Phone className="w-5 h-5 mr-3 text-blue-400" />
                  <span className="text-gray-400">+250 788 123 456</span>
                </li>
                <li className="flex items-center">
                  <Mail className="w-5 h-5 mr-3 text-blue-400" />
                  <span className="text-gray-400">info@isonga.rw</span>
                </li>
              </ul>
            </div>
          </div>
          <div className="border-t border-gray-800 mt-12 pt-8 text-center text-gray-500 text-sm">
            <p>© {new Date().getFullYear()} Isonga. All rights reserved.</p>
          </div>
        </div>
      </footer>
    </div>
  );
};

export default About;