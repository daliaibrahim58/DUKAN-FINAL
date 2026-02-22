"use client";

import Image from "next/image";
import Link from "next/link";

const HomeCardsSection = () => {
  return (
    <div className="w-full h-full px-2 sm:px-0">
      <div className="flex flex-col gap-2 sm:gap-3 md:gap-4 lg:gap-6 h-full">
        {/* Countdown Deal Card */}
        <div className="bg-white rounded-lg sm:rounded-xl shadow-md overflow-hidden border border-gray-200 relative flex-1 min-h-[160px] sm:min-h-[180px] md:min-h-[200px] lg:min-h-[220px]">
          {/* Image that fits the div */}
          <div className="relative h-full w-full">
            <Image
              src="/flocally-assets/banner.png"
              alt="Professional Headphones"
              fill
              className="object-cover"
              priority
              sizes="(max-width: 640px) 100vw, (max-width: 768px) 100vw, (max-width: 1200px) 30vw, 25vw"
            />
          </div>
          
          {/* Responsive details overlay */}
          <div className="absolute inset-0 flex flex-col justify-between p-3 sm:p-4 md:p-5 lg:p-6">
            <div>
              <h3 className="text-sm sm:text-base md:text-lg lg:text-xl xl:text-2xl font-bold text-white leading-tight mb-2 sm:mb-3">
                Professional Headphones
              </h3>
              
              {/* Responsive countdown */}
              <div className="flex space-x-1.5 sm:space-x-2 md:space-x-3 lg:space-x-4">
                <div className="text-center">
                  <div className="text-xs sm:text-sm md:text-base lg:text-lg xl:text-xl font-bold text-black bg-white px-1 py-0.5 sm:px-1.5 sm:py-1 md:px-2 md:py-1.5 lg:px-2.5 lg:py-2 mb-1 rounded-md sm:rounded-lg">
                    02
                  </div>
                  <span className="block text-xs sm:text-sm md:text-sm lg:text-base text-white font-medium">Days</span>
                </div>
                <div className="text-center">
                  <div className="text-xs sm:text-sm md:text-base lg:text-lg xl:text-xl font-bold text-black bg-white px-1 py-0.5 sm:px-1.5 sm:py-1 md:px-2 md:py-1.5 lg:px-2.5 lg:py-2 mb-1 rounded-md sm:rounded-lg">
                    12
                  </div>
                  <span className="block text-xs sm:text-sm md:text-sm lg:text-base text-white font-medium">Hr</span>
                </div>
                <div className="text-center">
                  <div className="text-xs sm:text-sm md:text-base lg:text-lg xl:text-xl font-bold text-black bg-white px-1 py-0.5 sm:px-1.5 sm:py-1 md:px-2 md:py-1.5 lg:px-2.5 lg:py-2 mb-1 rounded-md sm:rounded-lg">
                    45
                  </div>
                  <span className="block text-xs sm:text-sm md:text-sm lg:text-base text-white font-medium">Min</span>
                </div>
                <div className="text-center">
                  <div className="text-xs sm:text-sm md:text-base lg:text-lg xl:text-xl font-bold text-black bg-white px-1 py-0.5 sm:px-1.5 sm:py-1 md:px-2 md:py-1.5 lg:px-2.5 lg:py-2 mb-1 rounded-md sm:rounded-lg">
                    30
                  </div>
                  <span className="block text-xs sm:text-sm md:text-sm lg:text-base text-white font-medium">Sec</span>
                </div>
              </div>
            </div>
            
            <Link
              href="#"
              className="block w-16 sm:w-20 md:w-24 lg:w-28 xl:w-32 py-1.5 sm:py-2 md:py-2.5 lg:py-3 bg-blue-950 hover:bg-blue-700 active:bg-blue-800 text-white text-center text-xs sm:text-sm md:text-base font-medium rounded-md sm:rounded-lg transition-colors duration-200"
            >
              Buy Now
            </Link>
          </div>
        </div>

        {/* Dual Sense and Camera Cards Row */}
        <div className="flex flex-col sm:flex-row gap-2 sm:gap-3 md:gap-4 lg:gap-6 flex-1">
          {/* Dual Sense Card */}
          <div className="flex-1 bg-white rounded-lg sm:rounded-xl shadow-md overflow-hidden border border-gray-200 relative min-h-[120px] sm:min-h-[140px] md:min-h-[160px] lg:min-h-[180px] xl:min-h-[200px]">
            {/* Image that fits the div */}
            <div className="relative h-full w-full">
              <Image
                src="/flocally-assets/hero-4.jpg"
                alt="Dual Sense Controller"
                fill
                className="object-cover"
                priority
                sizes="(max-width: 640px) 100vw, (max-width: 768px) 50vw, (max-width: 1200px) 15vw, 12vw"
              />
              <div className="absolute top-2 sm:top-3 left-2 sm:left-3 bg-red-500 text-white text-xs font-bold px-1.5 sm:px-2 py-0.5 sm:py-1 rounded-full shadow-sm">
                NEW
              </div>
            </div>
            
            {/* Responsive details overlay */}
            <div className="absolute inset-0 flex flex-col justify-end p-2 sm:p-3 md:p-4 lg:p-5 bg-gradient-to-t from-black/70 via-black/30 to-transparent">
              <div className="mb-2 sm:mb-3">
                <h3 className="text-xs sm:text-sm md:text-base lg:text-lg font-bold text-white leading-tight mb-1">
                  New Dual Sense
                </h3>
                <p className="text-white/80 text-xs sm:text-sm md:text-sm">
                  For PlayStation 5
                </p>
              </div>
              <Link
                href="#"
                className="inline-block w-full sm:w-3/4 md:w-2/3 lg:w-1/2 px-2 sm:px-3 md:px-4 py-1 sm:py-1.5 md:py-2 bg-white/90 hover:bg-white active:bg-gray-50 text-gray-900 text-xs sm:text-sm font-medium rounded-md sm:rounded-lg transition-colors duration-200 text-center"
              >
                View Details
              </Link>
            </div>
          </div>

          {/* Instant Camera Card */}
          <div className="flex-1 bg-white rounded-lg sm:rounded-xl shadow-md overflow-hidden border border-gray-200 relative min-h-[120px] sm:min-h-[140px] md:min-h-[160px] lg:min-h-[180px] xl:min-h-[200px]">
            {/* Image that fits the div */}
            <div className="relative h-full w-full">
              <Image
                src="/flocally-assets/alarm-1.jpg"
                alt="Instant Camera"
                fill
                className="object-cover"
                priority
                sizes="(max-width: 640px) 100vw, (max-width: 768px) 50vw, (max-width: 1200px) 15vw, 12vw"
              />
              <div className="absolute top-2 sm:top-3 left-2 sm:left-3 bg-green-500 text-white text-xs font-bold px-1.5 sm:px-2 py-0.5 sm:py-1 rounded-full shadow-sm">
                GIFT
              </div>
            </div>
            
            {/* Responsive details overlay */}
            <div className="absolute inset-0 flex flex-col justify-end p-2 sm:p-3 md:p-4 lg:p-5 bg-gradient-to-t from-black/70 via-black/30 to-transparent">
              <div className="mb-2 sm:mb-3">
                <h3 className="text-xs sm:text-sm md:text-base lg:text-lg font-bold text-white leading-tight mb-1">
                  Instant Cameras
                </h3>
                <p className="text-white/80 text-xs sm:text-sm md:text-sm">
                  Get photo paper as a gift
                </p>
              </div>
              <Link
                href="#"
                className="inline-block w-full sm:w-3/4 md:w-2/3 lg:w-1/2 px-2 sm:px-3 md:px-4 py-1 sm:py-1.5 md:py-2 bg-white/90 hover:bg-white active:bg-gray-50 text-gray-900 text-xs sm:text-sm font-medium rounded-md sm:rounded-lg transition-colors duration-200 text-center"
              >
                View Details
              </Link>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default HomeCardsSection;