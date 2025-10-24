'use client'
import React, { useState } from 'react'
import Navbar from '../components/navbar'
import Footer from '../components/footer'

// Sample gallery data with sports-related content
const galleryImages = [
  {
    id: 1,
    src: '/images/1.jpg',
    alt: "Football match action",
    category: "bootcamps",
    type: "image"
  },
  {
    id: 2,
    src: '/images/2.jpg',
    alt: "Basketball training session",
    category: "events",
    type: "image"
  },
  {
    id: 3,
    src: '/images/3.jpg',
    alt: "Volleyball competition",
    category: "competitions",
    type: "image"
  },
  {
    id: 4,
    src: '/images/foot.jpg',
    alt: "Swimming training",
    category: "bootcamps",
    type: "image"
  },
  {
    id: 5,
    src: '/images/interscl.jpg',
    alt: "inter school football",
    category: "events",
    type: "image"
  },
  {
    id: 6,
    src: '/images/running.jpg',
    alt: "Athletics competition",
    category: "competitions",
    type: "image"
  },


  {
    id: 9,
    src: '/images/awarding.jpg',
    alt: "Youth football development",
    category: "competitions",
    type: "image"
  },
  {
    id: 10,
    src: '/images/baco.jpg',
    alt: "Basketball skills workshop",
    category: "bootcamps",
    type: "image"
  },
  {
    id: 11,
    src: '/images/girls.jpg',
    alt: "Volleyball tournament",
    category: "events",
    type: "image"
  },
  {
    id: 12,
    src: '/images/outreach.jpg',
    alt: "Swimming competition",
    category: "competitions",
    type: "image"
  },
  {
    id: 13,
    src: '/images/referee.jpg',
    alt: "Rugby training camp",
    category: "bootcamps",
    type: "image"
  },
  {
    id: 14,
    src: '/images/spectators.jpg',
    alt: "Athletics training",
    category: "events",
    type: "image"
  },
  {
    id: 15,
    src: '/images/rewarding.jpg',
    alt: "Handball competition",
    category: "competitions",
    type: "image"
  },
  {
    id: 16,
    src: '/images/trophy.jpg',
    alt: "Cycling training",
    category: "bootcamps",
    type: "image"
  }
]

// Sample video data with sports-related content
const galleryVideos = [
  {
    id: 101,
    src: "/images/2l8a6110-enhanced-nr_53709608025_original.mp4",
    alt: "Football training video",
    category: "bootcamps",
    type: "video",
    duration: "3:45",
    title: "Advanced Football Techniques"
  },
  {
    id: 102,
    src: "/images/basket ball.mp4",
    alt: "Basketball championship highlights",
    category: "events",
    type: "video",
    duration: "5:20",
    title: "Basketball Championship Finals"
  },
  {
    id: 103,
    src: "/images/volley.jpeg",
    alt: "Volleyball skills tutorial",
    category: "competitions",
    type: "video",
    duration: "4:15",
    title: "Volleyball Skills Masterclass"
  },
  {
    id: 104,
    src: "/images/swimming.jpeg",
    alt: "Swimming competition highlights",
    category: "bootcamps",
    type: "video",
    duration: "6:30",
    title: "Swimming Training Session"
  },

  {
    id: 106,
    src: "/images/athletics.jpeg",
    alt: "Athletics training video",
    category: "competitions",
    type: "video",
    duration: "4:50",
    title: "Athletics Training Program"
  },
  {
    id: 107,
    src: "/images/handball.jpeg",
    alt: "Handball tournament highlights",
    category: "bootcamps",
    type: "video",
    duration: "5:15",
    title: "Handball Tournament Highlights"
  },
  {
    id: 108,
    src: "/images/riding.jpeg",
    alt: "Cycling race highlights",
    category: "events",
    type: "video",
    duration: "7:20",
    title: "Cycling Race Highlights"
  },
  {
    id: 109,
    src: "/images/football.png",
    alt: "Youth football development video",
    category: "competitions",
    type: "video",
    duration: "3:30",
    title: "Youth Football Development"
  },
  {
    id: 110,
    src: "/images/basket ball.png",
    alt: "Basketball workshop video",
    category: "bootcamps",
    type: "video",
    duration: "4:45",
    title: "Basketball Skills Workshop"
  },
  {
    id: 111,
    src: "/images/volley.jpeg",
    alt: "Volleyball championship video",
    category: "events",
    type: "video",
    duration: "6:10",
    title: "Volleyball Championship"
  },
  {
    id: 112,
    src: "/images/swimming.jpeg",
    alt: "Swimming workshop video",
    category: "competitions",
    type: "video",
    duration: "5:25",
    title: "Swimming Workshop"
  }
]

