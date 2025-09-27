import React, { useState } from 'react';
import { ImageFile } from './types';
import { virtualTryOn } from './services/geminiService';
import ImageUploader from './components/ImageUploader';
import ResultDisplay from './components/ResultDisplay';
import { SparklesIcon } from './components/icons';

const App: React.FC = () => {
  const [modelImage, setModelImage] = useState<ImageFile | null>(null);
  const [garmentImage, setGarmentImage] = useState<ImageFile | null>(null);
  const [resultImage, setResultImage] = useState<string | null>(null);
  const [isLoading, setIsLoading] = useState<boolean>(false);
  const [error, setError] = useState<string | null>(null);

  const handleTryOn = async () => {
    if (!modelImage || !garmentImage) {
      setError('لطفاً تصویر مدل و لباس را آپلود کنید.');
      return;
    }

    setIsLoading(true);
    setError(null);
    setResultImage(null);

    try {
      const generatedImageBase64 = await virtualTryOn(modelImage, garmentImage);
      setResultImage(`data:image/png;base64,${generatedImageBase64}`);
    } catch (err) {
      const errorMessage = err instanceof Error ? err.message : 'یک خطای ناشناخته رخ داد.';
      setError(`ساخت تصویر ناموفق بود. ${errorMessage}`);
      console.error(err);
    } finally {
      setIsLoading(false);
    }
  };

  const isButtonDisabled = !modelImage || !garmentImage || isLoading;

  return (
    <div className="min-h-screen bg-gray-900 text-gray-200 font-sans">
      <main className="container mx-auto px-4 py-8 md:py-12">
        <header className="text-center mb-10 md:mb-16">
          <h1 className="text-4xl md:text-5xl font-bold tracking-tight text-transparent bg-clip-text bg-gradient-to-r from-purple-400 to-indigo-500">
            هوش مصنوعی پرو لباس
          </h1>
          <p className="mt-3 text-lg text-gray-400 max-w-2xl mx-auto">
            یک عکس از مدل و یک عکس از لباس آپلود کنید تا ترکیب آن‌ها را فوراً ببینید.
          </p>
        </header>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 lg:gap-12 items-start">
          <div className="w-full bg-gray-800/50 rounded-2xl p-6 shadow-lg border border-gray-700">
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
              <ImageUploader
                id="model-image"
                title="تصویر مدل"
                onImageUpload={setModelImage}
              />
              <ImageUploader
                id="garment-image"
                title="تصویر لباس"
                onImageUpload={setGarmentImage}
              />
            </div>
            <div className="mt-8 text-center">
              <button
                onClick={handleTryOn}
                disabled={isButtonDisabled}
                className="w-full sm:w-auto inline-flex items-center justify-center px-8 py-3 text-lg font-semibold text-white bg-indigo-600 rounded-lg shadow-md hover:bg-indigo-700 disabled:bg-gray-600 disabled:cursor-not-allowed disabled:opacity-50 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-offset-gray-900 focus:ring-indigo-500 transition-all duration-300 transform hover:scale-105"
              >
                {isLoading ? (
                  <>
                    در حال ساخت...
                    <svg className="animate-spin mr-3 h-5 w-5 text-white" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
                      <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                      <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
                    </svg>
                  </>
                ) : (
                  <>
                    امتحان کن
                    <SparklesIcon className="w-6 h-6 mr-2" />
                  </>
                )}
              </button>
            </div>
          </div>

          <div className="w-full bg-gray-800/50 rounded-2xl p-6 shadow-lg border border-gray-700 min-h-[300px] lg:min-h-0">
             <h2 className="text-2xl font-bold text-center mb-4 text-gray-300">نتیجه</h2>
            <ResultDisplay image={resultImage} isLoading={isLoading} error={error} />
          </div>
        </div>
      </main>
      <footer className="text-center py-6 text-gray-500 text-sm">
        <p>طراحی شده با Google Gemini</p>
      </footer>
    </div>
  );
};

export default App;