// components/ui/SkeletonLoader.tsx
const skeletonStyles = `
  @keyframes shimmer {
    0% {
      background-position: -1000px 0;
    }
    100% {
      background-position: 1000px 0;
    }
  }
  
  .skeleton-shimmer {
    background: linear-gradient(90deg, #f3f4f6 25%, #e5e7eb 37%, #f3f4f6 63%);
    background-size: 1000px 100%;
    animation: shimmer 1.5s infinite ease-in-out;
  }
`;

interface SkeletonLoaderProps {
  viewMode: 'grid' | 'list';
}

export default function SkeletonLoader({ viewMode }: SkeletonLoaderProps) {
  const skeletonCount = 6;

  return (
    <>
      <style>{skeletonStyles}</style>
      <div
        className={`${
          viewMode === 'grid'
            ? 'grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6'
            : 'space-y-4'
        }`}
      >
        {Array.from({ length: skeletonCount }).map((_, index) => (
          <div
            key={index}
            className={`bg-white rounded-xl shadow-sm border border-gray-100 overflow-hidden ${
              viewMode === 'grid' ? 'h-96' : 'h-32 flex gap-4'
            }`}
            style={{ animationDelay: `${index * 0.1}s` }}
          >
            {viewMode === 'grid' ? (
              <>
                <div className="h-48 w-full skeleton-shimmer"></div>
                <div className="p-4 space-y-3">
                  <div className="h-5 skeleton-shimmer rounded-md w-3/4"></div>
                  <div className="h-4 skeleton-shimmer rounded-md w-1/2"></div>
                  <div className="h-4 skeleton-shimmer rounded-md w-2/3"></div>
                  <div className="flex justify-between items-center pt-2">
                    <div className="h-6 skeleton-shimmer rounded-md w-20"></div>
                    <div className="h-8 skeleton-shimmer rounded-md w-16"></div>
                  </div>
                </div>
              </>
            ) : (
              <>
                <div className="w-32 h-full skeleton-shimmer"></div>
                <div className="flex-1 p-4 space-y-3">
                  <div className="h-5 skeleton-shimmer rounded-md w-3/4"></div>
                  <div className="h-4 skeleton-shimmer rounded-md w-full"></div>
                  <div className="h-4 skeleton-shimmer rounded-md w-2/3"></div>
                  <div className="flex justify-between items-center pt-2">
                    <div className="h-6 skeleton-shimmer rounded-md w-20"></div>
                    <div className="h-8 skeleton-shimmer rounded-md w-16"></div>
                  </div>
                </div>
              </>
            )}
          </div>
        ))}
      </div>
    </>
  );
}