const GalleryPage = () => {
  const [activeContentType, setActiveContentType] = useState('images');
  const [activeCategory, setActiveCategory] = useState('bootcamps');

  // Combine images and videos
  const allGalleryItems = [...galleryImages, ...galleryVideos];

  // Filter based on content type and category
  const filteredItems = allGalleryItems.filter(item => {
    const categoryMatch = activeCategory === 'all' || item.category === activeCategory;
    const typeMatch = activeContentType === 'all' || 
      (activeContentType === 'images' && item.type === 'image') ||
      (activeContentType === 'videos' && item.type === 'video');
    return categoryMatch && typeMatch;
  });

  return (
    <div className="min-h-screen bg-white">
   
      <div className="px-4 md:px-7 py-6 md:py-10">
        <div className="max-w-7xl mx-auto">
          {/* Title and Progress Bar */}
          <div className="mb-6 sm:mb-12 flex items-center">
            <h2 className="text-3xl font-bold text-black whitespace-nowrap">
              Gallery
            </h2>
            <div className="flex items-center ml-4 w-1/3 sm:w-auto overflow-hidden">
              <div className="bg-blue-500 h-2 mt-5 ml-4 w-3/4 sm:w-[1250px] max-w-full rounded-r-full" />
              <img
                src="/images/tear.png"
                alt="tear"
                className="h-14 mt-[18px] relative -left-2"
              />
            </div>
          </div>

          {/* Content Type Navigation */}
          <div className="flex flex-wrap justify-center gap-4 md:gap-8 mb-6 md:mb-8">
            {['all', 'images', 'videos'].map((type) => (
              <button
                key={type}
                onClick={() => setActiveContentType(type)}
                className={`text-base md:text-lg font-medium transition-colors duration-200 cursor-pointer ${
                  activeContentType === type 
                    ? 'text-blue-600 border-b-2 border-blue-600' 
                    : 'text-gray-600 hover:text-gray-900'
                }`}
              >
                {type.charAt(0).toUpperCase() + type.slice(1)}
              </button>
            ))}
          </div>

          {/* Category Browsing Section */}
          <div className="flex flex-wrap justify-center gap-2 md:gap-4 mb-8">
            {['events', 'bootcamps', 'competitions'].map((category) => (
              <button
                key={category}
                onClick={() => setActiveCategory(category)}
                className={`px-3 md:px-6 py-2 rounded-lg text-sm md:text-base font-medium transition-colors duration-200 cursor-pointer ${
                  activeCategory === category
                    ? 'bg-blue-500 text-white'
                    : 'bg-white text-blue-500 border border-blue-500 hover:bg-blue-50'
                }`}
              >
                {category.charAt(0).toUpperCase() + category.slice(1)}
              </button>
            ))}
          </div>

          {/* Content Grid */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4 md:gap-6">
            {filteredItems.map((item) => (
              <div key={item.id} className="group cursor-pointer">
                <div className="relative w-full h-40 sm:h-48 overflow-hidden bg-gray-100 rounded-lg">
                  <img
                    src={item.src}
                    alt={item.alt}
                    className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-105"
                  />
                  
                  {/* Video overlay for videos */}
                  {item.type === 'video' && (
                    <div className="absolute inset-0 bg-black bg-opacity-40 flex items-center justify-center">
                      <div className="bg-white bg-opacity-90 rounded-full p-2 md:p-3">
                        <svg className="w-4 h-4 md:w-6 md:h-6 text-gray-800" fill="currentColor" viewBox="0 0 24 24">
                          <path d="M8 5v14l11-7z"/>
                        </svg>
                      </div>
                    </div>
                  )}
                  
                  {/* Video duration badge */}
                  {item.type === 'video' && (
                    <div className="absolute top-2 right-2 bg-black bg-opacity-75 text-white text-xs px-2 py-1 rounded">
                      {item.duration}
                    </div>
                  )}
                </div>
                
                {/* Video title for videos */}
                {item.type === 'video' && (
                  <div className="mt-2">
                    <h3 className="text-xs md:text-sm font-medium text-gray-900 line-clamp-2">
                      {item.title}
                    </h3>
                  </div>
                )}
              </div>
            ))}
          </div>
        </div>
      </div>
      <Footer />
    </div>
  )
}

export default GalleryPage
