import React from 'react'

export default function SpecialEvents() {
  return (
    <div>
      <div className="mb-6 sm:mb-12 ml-5 flex mt-28  items-center">
        <h2 className="text-3xl font-bold text-black whitespace-nowrap">
          Special Events
        </h2>
        <div className="flex  items-center ml-4 w-full sm:w-auto overflow-hidden">
          <div className="bg-blue-500 h-2 mt-5 ml-12 w-full sm:w-[1250px] max-w-full rounded-r-full" />
          <img
            src="/images/tear.png"
            alt="tear"
            className="h-14 mt-[18px] relative -left-2"
          />
        </div>
      </div>

      <div className="flex flex-col items-center">
        <div className=" md:w-[180vh] w-80  h-96 md:h-full rounded-xl overflow-hidden bg-black mb-6">
          <iframe
            width="100%"
            height="600"
            src="https://www.youtube.com/embed/rAVjmroJms0"
            title="Isonga Camp"
            frameBorder="0"
            allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
            allowFullScreen
          ></iframe>
        </div>
        <button  onClick={() => window.open("https://www.youtube.com/@RwandaSportsOfficial", "_blank")} className="bg-blue-500 text-white px-8 py-2 rounded mb-4 oncl">See More</button>
      </div>
      <div className="flex items-center justify-between mr-10 ml-10 mt-6">
  <div className="h-0.5 bg-blue-300 w-[600px]"></div>
  <div className="h-0.5 bg-blue-300 w-[600px]"></div>
</div>
    </div>
  )
}
