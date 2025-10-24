import React, { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import Navbar from '../components/navbar'
import Footer from '../components/footer'


const newsCards = [
  {
    id: 1,
    image: '/images/2l8a6103-enhanced-nr_53709386758_o.jpg',
    date: "May 29, 2025",
    title: "Empowering athletes through ISONGA program",
    description: "The ISONGA program continues to make significant strides in developing young athletic talent across Rwanda...",
    author: {
      name: "Kanesa Lane",
      role: "Sports Journalist", 
      avatar: '/images/2l8a6242-enhanced-nr_53709385628_o.jpg'
    }
  },
  {
    id: 2,
    image: '/images/2l8a6242-enhanced-nr_53709385628_o.jpg',
    date: "May 25, 2025",
    title: "Young referee breaks barriers in women's football",
    description: "Sandra Musoni, a 12-year-old referee for the women's football finals...",
    author: {
      name: "Marie Uwimana",
      role: "Sports Reporter",
      avatar: '/images/2l8a6242-enhanced-nr_53709385628_o.jpg'
    }
  },
  {
    id: 3,
    image: '/images/girls.png',
    date: "May 20, 2025",
    title: "Sonia Abizera qualifies for elite running status",
    description: "Sonia Abizera, the women's 100-meter winner...",
    author: {
      name: "Jean Pierre",
      role: "Athletics Correspondent",
      avatar: '/images/2l8a6242-enhanced-nr_53709385628_o.jpg'
    }
  }
]

const eventCards = [
  {
    id: 1,
    date: "May, 29, 2025",
    title: "Annual Sports Excellence Awards Ceremony",
    description: "The annual sports excellence awards ceremony brought together...",
    image: '/images/2l8a6103-enhanced-nr_53709386758_o.jpg'
  },
  {
    id: 2,
    date: "May, 28, 2025",
    title: "Youth Leadership Training Workshop",
    description: "A comprehensive workshop focused on developing leadership skills...",
    image: '/images/2l8a6242-enhanced-nr_53709385628_o.jpg'
  },
  {
    id: 3,
    date: "May, 27, 2025",
    title: "Community Sports Outreach Program",
    description: "ISONGA program launched its community outreach initiative...",
    image: '/images/good.jpg'
  }
]

const competitionCards = [
  {
    id: 1,
    title: "Inter-School Football Championship",
    description: "The annual inter-school football championship saw record participation...",
    program: "Isonga Program",
    date: "May, 29, 2025",
    image: '/images/2l8a6103-enhanced-nr_53709386758_o.jpg'
  },
  {
    id: 2,
    title: "Athletics Track and Field Meet",
    description: "Young athletes showcased their speed and endurance...",
    program: "Isonga Program",
    date: "May, 28, 2025",
    image: '/images/2l8a6242-enhanced-nr_53709385628_o.jpg'
  },
  {
    id: 3,
    title: "Basketball Skills Development Tournament",
    description: "A specialized tournament focused on developing basketball fundamentals...",
    program: "Isonga Program",
    date: "May, 27, 2025",
    image: '/images/good.jpg',
  }
]

const upcomingCompetitions = [
  {
    id: 1,
    title: "Regional Swimming Championship",
    date: "June, 15, 2025",
    location: "Kigali Aquatic Center"
  },
  {
    id: 2,
    title: "National Volleyball Tournament",
    date: "June, 22, 2025",
    location: "Amahoro Stadium"
  },
  {
    id: 3,
    title: "Youth Tennis Open Championship",
    date: "July, 5, 2025",
    location: "Kigali Tennis Club"
  },
  {
    id: 4,
    title: "Cross Country Running Event",
    date: "July, 12, 2025",
    location: "Nyungwe Forest Park"
  }
]

export default function Trending() {
  const navigate = useNavigate()
  const [activeFilter, setActiveFilter] = useState('All')
  const [filteredNews, setFilteredNews] = useState(newsCards)

  const handleFilterClick = (filter) => {
    setActiveFilter(filter)
    
    // Filter news based on the selected category
    switch(filter) {
      case 'Events':
        setFilteredNews(newsCards.filter(card => 
          card.title.toLowerCase().includes('event') || 
          card.description.toLowerCase().includes('event') ||
          card.author.role.toLowerCase().includes('event')
        ))
        break
      case 'Bootcamps':
        setFilteredNews(newsCards.filter(card => 
          card.title.toLowerCase().includes('bootcamp') || 
          card.description.toLowerCase().includes('bootcamp') ||
          card.author.role.toLowerCase().includes('bootcamp')
        ))
        break
      case 'Competitions':
        setFilteredNews(newsCards.filter(card => 
          card.title.toLowerCase().match(/(championship|competition|tournament)/) || 
          card.description.toLowerCase().match(/(championship|competition|tournament)/) ||
          card.author.role.toLowerCase().match(/(championship|competition|tournament)/)
        ))
        break
      default: // 'All'
        setFilteredNews(newsCards)
    }
  }

  const handleNewsClick = (newsId) => {
    // Store selected news in local storage or state management
    const selectedNews = newsCards.find(card => card.id === newsId)
    localStorage.setItem('selectedNewsCard', JSON.stringify(selectedNews))
    // Navigate to the article page
    navigate(`/trending/${newsId}`)
  }

  return (
    <div className="min-h-screen bg-white relative">
  
      {/* Trending News Section */}
      <div className="px-4 md:px-7 pb-6 pt-6 md:pt-10">
        {/* Trending News Header */}
         <div className="mb-6 sm:mb-12 flex  items-center">
        <h2 className="text-3xl font-bold text-black whitespace-nowrap">
          Trending news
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
        {/* Category Filters */}
        <div className="flex flex-wrap justify-center md:justify-end gap-2 md:gap-4 mb-8">
          {['All', 'Events', 'Bootcamps', 'Competitions'].map((filter) => (
            <button
              key={filter}
              onClick={() => handleFilterClick(filter)}
              className={`px-3 md:px-6 py-2 rounded-lg text-sm md:text-base font-medium transition-colors duration-200 cursor-pointer ${
                activeFilter === filter
                  ? 'bg-blue-500 text-white'
                  : 'border border-blue-500 text-blue-500 hover:bg-blue-50'
              }`}
            >
              {filter}
            </button>
          ))}
        </div>

        

      {/* Content based on active filter */}
      {activeFilter === 'All' && (
        <div className="space-y-12">
          {/* Latest News Preview */}
          <div>
            <div className="mb-4 md:mb-6">
              <h2 className="text-xl md:text-2xl font-semibold text-blue-500 border-b-2 border-blue-500 pb-1 inline-block">
                Latest News
              </h2>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {newsCards.slice(0, 3).map((card) => (
                <div 
                  key={card.id} 
                  className="border border-gray-200 rounded-lg p-4 hover:shadow-md transition-shadow cursor-pointer"
                  onClick={() => handleNewsClick(card.id)}
                >
                  <div className="h-48 bg-gray-200 rounded-lg mb-3 overflow-hidden">
                    <img src={card.image} alt="" className="w-full h-full object-cover" />
                  </div>
                  <h3 className="font-bold text-gray-900 mb-2">{card.title}</h3>
                  <p className="text-sm text-gray-600 line-clamp-2 mb-3">{card.description}</p>
                  <button className="text-blue-500 text-sm font-medium">Read More →</button>
                </div>
              ))}
            </div>
          </div>

          {/* Recent Events & Activities Preview */}
          <div>
            <div className="mb-4 md:mb-6">
              <h2 className="text-xl md:text-2xl font-semibold text-blue-500 border-b-2 border-blue-500 pb-1 inline-block">
                Recent Events & Activities
              </h2>
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
              {eventCards.slice(0, 3).map((card) => (
                <div key={card.id} className="bg-white rounded-lg shadow-sm overflow-hidden border border-gray-200 hover:shadow-md transition-shadow">
                  <div className="h-48 bg-gray-200">
                    <img src={card.image} alt="" className="w-full h-full object-cover" />
                  </div>
                  <div className="p-4">
                    <h3 className="font-bold text-gray-900 mb-2">{card.title}</h3>
                    <p className="text-sm text-gray-600 line-clamp-2 mb-3">{card.description}</p>
                    <div className="flex justify-between items-center text-sm">
                      <span className="text-gray-500">{card.location}</span>
                      <button className="text-blue-500 hover:underline">
                        View Details
                      </button>
                    </div>
                  </div>
                </div>
              ))}
            </div>
            <div className="mt-4 text-right">
              <button 
                onClick={() => handleFilterClick('Events')}
                className="text-blue-500 hover:underline font-medium"
              >
                View All Events →
              </button>
            </div>
          </div>

          {/* Recent Competitions Preview */}
          <div>
            <div className="mb-4 md:mb-6">
              <h2 className="text-xl md:text-2xl font-semibold text-blue-500 border-b-2 border-blue-500 pb-1 inline-block">
                Recent Competitions
              </h2>
            </div>
            <div className="grid grid-cols-1 gap-6">
              {competitionCards.slice(0, 2).map((card) => (
                <div key={card.id} className="border border-gray-200 rounded-lg p-4 hover:shadow-md transition-shadow">
                  <div className="flex flex-col md:flex-row gap-4">
                    <div className="w-full md:w-40 h-32 bg-gray-200 rounded-lg overflow-hidden flex-shrink-0">
                      <img src={card.image} alt="" className="w-full h-full object-cover" />
                    </div>
                    <div className="flex-1">
                      <h3 className="font-bold text-gray-900 mb-2">{card.title}</h3>
                      <p className="text-sm text-gray-600 line-clamp-2 mb-2">{card.description}</p>
                      <div className="flex flex-wrap justify-between items-center text-sm text-gray-500">
                        <span className="font-medium">{card.program}</span>
                        <span>{card.date}</span>
                      </div>
                    </div>
                  </div>
                </div>
              ))}
            </div>
            <div className="mt-4 text-right">
              <button 
                onClick={() => handleFilterClick('Competitions')}
                className="text-blue-500 hover:underline font-medium"
              >
                View All Competitions →
              </button>
            </div>
          </div>
        </div>
      )}

      {activeFilter === 'Events' && (
        <div className="px-4 md:px-7 pb-6">
          <div className="mb-6 md:mb-8">
            <h2 className="text-2xl md:text-3xl font-bold text-gray-900">Events & Activities</h2>
            <p className="text-gray-600 mt-2">Discover our latest events and activities for athletes and sports enthusiasts</p>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {eventCards.map((card) => (
              <div key={card.id} className="bg-white rounded-lg shadow-sm overflow-hidden border border-gray-200 hover:shadow-md transition-shadow">
                <div className="relative h-60">
                  <img 
                    src={card.image} 
                    alt="" 
                    className="w-full h-full object-cover" 
                  />
                  <div className="absolute bottom-2 right-2 bg-white/90 px-2 py-1 rounded text-xs">
                    {card.date}
                  </div>
                </div>
                <div className="p-4">
                  <h3 className="text-lg font-bold text-gray-900 mb-2">{card.title}</h3>
                  <p className="text-gray-600 mb-4">{card.description}</p>
                  <div className="flex justify-between items-center">
                    <span className="text-sm text-gray-500">{card.location}</span>
                    <button className="text-blue-500 hover:underline">
                      Read More
                    </button>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      {activeFilter === 'Competitions' && (
        <div className="px-4 md:px-7 pb-6">
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
            {/* Main Competitions Section */}
            <div className="lg:col-span-2">
              <div className="mb-6">
                <h2 className="text-2xl md:text-3xl font-bold text-gray-900 mb-2">Competitions</h2>
                <p className="text-gray-600">Explore our latest competitions and challenges for athletes of all levels</p>
              </div>
              
              <div className="space-y-6">
                {competitionCards.map((card) => (
                  <div key={card.id} className="border border-gray-200 rounded-lg p-4 hover:shadow-md transition-shadow">
                    <div className="flex flex-col md:flex-row gap-6">
                      <div className="w-full md:w-60 h-48 bg-gray-200 rounded-lg overflow-hidden flex-shrink-0">
                        <img 
                          src={card.image} 
                          alt="" 
                          className="w-full h-full object-cover" 
                        />
                      </div>
                      <div className="flex-1">
                        <h3 className="text-xl font-bold text-gray-900 mb-2">{card.title}</h3>
                        <p className="text-gray-600 mb-4">{card.description}</p>
                        <div className="flex flex-col sm:flex-row sm:items-center justify-between text-sm text-gray-500">
                          <span className="font-medium">{card.program}</span>
                          <span>{card.date}</span>
                        </div>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Upcoming Competitions Sidebar */}
            <div className="lg:border-l lg:pl-6">
              <div className="sticky top-6">
                <h3 className="text-xl font-semibold text-blue-500 border-b border-blue-200 pb-2 mb-6">
                  Upcoming Competitions
                </h3>
                <div className="space-y-6">
                  {upcomingCompetitions.map((competition) => (
                    <div key={competition.id} className="flex items-start space-x-4">
                      <div className="w-10 h-10 bg-blue-100 rounded-full flex items-center justify-center flex-shrink-0 mt-1">
                        <span className="text-blue-600 font-medium">{competition.id}</span>
                      </div>
                      <div>
                        <h4 className="font-medium text-gray-900">{competition.title}</h4>
                        <div className="mt-1 flex items-center space-x-2 text-sm text-gray-500">
                          <svg className="w-4 h-4 text-blue-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z" />
                          </svg>
                          <span>{competition.date}</span>
                          <svg className="w-4 h-4 text-blue-500 ml-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
                          </svg>
                          <span>{competition.location}</span>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      )}

      {activeFilter === 'Bootcamps' && (
        <div className="text-center py-16">
          <div className="max-w-md mx-auto">
            <svg className="mx-auto h-16 w-16 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
            </svg>
            <h3 className="mt-4 text-lg font-medium text-gray-900">No bootcamps available</h3>
            <p className="mt-2 text-gray-500">We don't have any bootcamps scheduled at the moment. Please check back later.</p>
          </div>
        </div>
      )}
      
    </div>
    </div>
  )
}







