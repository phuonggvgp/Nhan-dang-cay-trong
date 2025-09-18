
import React, { useState, useCallback } from 'react';
import { identifyPlant } from './services/geminiService';
import type { PlantInfo } from './types';
import Header from './components/Header';
import ImageUploader from './components/ImageUploader';
import ResultDisplay from './components/ResultDisplay';
import LoadingSpinner from './components/LoadingSpinner';
import PlantIcon from './components/icons/PlantIcon';
import ArrowPathIcon from './components/icons/ArrowPathIcon';

// Helper function to convert a file to a base64 string
const fileToBase64 = (file: File): Promise<string> => {
  return new Promise((resolve, reject) => {
    const reader = new FileReader();
    reader.readAsDataURL(file);
    reader.onload = () => {
      // Result is in the format "data:image/jpeg;base64,..."
      // We only need the part after the comma
      const base64String = (reader.result as string).split(',')[1];
      resolve(base64String);
    };
    reader.onerror = (error) => reject(error);
  });
};


export default function App() {
  const [imageFile, setImageFile] = useState<File | null>(null);
  const [imageUrl, setImageUrl] = useState<string | null>(null);
  const [plantInfo, setPlantInfo] = useState<PlantInfo | null>(null);
  const [isLoading, setIsLoading] = useState<boolean>(false);
  const [error, setError] = useState<string | null>(null);

  const handleImageSelect = (file: File) => {
    setImageFile(file);
    setPlantInfo(null);
    setError(null);

    const reader = new FileReader();
    reader.onloadend = () => {
      setImageUrl(reader.result as string);
    };
    reader.readAsDataURL(file);
  };

  const handleIdentify = useCallback(async () => {
    if (!imageFile) {
      setError('Vui lòng chọn một hình ảnh để phân tích.');
      return;
    }

    setIsLoading(true);
    setError(null);
    setPlantInfo(null);

    try {
      const base64Image = await fileToBase64(imageFile);
      const result = await identifyPlant(base64Image, imageFile.type);
      setPlantInfo(result);
    } catch (err) {
      console.error(err);
      setError('Đã xảy ra lỗi khi phân tích hình ảnh. Vui lòng thử lại.');
    } finally {
      setIsLoading(false);
    }
  }, [imageFile]);

  const handleReset = () => {
    setImageFile(null);
    setImageUrl(null);
    setPlantInfo(null);
    setError(null);
  };

  return (
    <div className="min-h-screen bg-brand-green-50 text-brand-green-900 font-sans">
      <Header />
      <main className="container mx-auto p-4 md:p-8">
        <div className="max-w-2xl mx-auto bg-white rounded-2xl shadow-xl overflow-hidden">
          <div className="p-6 md:p-8">
            <h2 className="text-2xl md:text-3xl font-bold text-center text-brand-green-800 mb-2">
              Nhận Dạng Cây Trồng
            </h2>
            <p className="text-center text-brand-green-700 mb-6">
              Tải lên hình ảnh của một loại cây để tìm hiểu tên và cách trồng.
            </p>

            <ImageUploader onImageSelect={handleImageSelect} imageUrl={imageUrl} />

            <div className="mt-6 flex flex-col sm:flex-row items-center justify-center gap-4">
              <button
                onClick={handleIdentify}
                disabled={!imageFile || isLoading}
                className="w-full sm:w-auto inline-flex items-center justify-center px-8 py-3 bg-brand-green-600 text-white font-bold rounded-lg shadow-md hover:bg-brand-green-700 disabled:bg-gray-400 disabled:cursor-not-allowed transition-all duration-300 focus:outline-none focus:ring-2 focus:ring-brand-green-500 focus:ring-offset-2"
              >
                {isLoading ? (
                  <LoadingSpinner />
                ) : (
                  <>
                    <PlantIcon className="w-5 h-5 mr-2" />
                    <span>Phân Tích</span>
                  </>
                )}
              </button>

              {imageFile && (
                <button
                  onClick={handleReset}
                  disabled={isLoading}
                  className="w-full sm:w-auto inline-flex items-center justify-center px-8 py-3 bg-white text-brand-green-700 font-bold rounded-lg shadow-md border border-brand-green-200 hover:bg-brand-green-100 disabled:bg-gray-200 disabled:text-gray-500 disabled:cursor-not-allowed transition-all duration-300 focus:outline-none focus:ring-2 focus:ring-brand-green-500 focus:ring-offset-2"
                >
                  <ArrowPathIcon className="w-5 h-5 mr-2" />
                  <span>Chọn hình khác</span>
                </button>
              )}
            </div>
          </div>
          
          <div className="bg-brand-green-50/50 p-6 md:p-8">
            {error && (
              <div className="bg-red-100 border-l-4 border-red-500 text-red-700 p-4 rounded-md" role="alert">
                <p className="font-bold">Lỗi</p>
                <p>{error}</p>
              </div>
            )}
            
            {plantInfo && <ResultDisplay plantInfo={plantInfo} />}

            {!isLoading && !plantInfo && !error && (
              <div className="text-center text-brand-green-600 py-8">
                <PlantIcon className="w-16 h-16 mx-auto opacity-30" />
                <p className="mt-4">Kết quả phân tích sẽ được hiển thị ở đây.</p>
              </div>
            )}
          </div>
        </div>
      </main>
      <footer className="text-center py-4 text-brand-green-600 text-sm">
        <p>Cung cấp bởi Gemini API</p>
      </footer>
    </div>
  );
}
