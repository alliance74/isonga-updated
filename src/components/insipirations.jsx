import React, { useState } from 'react'

const inspirationsData = [
  {
    img: '/images/2l8a6110-enhanced-nr_53709608025_o.jpg',
    text: `“Dedication and teamwork are the keys to achieving greatness in sports. Every day on the field is a new opportunity to grow stronger and inspire others. The journey is just as important as the destination, and every effort counts toward our dreams. 
I have learned that supporting each other leads to greater achievements. 
Together, we overcome challenges and celebrate our victories as one team.”\n\n— Sandrine, Football Player`,
  },
  {
    img: '/images/2l8a6106-enhanced-nr_53709179466_o.jpg',
    text: `“Sports teach us discipline, resilience, and the power of never giving up. Each challenge is a step closer to our dreams. Through every setback, we learn to rise stronger and more determined than before. 
The lessons I gain from the court help me in all areas of life. 
I am grateful for the friendships and memories made through basketball.”\n\n— Eric, Basketball Captain`,
  },
  {
    img: '/images/2l8a6112-enhanced-nr_53709504129_o.jpg',
    text: `“The friendships built through sports last a lifetime. Together, we celebrate victories and learn from defeats. Our shared experiences on the field create bonds that go beyond the game. 
Sports have taught me the value of trust and communication. 
Every match is a new story we write together as a team.”\n\n— Alice, Volleyball Team`,
  },
  {
    img: '/images/2l8a6115-enhanced-nr_53708262057_o.jpg',
    text: `“Every race, every match, every practice is a chance to become a better version of ourselves. Growth comes from pushing our limits and believing in our potential. I am grateful for every opportunity to compete and learn. 
The support from my teammates motivates me to keep going. 
Sports have shown me that hard work truly pays off.”\n\n— Jean, Track Athlete`,
  },
  {
    img: '/images/2l8a6122-enhanced-nr_53709179351_o.jpg',
    text: `“Sports unite us beyond backgrounds and differences. On the field, we are one team, one family. Our diversity is our strength, and together we achieve more. 
I have learned to respect and support everyone, no matter where they come from. 
Being part of this team has changed my perspective on life.”\n\n— Chantal, Handball Player`,
  },
  {
    img: '/images/2l8a6124-enhanced-nr_53709386588_o.jpg',
    text: `“With passion and perseverance, there are no limits to what we can achieve in sports and in life. Every day is a new opportunity to inspire and be inspired. I am proud to be part of this journey. 
Cycling has taught me to never give up, even when the road gets tough. 
I hope to encourage others to follow their dreams too.”\n\n— Bosco, Cyclist`,
  },
]

export default function Inspirations() {
  const [current, setCurrent] = useState(0)

  return (
    <div>
      <div className="mb-6 sm:mb-12 ml-5 flex mt-16  items-center">
        <h2 className="text-3xl font-bold text-black whitespace-nowrap">
          Inspirations
        </h2>
        <div className="flex items-center ml-4 w-full sm:w-auto overflow-hidden">
          <div className="bg-blue-500 h-2 mt-5 ml-12 w-full sm:w-[1250px] max-w-full rounded-r-full" />
          <img
            src="/images/tear.png"
            alt="tear"
            className="h-14 mt-[18px] relative -left-2"
          />
        </div>
      </div>

      <div className="flex flex-col items-center relative">
        <div className="w-[1300px] rounded-xl overflow-hidden bg-gray-100 mb-2 border-4 border-blue-200">
          <div className="relative w-full h-[80vh]">
            <img
              src={inspirationsData[current].img}
              alt="inspiration"
              className="w-full h-75vh object-cover"
            />
            <div className="absolute bottom-0 left-0 w-full bg-black bg-opacity-60 text-white p-4 text-xl whitespace-pre-line">
              {inspirationsData[current].text}
            </div>
            {/* Pagination at right bottom */}
            <div className="absolute right-6 bottom-6 flex items-center space-x-2 bg-[#f6f8fa] px-6 py-3 rounded-lg border border-blue-200 shadow">
              <button
                className={`w-10 h-10 flex items-center justify-center rounded bg-gray-200 text-gray-400 text-xl font-bold`}
                disabled={current === 0}
                onClick={() => setCurrent((c) => Math.max(0, c - 1))}
              >
                &larr;
              </button>
              {inspirationsData.map((_, idx) => (
                <button
                  key={idx}
                  className={`w-8 h-8 flex items-center justify-center rounded-full mx-1 text-lg font-semibold ${
                    current === idx
                      ? 'bg-blue-500 text-white'
                      : 'bg-transparent text-gray-600'
                  }`}
                  onClick={() => setCurrent(idx)}
                >
                  {idx + 1}
                </button>
              ))}
              <button
                className={`w-10 h-10 flex items-center justify-center rounded bg-blue-500 text-white text-xl font-bold`}
                disabled={current === inspirationsData.length - 1}
                onClick={() => setCurrent((c) => Math.min(inspirationsData.length - 1, c + 1))}
              >
                &rarr;
              </button>
            </div>
          </div>
        </div>
        <button className="bg-blue-500 text-white px-8 py-2 rounded mb-4">See More</button>
      </div>
      
      <div className="flex items-center justify-between mr-10 ml-10 mt-6">
        <div className="h-0.5 bg-blue-300 w-[600px]"></div>
        <div className="h-0.5 bg-blue-300 w-[600px]"></div>
      </div>
      
    </div>
  )
}
