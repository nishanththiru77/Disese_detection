import { useState, useEffect } from 'react';
import ImageUploader from './components/ImageUploader';
import PredictionCard from './components/PredictionCard';
import LoadingSpinner from './components/LoadingSpinner';
import Toast from './components/Toast';
import { predictDisease, getHealthStatus } from './services/api';
import './index.css';

export default function App() {
  const [selectedImage, setSelectedImage] = useState(null);
  const [imagePreview, setImagePreview] = useState(null);
  const [loading, setLoading] = useState(false);
  const [prediction, setPrediction] = useState(null);
  const [history, setHistory] = useState([]);
  const [toast, setToast] = useState(null);
  const [darkMode, setDarkMode] = useState(false);
  const [apiHealth, setApiHealth] = useState(null);

  // Load dark mode preference and history from localStorage
  useEffect(() => {
    const saved = localStorage.getItem('darkMode');
    if (saved !== null) {
      setDarkMode(JSON.parse(saved));
    }

    const savedHistory = localStorage.getItem('predictionHistory');
    if (savedHistory) {
      setHistory(JSON.parse(savedHistory));
    }

    // Check API health
    checkApiHealth();
  }, []);

  // Update DOM and localStorage when dark mode changes
  useEffect(() => {
    if (darkMode) {
      document.documentElement.classList.add('dark');
    } else {
      document.documentElement.classList.remove('dark');
    }
    localStorage.setItem('darkMode', JSON.stringify(darkMode));
  }, [darkMode]);

  // Update localStorage when history changes
  useEffect(() => {
    localStorage.setItem('predictionHistory', JSON.stringify(history));
  }, [history]);

  const checkApiHealth = async () => {
    try {
      const health = await getHealthStatus();
      setApiHealth(health);
    } catch (error) {
      showToast('Failed to connect to API', 'error');
    }
  };

  const showToast = (message, type = 'info') => {
    setToast({ message, type });
  };

  const handleImageSelected = (file) => {
    if (!file.type.startsWith('image/')) {
      showToast('Please select a valid image file', 'error');
      return;
    }

    if (file.size > 10 * 1024 * 1024) {
      showToast('File size must be less than 10MB', 'error');
      return;
    }

    setSelectedImage(file);

    // Create preview
    const reader = new FileReader();
    reader.onloadend = () => {
      setImagePreview(reader.result);
    };
    reader.readAsDataURL(file);

    showToast('Image selected successfully', 'success');
  };

  const handlePredict = async () => {
    if (!selectedImage) {
      showToast('Please select an image first', 'warning');
      return;
    }

    setLoading(true);
    try {
      const result = await predictDisease(selectedImage);
      setPrediction(result);

      // Add to history
      const historyItem = {
        id: Date.now(),
        disease: result.disease,
        confidence: result.confidence_percentage,
        timestamp: new Date().toLocaleString(),
        image: imagePreview,
      };

      setHistory([historyItem, ...history.slice(0, 9)]); // Keep last 10
      showToast(`Disease detected: ${result.disease}`, 'success');
    } catch (error) {
      const message = error.message || 'Prediction failed';
      showToast(message, 'error');
      console.error('Prediction error:', error);
    } finally {
      setLoading(false);
    }
  };

  const handleClear = () => {
    setSelectedImage(null);
    setImagePreview(null);
    setPrediction(null);
  };

  const handleClearHistory = () => {
    setHistory([]);
    showToast('History cleared', 'info');
  };

  const handleHistoryClick = (item) => {
    setImagePreview(item.image);
    setSelectedImage(null); // Mark as from history
    setPrediction({
      disease: item.disease,
      confidence_percentage: item.confidence,
      recommendation: `Previous detection: ${item.disease}`,
      top_predictions: [],
    });
  };

  return (
    <div className={`${darkMode ? 'dark' : ''} min-h-screen bg-gray-50 dark:bg-gray-900 transition-colors`}>
      <div className="max-w-7xl mx-auto px-4 py-8">
        {/* Header */}
        <div className="flex items-center justify-between mb-8">
          <div>
            <h1 className="text-4xl font-bold text-gray-900 dark:text-white">
              🌿 Disease Detection
            </h1>
            <p className="text-gray-600 dark:text-gray-400 mt-2">
              AI-powered plant disease identification system
            </p>
          </div>

          <div className="flex items-center gap-4">
            {apiHealth && (
              <div className="flex items-center gap-2 text-sm font-medium">
                <span className="w-2 h-2 bg-green-500 rounded-full"></span>
                <span className="text-gray-600 dark:text-gray-400">API Connected</span>
              </div>
            )}

            <button
              onClick={() => setDarkMode(!darkMode)}
              className="p-2 rounded-lg hover:bg-gray-200 dark:hover:bg-gray-700 transition"
              title={darkMode ? 'Light mode' : 'Dark mode'}
            >
              {darkMode ? (
                <span className="text-2xl">☀️</span>
              ) : (
                <span className="text-2xl">🌙</span>
              )}
            </button>
          </div>
        </div>

        {/* Main Content Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Upload Section */}
          <div className="lg:col-span-2">
            <div className="bg-white dark:bg-gray-800 rounded-lg shadow-md p-6">
              {/* Image Upload */}
              <div className="mb-6">
                <h2 className="text-xl font-semibold text-gray-900 dark:text-white mb-4">
                  Upload Plant Image
                </h2>
                <ImageUploader
                  onImageSelected={handleImageSelected}
                  disabled={loading}
                />
              </div>

              {/* Image Preview */}
              {imagePreview && (
                <div className="mb-6">
                  <div className="relative bg-gray-100 dark:bg-gray-700 rounded-lg overflow-hidden">
                    <img
                      src={imagePreview}
                      alt="Preview"
                      className="w-full h-auto max-h-96 object-cover"
                    />
                    <button
                      onClick={() => setImagePreview(null)}
                      className="absolute top-2 right-2 bg-red-500 hover:bg-red-600 text-white p-2 rounded-full transition"
                    >
                      ✕
                    </button>
                  </div>
                </div>
              )}

              {/* Action Buttons */}
              <div className="flex gap-3">
                <button
                  onClick={handlePredict}
                  disabled={!selectedImage || loading}
                  className={`flex-1 px-6 py-3 bg-blue-600 text-white rounded-lg font-semibold transition
                    ${
                      !selectedImage || loading
                        ? 'opacity-50 cursor-not-allowed'
                        : 'hover:bg-blue-700 active:scale-95'
                    }
                  `}
                >
                  {loading ? 'Analyzing...' : '🔍 Predict Disease'}
                </button>

                <button
                  onClick={handleClear}
                  disabled={loading}
                  className={`px-6 py-3 bg-gray-300 dark:bg-gray-700 text-gray-900 dark:text-white rounded-lg font-semibold transition
                    ${loading ? 'opacity-50 cursor-not-allowed' : 'hover:bg-gray-400 dark:hover:bg-gray-600'}
                  `}
                >
                  Clear
                </button>
              </div>

              {/* Loading State */}
              {loading && <LoadingSpinner />}
            </div>
          </div>

          {/* Prediction Results */}
          <div className="lg:col-span-1">
            <div className="bg-white dark:bg-gray-800 rounded-lg shadow-md p-6 sticky top-8">
              <h2 className="text-xl font-semibold text-gray-900 dark:text-white mb-4">
                Results
              </h2>

              {prediction ? (
                <PredictionCard prediction={prediction} />
              ) : (
                <div className="text-center py-12">
                  <p className="text-gray-500 dark:text-gray-400">
                    Upload an image and click predict to see results
                  </p>
                </div>
              )}
            </div>
          </div>
        </div>

        {/* Prediction History */}
        {history.length > 0 && (
          <div className="mt-8 bg-white dark:bg-gray-800 rounded-lg shadow-md p-6">
            <div className="flex items-center justify-between mb-4">
              <h2 className="text-xl font-semibold text-gray-900 dark:text-white">
                📋 Prediction History
              </h2>
              <button
                onClick={handleClearHistory}
                className="text-sm px-3 py-1 bg-red-100 dark:bg-red-900 text-red-700 dark:text-red-100 rounded hover:bg-red-200 dark:hover:bg-red-800 transition"
              >
                Clear All
              </button>
            </div>

            <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-4">
              {history.map((item) => (
                <button
                  key={item.id}
                  onClick={() => handleHistoryClick(item)}
                  className="text-left border border-gray-200 dark:border-gray-700 rounded-lg overflow-hidden hover:shadow-lg transition transform hover:scale-105"
                >
                  <img
                    src={item.image}
                    alt={item.disease}
                    className="w-full h-20 object-cover"
                  />
                  <div className="p-2">
                    <p className="text-xs font-semibold text-gray-900 dark:text-white truncate">
                      {item.disease}
                    </p>
                    <p className="text-xs text-gray-500 dark:text-gray-400">
                      {item.confidence}% confidence
                    </p>
                    <p className="text-xs text-gray-400 dark:text-gray-500 mt-1">
                      {new Date(item.timestamp).toLocaleDateString()}
                    </p>
                  </div>
                </button>
              ))}
            </div>
          </div>
        )}
      </div>

      {/* Toast Notifications */}
      {toast && (
        <div className="fixed bottom-6 right-6 z-50">
          <Toast
            message={toast.message}
            type={toast.type}
            onClose={() => setToast(null)}
          />
        </div>
      )}
    </div>
  );
}
