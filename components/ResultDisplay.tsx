import React from 'react';
import { ImageIcon } from './icons';

interface ResultDisplayProps {
  image: string | null;
  isLoading: boolean;
  error: string | null;
}

const ResultDisplay: React.FC<ResultDisplayProps> = ({ image, isLoading, error }) => {
  const Placeholder = () => (
    <div className="flex flex-col items-center justify-center h-full text-gray-500">
      <ImageIcon className="w-20 h-20 mb-4" />
      <p className="text-lg font-medium text-center px-4">تصویر ساخته شده شما در اینجا نمایش داده می‌شود</p>
    </div>
  );

  const Loader = () => (
    <div className="flex flex-col items-center justify-center h-full">
        <svg className="animate-spin h-12 w-12 text-indigo-400" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
            <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
            <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
        </svg>
      <p className="mt-4 text-lg text-gray-400 text-center px-4">هوش مصنوعی در حال جادو کردن است...</p>
    </div>
  );
  
  const ErrorDisplay = ({ message }: { message: string }) => (
    <div className="flex flex-col items-center justify-center h-full text-red-400 p-4 bg-red-900/20 rounded-lg">
        <svg xmlns="http://www.w3.org/2000/svg" className="h-12 w-12 mb-3" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4m0 4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
        </svg>
      <p className="text-center font-semibold">اوه! مشکلی پیش آمد.</p>
      <p className="text-center text-sm mt-1">{message}</p>
    </div>
  );


  return (
    <div className="w-full aspect-square bg-gray-900/70 rounded-lg flex items-center justify-center overflow-hidden">
      {isLoading ? (
        <Loader />
      ) : error ? (
        <ErrorDisplay message={error} />
      ) : image ? (
        <img src={image} alt="Generated try-on result" className="w-full h-full object-contain" />
      ) : (
        <Placeholder />
      )}
    </div>
  );
};

export default ResultDisplay;