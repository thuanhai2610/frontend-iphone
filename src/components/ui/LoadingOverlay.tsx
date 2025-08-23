// components/ui/LoadingOverlay.tsx
import { Loader2 } from 'lucide-react';

const loadingStyles = `
  @keyframes pulse {
    0%, 100% {
      opacity: 1;
    }
    50% {
      opacity: 0.8;
    }
  }
  
  .loading-pulse {
    animation: pulse 2s cubic-bezier(0.4, 0, 0.6, 1) infinite;
  }
`;

interface LoadingOverlayProps {
  isVisible: boolean;
}

export default function LoadingOverlay({ isVisible }: LoadingOverlayProps) {
  if (!isVisible) return null;

  return (
    <>
      <style>{loadingStyles}</style>
      <div className="absolute inset-0 bg-white/70 backdrop-blur-sm flex items-center justify-center z-20 rounded-2xl transition-all duration-500">
        <div className="flex flex-col items-center p-8">
          <div className="relative">
            <Loader2 className="w-12 h-12 text-blue-600 animate-spin [animation-duration:1s]" />
            <div className="absolute inset-0 w-12 h-12 border-4 border-blue-200 rounded-full loading-pulse"></div>
          </div>
          <span className="mt-4 text-lg font-medium text-gray-700">Loading products...</span>
          <span className="text-sm text-gray-500">Please wait a moment</span>
        </div>
      </div>
    </>
  );
}