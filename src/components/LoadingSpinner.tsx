// src/components/LoadingSpinner.tsx
export const LoadingSpinner = () => {
  return (
    <div className="fixed inset-0 flex flex-col items-center justify-center bg-black/30 backdrop-blur-sm z-50">
      {/* Dual-ring spinner */}
      <div className="relative w-16 h-16 mb-4">
        <div className="absolute inset-0 border-4 border-blue-600 border-t-transparent rounded-full animate-spin"></div>
        <div className="absolute inset-2 border-4 border-blue-400 border-t-transparent rounded-full animate-spin animation-delay-200"></div>
      </div>

      {/* Bouncing dots */}
      <div className="flex space-x-2 mb-4">
        <span className="w-4 h-4 bg-blue-600 rounded-full animate-bounce"></span>
        <span className="w-4 h-4 bg-blue-500 rounded-full animate-bounce animation-delay-200"></span>
        <span className="w-4 h-4 bg-blue-400 rounded-full animate-bounce animation-delay-400"></span>
      </div>

      {/* Loading text */}
      <p className="text-white text-lg font-semibold animate-pulse">
        Loading...
      </p>
    </div>
  );
};
