export default function StatSkeleton() {
    return (
      <div className="flex flex-row items-center justify-start gap-x-4 animate-pulse">
        {/* Circle / Pulse indicator */}
        <div className="bg-gray-300 rounded-full w-9 h-9 relative">
          <div className="absolute w-3 h-3 bg-gray-400 rounded-full top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2"></div>
        </div>
  
        {/* Text content */}
        <div className="flex flex-col items-start justify-center flex-1 gap-y-1">
          {/* Title placeholder */}
          <div className="bg-gray-300 rounded w-32 h-6"></div>
  
          {/* Description placeholder */}
          <div className="bg-gray-200 rounded w-40 h-4"></div>
  
          {/* Detail placeholder */}
          <div className="bg-gray-200 rounded w-36 h-4 mt-1"></div>
        </div>
      </div>
    );
  }
  