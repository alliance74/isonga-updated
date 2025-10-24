import React, { useState } from 'react'

const categoriesData = [
  {
    name: 'FOOT BALL',
    img: '/images/c3.png',
    position: 'top',
  },
  {
    name: 'BASKET BALL',
    img: '/images/3.jpg',
    position: 'bottom',
  },
  {
    name: 'CYCLING',
    img: '/images/c2.png',
    position: 'top',
  },
  {
    name: 'VOLLEY BALL',
    img: '/images/c1.png',
    position: 'bottom',
  },
  {
    name: 'HAND BALL',
    img: '/images/c1.png',
    position: 'bottom',
  },
  {
    name: 'ATHLETICS',
    img: '/images/c1.png',
    position: 'bottom',
  },
]

export default function Categories() {
  const [currentPage, setCurrentPage] = useState(0);
  const cardsPerPage = 4;
  const totalPages = Math.ceil(categoriesData.length / cardsPerPage);

  const visibleCategories = categoriesData.slice(
    currentPage * cardsPerPage,
    (currentPage + 1) * cardsPerPage
  );

  const nextPage = () => {
    setCurrentPage((prev) => Math.min(prev + 1, totalPages - 1));
  };

  const prevPage = () => {
    setCurrentPage((prev) => Math.max(prev - 1, 0));
  };

  return (
    <div className='h-[90vh] w-full bg-white flex flex-col px-4 sm:px-6 py-4'>
      {/* Title with underline and blue oval */}
      <div className="mb-6 sm:mb-12 flex  items-center">
        <h2 className="text-3xl font-bold text-black whitespace-nowrap">
          Categories
        </h2>
        <div className="flex items-center ml-4 w-full sm:w-auto overflow-hidden">
          <div className="bg-blue-500 h-2 mt-5 ml-20 w-full sm:w-[1250px] max-w-full rounded-r-full" />
          <img
            src="/images/tear.png"
            alt="tear"
            className="h-14 mt-[18px] relative -left-2"
          />
        </div>
      </div>
      {/* Cards */}
      <div className="grid grid-cols-4 grid-rows-1 gap-6 mb-6" style={{ height: '70vh' }}>
        {visibleCategories.map((cat, idx) => (
          <div
            key={cat.name + idx}
            className="bg-white rounded-lg shadow-md flex flex-col h-full"
          >
            {(idx % 2 === 0) ? (
              <>
                <div
                  className="w-full flex justify-center"
                  style={{
                    background: 'rgba(235, 238, 243, 1)',
                    borderTopLeftRadius: 8,
                    borderTopRightRadius: 8,
                    marginBottom: '12px',
                  }}
                >
                  <span className="text-center font-bold text-lg text-blue-900 py-4 w-full">
                    {cat.name}
                  </span>
                </div>
                <div className="w-full flex-1 flex justify-center bg-white rounded-b-lg">
                  <img
                    src={cat.img}
                    alt={cat.name}
                    className="w-full h-full object-cover rounded-b-lg"
                  />
                </div>
              </>
            ) : (
              <>
                <div className="w-full flex-1 flex justify-center bg-white rounded-t-lg">
                  <img
                    src={cat.img}
                    alt={cat.name}
                    className="w-full h-full object-cover rounded-t-lg"
                  />
                </div>
                <div
                  className="w-full flex justify-center"
                  style={{
                    background: 'rgba(235, 238, 243, 1)',
                    borderBottomLeftRadius: 8,
                    borderBottomRightRadius: 8,
                    marginTop: '12px',
                  }}
                >
                  <span className="text-center font-bold text-lg text-blue-900 py-4 w-full">
                    {cat.name}
                  </span>
                </div>
              </>
            )}
          </div>
        ))}
      </div>
      {/* Navigation Buttons */}
      <div className="flex justify-between">
        <button 
          onClick={prevPage} 
          disabled={currentPage === 0}
          className="bg-blue-500 text-white px-6 py-2 rounded"
        >
          Previous
        </button>
        <button 
          onClick={nextPage} 
          disabled={currentPage === totalPages - 1}
          className="bg-blue-500 text-white px-6 py-2 rounded"
        >
          Next
        </button>
      </div>
        <div className="flex items-center justify-between mt-10 w-full">
  <div className="h-1/3 bg-blue-300 w-[500px]"></div>
  <div className="h-0.5 bg-blue-300 w-[500px]"></div>
</div>
    </div>
  )
}
