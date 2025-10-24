
import React from "react";

const TrendingNews = () => {
  return (
    <div className="h-[90vh] w-full bg-white flex flex-col px-4 sm:px-6 py-4">


      
      {/* Title with underline and blue oval */}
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

      
      {/* Content Section */}
      <div className="flex flex-col md:flex-row gap-4 sm:gap-6 flex-1 overflow-hidden">
        {/* Left - Featured News */}
        <div className="w-full md:w-2/3 relative rounded-lg overflow-hidden shadow-md">
          <img
            src="/images/girls.png"
            alt="Empowering Girls' Power In Basketball"
            className="w-full h-full object-cover"
          />
          <div className="absolute top-0 left-0 w-full h-full bg-black bg-opacity-40 p-4 flex flex-col justify-end text-white">
            <span className="absolute top-4 left-4 bg-transparent border text-xs px-5 py-3 inline-block rounded w-fit">
              Basketball
              
            </span>
            <span className="text-xs mt-auto">LDK - 03 June 2023</span>
            <h3 className="text-2xl font-semibold mt-1">
              Empowering Girls' Power In Basketball.
            </h3>
          </div>
        </div>

        {/* Right - Sidebar News */}
        <div className="w-full md:w-1/3 flex flex-col justify-between overflow-y-auto space-y-4 sm:space-y-6 max-h-full">
          {["/images/1.jpg", "/images/2.jpg", "/images/3.jpg"].map((src, i) => (
            <div key={i} className="flex gap-2">
              <img
                src={src}
                alt="News Thumbnail"
                className="w-28 sm:w-48 h-24 sm:h-36 object-cover rounded-md"
              />
              <div className="ml-2 sm:ml-3">
                <span className="text-sm text-gray-500">ISONGA - 03 June 2023</span>
                <h4 className="text-lg font-semibold leading-tight">
                  Transforming Lives And Building Confidence.
                </h4>
                <p className="text-sm text-gray-600 line-clamp-2">
                  With the support of Facebook, ISONGA has revitalized 37
                  playgrounds, identified 990 student athletes and trained 27
                  coaches.
                </p>
              </div>
            </div>
          ))}
          <div className="flex justify-center">
            <button
            onClick={() =>
              window.location.href ='/trending'
            }
            className="bg-blue-600 text-white py-2 px-6 rounded-md mt-2 sm:mt-4 hover:bg-blue-700 transition w-full sm:w-1/2">
              See More
            </button>
          </div>
        </div>
        
      </div>
      <div className="flex items-center justify-between mt-10 w-full">
  <div className="h-0.5 bg-blue-300 w-[500px]"></div>
  <div className="h-0.5 bg-blue-300 w-[500px]"></div>
</div>
    </div>
  );
};

export default TrendingNews;
