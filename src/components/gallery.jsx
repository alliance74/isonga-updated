import React from 'react'

export default function Gallery() {
  const images = [
    '/images/2l8a6110-enhanced-nr_53709608025_o.jpg',
    '/images/2l8a6106-enhanced-nr_53709179466_o.jpg',
    '/images/2l8a6112-enhanced-nr_53709504129_o.jpg',
    '/images/2l8a6115-enhanced-nr_53708262057_o.jpg',
   
  ]

  return (
    <div>
      <div className="mb-6 sm:mb-12 ml-5 flex mt-12 items-center">
        <h2 className="text-3xl font-bold text-black whitespace-nowrap">
          Gallery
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

      {/* Gallery Grid */}
      <div className="px-4 mb-8">
        <div className="grid grid-cols-4 gap-4">
          {images.map((image, index) => (
            <div key={index} className="relative h-48 overflow-hidden rounded-lg">
              <img
                src={image}
                alt={`Gallery image ${index + 1}`}
                className="w-full h-full object-cover hover:scale-110 transition-transform duration-300"
              />
            </div>
          ))}
        </div>
        <div className="flex justify-center mt-6">
          <button 
            onClick={() => window.location.href = '/gallery'} 
            className="bg-blue-500 text-white px-8 py-2 rounded"
          >
            Open Gallery
          </button>
        </div>
      </div>
        <div className="flex items-center justify-between mr-10 ml-10 mt-6">
  <div className="h-0.5 bg-blue-300 w-[600px]"></div>
  <div className="h-0.5 bg-blue-300 w-[600px]"></div>
</div>
    </div>
  )
}
