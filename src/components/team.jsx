import React, { useState } from 'react'

const teamData = [
  {
    img: '/images/h.png',
    name: 'Dr. Clairon Niyonsenga',
    title: 'The founder and initiator of the Isonga program.'
  },
  {
    img: '/images/h.png',
    name: 'Dr. Clairon Niyonsenga',
    title: 'The founder and initiator of the Isonga program.'
  },
  {
    img: '/images/h.png',
    name: 'Dr. Clairon Niyonsenga',
    title: 'The founder and initiator of the Isonga program.'
  }
]

function Team() {
  const [current, setCurrent] = useState(0)

  return (
    <div className="px-4">
      <div className="mb-6 sm:mb-12 flex mt-10 items-center">
        <h2 className="text-3xl font-bold text-black whitespace-nowrap">
          Our Team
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

      <div className="flex mb-8 justify-center">
        {/* First Block */}
        <div className="w-[400px]">
          <div className="h-[30vh] bg-white">
            <img
              src={teamData[0].img}
              alt={teamData[0].name}
              className="w-full h-full object-cover"
            />
          </div>
          <div className="h-[30vh] bg-white border border-gray-100 shadow-sm p-8 flex flex-col items-center justify-center">
            <h3 className="text-xl font-semibold">{teamData[0].name}</h3>
            <div className="w-12 h-0.5 bg-blue-500 my-3"></div>
            <p className="text-gray-600 text-center">{teamData[0].title}</p>
          </div>
        </div>

        {/* Second Block */}
        <div className="w-[400px]">
          <div className="h-[30vh] bg-white border border-gray-100 shadow-sm p-8 flex flex-col items-center justify-center">
            <h3 className="text-xl font-semibold">{teamData[1].name}</h3>
            <div className="w-12 h-0.5 bg-blue-500 my-3"></div>
            <p className="text-gray-600 text-center">{teamData[1].title}</p>
          </div>
          <div className="h-[30vh] bg-white">
            <img
              src={teamData[1].img}
              alt={teamData[1].name}
              className="w-full h-full object-cover"
            />
          </div>
        </div>

        {/* Third Block */}
        <div className="w-[400px]">
          <div className="h-[30vh] bg-white">
            <img
              src={teamData[2].img}
              alt={teamData[2].name}
              className="w-full h-full object-cover"
            />
          </div>
          <div className="h-[30vh] bg-white border border-gray-100 shadow-sm p-8 flex flex-col items-center justify-center">
            <h3 className="text-xl font-semibold">{teamData[2].name}</h3>
            <div className="w-12 h-0.5 bg-blue-500 my-3"></div>
            <p className="text-gray-600 text-center">{teamData[2].title}</p>
          </div>
        </div>
      </div>

      <div className="flex justify-center mb-8">
        <button
        onClick={() => window.location.href = '/about'}
        className="bg-blue-500 text-white px-8 py-2 rounded-md flex items-center">
          Meet The Whole Isonga Team
        
         
        </button>
        
           <img 
           onClick={() => window.location.href = '/about'}
           src="/images/a.png" className='h-10 ml-4' alt="aroow" />
      </div>

      <div className="flex items-center justify-center space-x-2 mb-4">
        <div className="h-2 w-8 bg-blue-500 rounded-full"></div>
        <div className="h-2 w-2 bg-gray-300 rounded-full"></div>
        <div className="h-2 w-2 bg-gray-300 rounded-full"></div>
      </div>
    </div>
  )
}

export default Team