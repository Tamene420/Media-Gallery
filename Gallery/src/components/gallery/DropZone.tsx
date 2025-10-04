import React, { useCallback, useState } from 'react';
import { useDropzone } from 'react-dropzone';
import { motion, AnimatePresence } from 'framer-motion';
import { Upload, Image, Video, FileText, X } from 'lucide-react';
import type { UploadProgress } from '../../types/media';

interface DropZoneProps {
  onFilesUploaded: (files: File[]) => void;
  className?: string;
}

const DropZone: React.FC<DropZoneProps> = ({ onFilesUploaded, className = '' }) => {
  const [uploadProgress, setUploadProgress] = useState<UploadProgress[]>([]);
  const [isDragging, setIsDragging] = useState(false);

  const onDrop = useCallback((acceptedFiles: File[]) => {
    setIsDragging(false);
    
    // Simulate upload progress
    const progressItems: UploadProgress[] = acceptedFiles.map(file => ({
      fileName: file.name,
      progress: 0,
      status: 'uploading' as const
    }));
    
    setUploadProgress(progressItems);

    // Simulate upload with progress
    progressItems.forEach((item, index) => {
      const interval = setInterval(() => {
        setUploadProgress(prev => {
          const updated = [...prev];
          if (updated[index]) {
            updated[index].progress += Math.random() * 20 + 10;
            if (updated[index].progress >= 100) {
              updated[index].progress = 100;
              updated[index].status = 'completed';
              clearInterval(interval);
            }
          }
          return updated;
        });
      }, 200);

      setTimeout(() => {
        clearInterval(interval);
        setUploadProgress(prev => prev.filter(p => p.fileName !== item.fileName));
      }, 3000);
    });

    onFilesUploaded(acceptedFiles);
  }, [onFilesUploaded]);

  const { getRootProps, getInputProps, isDragActive } = useDropzone({
    onDrop,
    onDragEnter: () => setIsDragging(true),
    onDragLeave: () => setIsDragging(false),
    accept: {
      'image/*': ['.png', '.jpg', '.jpeg', '.gif', '.webp'],
      'video/*': ['.mp4', '.mov', '.avi', '.mkv'],
      'application/pdf': ['.pdf'],
      'text/*': ['.txt', '.md']
    },
    multiple: true
  });

  const getFileIcon = (fileName: string) => {
    const ext = fileName.split('.').pop()?.toLowerCase();
    if (['jpg', 'jpeg', 'png', 'gif', 'webp'].includes(ext || '')) {
      return <Image className="w-5 h-5" />;
    }
    if (['mp4', 'mov', 'avi', 'mkv'].includes(ext || '')) {
      return <Video className="w-5 h-5" />;
    }
    return <FileText className="w-5 h-5" />;
  };

  return (
    <>
      <motion.div
        {...getRootProps()}
        className={`relative border-2 border-dashed rounded-3xl transition-all duration-300 cursor-pointer overflow-hidden ${
          isDragActive || isDragging
            ? 'border-blue-400 bg-blue-50/50 scale-105'
            : 'border-gray-300 hover:border-blue-300 hover:bg-gray-50'
        } ${className}`}
        whileHover={{ scale: 1.02 }}
        whileTap={{ scale: 0.98 }}
      >
        <input {...getInputProps()} />
        
        <div className="p-12 text-center">
          <motion.div
            animate={isDragActive ? { scale: 1.1, rotate: 5 } : { scale: 1, rotate: 0 }}
            className="w-20 h-20 bg-gradient-to-r from-blue-500 to-teal-500 rounded-2xl flex items-center justify-center mx-auto mb-6"
          >
            <Upload className="w-10 h-10 text-white" />
          </motion.div>

          <h3 className="text-2xl font-bold text-gray-800 mb-3">
            {isDragActive ? 'Drop your files here' : 'Upload your media'}
          </h3>
          
          <p className="text-gray-600 mb-6 max-w-md mx-auto">
            Drag and drop your images, videos, or documents here, or click to browse your files
          </p>

          <div className="flex flex-wrap justify-center gap-2 text-sm text-gray-500">
            <span className="px-3 py-1 bg-blue-100 rounded-full">Images</span>
            <span className="px-3 py-1 bg-purple-100 rounded-full">Videos</span>
            <span className="px-3 py-1 bg-green-100 rounded-full">Documents</span>
          </div>
        </div>

        {/* Animated background pattern */}
        <div className="absolute inset-0 opacity-5">
          <div className="absolute inset-0 bg-gradient-to-br from-blue-500 to-purple-600" />
          <motion.div
            animate={{ rotate: 360 }}
            transition={{ duration: 20, repeat: Infinity, ease: "linear" }}
            className="absolute top-4 right-4 w-20 h-20 border-2 border-blue-300 rounded-full"
          />
          <motion.div
            animate={{ rotate: -360 }}
            transition={{ duration: 15, repeat: Infinity, ease: "linear" }}
            className="absolute bottom-4 left-4 w-16 h-16 border-2 border-purple-300 rounded-full"
          />
        </div>
      </motion.div>

      {/* Upload Progress */}
      <AnimatePresence>
        {uploadProgress.length > 0 && (
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            className="mt-6 space-y-3"
          >
            {uploadProgress.map((progress) => (
              <motion.div
                key={progress.fileName}
                layout
                className="bg-white rounded-xl p-4 shadow-lg border"
              >
                <div className="flex items-center justify-between mb-2">
                  <div className="flex items-center gap-3">
                    {getFileIcon(progress.fileName)}
                    <span className="font-medium text-gray-800 truncate">
                      {progress.fileName}
                    </span>
                  </div>
                  <span className="text-sm text-gray-600">
                    {Math.round(progress.progress)}%
                  </span>
                </div>
                <div className="h-2 bg-gray-100 rounded-full overflow-hidden">
                  <motion.div
                    className={`h-full rounded-full ${
                      progress.status === 'completed'
                        ? 'bg-green-500'
                        : progress.status === 'error'
                        ? 'bg-red-500'
                        : 'bg-gradient-to-r from-blue-500 to-teal-500'
                    }`}
                    initial={{ width: 0 }}
                    animate={{ width: `${progress.progress}%` }}
                    transition={{ duration: 0.3 }}
                  />
                </div>
              </motion.div>
            ))}
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
};

export default DropZone;