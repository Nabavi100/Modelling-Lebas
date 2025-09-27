import React, { useState, useRef, useCallback } from 'react';
import { ImageFile } from '../types';
import { UploadIcon, XCircleIcon } from './icons';

interface ImageUploaderProps {
  id: string;
  title: string;
  onImageUpload: (file: ImageFile | null) => void;
}

const ImageUploader: React.FC<ImageUploaderProps> = ({ id, title, onImageUpload }) => {
  const [previewUrl, setPreviewUrl] = useState<string | null>(null);
  const [isDragging, setIsDragging] = useState(false);
  const fileInputRef = useRef<HTMLInputElement>(null);

  const handleFileChange = (event: React.ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0];
    if (file) {
      processFile(file);
    }
  };
  
  const processFile = (file: File) => {
    const reader = new FileReader();
    reader.onload = (e) => {
      const dataUrl = e.target?.result as string;
      setPreviewUrl(dataUrl);

      const [header, base64] = dataUrl.split(',');
      if (!header || !base64) {
          console.error("Invalid data URL format");
          onImageUpload(null);
          setPreviewUrl(null);
          return;
      }

      const mimeTypeMatch = header.match(/:(.*?);/);
      const mimeType = mimeTypeMatch ? mimeTypeMatch[1] : 'application/octet-stream';
      
      onImageUpload({ base64, mimeType });
    };
    reader.onerror = () => {
        console.error("Failed to read file");
        onImageUpload(null);
        setPreviewUrl(null);
    }
    reader.readAsDataURL(file);
  }

  const handleClear = (e: React.MouseEvent) => {
    e.stopPropagation();
    setPreviewUrl(null);
    onImageUpload(null);
    if (fileInputRef.current) {
      fileInputRef.current.value = '';
    }
  };

  const handleDragEnter = useCallback((e: React.DragEvent<HTMLLabelElement>) => {
    e.preventDefault();
    e.stopPropagation();
    setIsDragging(true);
  }, []);

  const handleDragLeave = useCallback((e: React.DragEvent<HTMLLabelElement>) => {
    e.preventDefault();
    e.stopPropagation();
    setIsDragging(false);
  }, []);

  const handleDragOver = useCallback((e: React.DragEvent<HTMLLabelElement>) => {
    e.preventDefault();
    e.stopPropagation();
  }, []);

  const handleDrop = useCallback((e: React.DragEvent<HTMLLabelElement>) => {
    e.preventDefault();
    e.stopPropagation();
    setIsDragging(false);
    const file = e.dataTransfer.files?.[0];
    if (file) {
      processFile(file);
    }
  }, [processFile]);


  return (
    <div className="flex flex-col items-center">
      <h3 className="text-lg font-semibold text-gray-300 mb-2">{title}</h3>
      <label
        htmlFor={id}
        onDragEnter={handleDragEnter}
        onDragLeave={handleDragLeave}
        onDragOver={handleDragOver}
        onDrop={handleDrop}
        className={`relative w-full aspect-square border-2 border-dashed rounded-lg flex items-center justify-center cursor-pointer transition-colors duration-300 ${isDragging ? 'border-indigo-500 bg-gray-700/50' : 'border-gray-600 hover:border-indigo-500 bg-gray-700/20'}`}
      >
        {previewUrl ? (
          <>
            <img src={previewUrl} alt={title} className="w-full h-full object-cover rounded-lg" />
            <button
              onClick={handleClear}
              className="absolute top-2 left-2 p-1 bg-gray-900/60 rounded-full text-white hover:bg-red-500/80 transition-all"
              aria-label="پاک کردن تصویر"
            >
              <XCircleIcon className="w-6 h-6" />
            </button>
          </>
        ) : (
          <div className="text-center text-gray-500">
            <UploadIcon className="mx-auto h-12 w-12" />
            <p className="mt-2 text-sm">برای آپلود کلیک کنید یا فایل را بکشید و رها کنید</p>
          </div>
        )}
        <input
          id={id}
          ref={fileInputRef}
          type="file"
          accept="image/*"
          className="sr-only"
          onChange={handleFileChange}
        />
      </label>
    </div>
  );
};

export default ImageUploader;