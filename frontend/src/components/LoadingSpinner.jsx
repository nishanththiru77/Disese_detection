export default function LoadingSpinner() {
  return (
    <div className="flex flex-col items-center justify-center py-12">
      <div className="relative w-16 h-16 mb-4">
        <div className="absolute inset-0 border-4 border-gray-200 rounded-full"></div>
        <div className="absolute inset-0 border-4 border-transparent border-t-blue-500 rounded-full animate-spin"></div>
      </div>
      <p className="text-gray-600 dark:text-gray-300 font-medium">
        Analyzing image...
      </p>
      <p className="text-sm text-gray-500 dark:text-gray-400 mt-2">
        This may take a few seconds
      </p>
    </div>
  );
}
