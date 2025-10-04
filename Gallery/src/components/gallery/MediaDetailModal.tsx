import React from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { X, Calendar, Tag, FileText, Image as ImageIcon, Video as VideoIcon, Download } from 'lucide-react';
import type { MediaItem } from '../../types/media';

interface MediaDetailModalProps {
  item: MediaItem;
  onClose: () => void;
}

const MediaDetailModal: React.FC<MediaDetailModalProps> = ({ item, onClose }) => {
  const formatFileSize = (bytes: number) => {
    const sizes = ['Bytes', 'KB', 'MB', 'GB'];
    if (bytes === 0) return '0 Bytes';
    const i = Math.floor(Math.log(bytes) / Math.log(1024));
    return Math.round((bytes / Math.pow(1024, i)) * 100) / 100 + ' ' + sizes[i];
  };

  return (
    <AnimatePresence>
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 p-4"
        onClick={onClose}
      >
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: 20 }}
          transition={{ type: 'spring', stiffness: 300, damping: 24 }}
          className="relative max-w-4xl w-full bg-white rounded-2xl overflow-hidden"
          onClick={(e) => e.stopPropagation()}
        >
          <button
            onClick={onClose}
            className="absolute top-4 right-4 w-10 h-10 rounded-full bg-black/60 text-white flex items-center justify-center hover:bg-black/70"
            aria-label="Close"
          >
            <X className="w-5 h-5" />
          </button>

          <div className="grid grid-cols-1 md:grid-cols-2">
            <div className="bg-gray-50 p-4 md:p-6">
              <div className="rounded-xl overflow-hidden">
                {item.fileType === 'image' ? (
                  <img src={item.url} alt={item.fileName} className="w-full h-full object-contain" />
                ) : item.fileType === 'video' ? (
                  <div className="aspect-video bg-black flex items-center justify-center text-white">
                    <VideoIcon className="w-8 h-8 opacity-70" />
                  </div>
                ) : (
                  <div className="aspect-video bg-gradient-to-br from-blue-50 to-indigo-100 flex items-center justify-center">
                    <FileText className="w-10 h-10 text-blue-600" />
                  </div>
                )}
              </div>
            </div>

            <div className="p-6">
              <div className="flex items-start justify-between gap-4 mb-4">
                <h2 className="text-xl font-semibold text-gray-900 break-all">{item.fileName}</h2>
                <div className="px-3 py-1 rounded-full text-xs font-medium bg-blue-100 text-blue-700 capitalize">
                  {item.fileType}
                </div>
              </div>

              {item.description && (
                <p className="text-gray-700 mb-4">{item.description}</p>
              )}

              <div className="space-y-3 text-sm text-gray-700">
                <div className="flex items-center gap-2">
                  <Calendar className="w-4 h-4 text-gray-500" />
                  <span>Uploaded {new Date(item.uploadDate).toLocaleString()}</span>
                </div>
                <div className="flex items-center gap-2">
                  {item.fileType === 'image' ? (
                    <ImageIcon className="w-4 h-4 text-gray-500" />
                  ) : item.fileType === 'video' ? (
                    <VideoIcon className="w-4 h-4 text-gray-500" />
                  ) : (
                    <FileText className="w-4 h-4 text-gray-500" />
                  )}
                  <span>Size: {formatFileSize(item.size)}</span>
                </div>
                {item.tags.length > 0 && (
                  <div className="flex items-start gap-2">
                    <Tag className="w-4 h-4 text-gray-500 mt-0.5" />
                    <div className="flex flex-wrap gap-1">
                      {item.tags.map((tag) => (
                        <span key={tag} className="px-2 py-1 bg-gray-100 rounded-lg text-xs text-gray-700">
                          {tag}
                        </span>
                      ))}
                    </div>
                  </div>
                )}
              </div>

              <div className="mt-6 flex gap-3">
                <a
                  href={item.url}
                  download
                  className="inline-flex items-center gap-2 px-4 py-2 rounded-xl bg-blue-600 text-white hover:bg-blue-700"
                >
                  <Download className="w-4 h-4" /> Download
                </a>
                <button
                  onClick={onClose}
                  className="px-4 py-2 rounded-xl border border-gray-300 text-gray-700 hover:bg-gray-50"
                >
                  Close
                </button>
              </div>
            </div>
          </div>
        </motion.div>
      </motion.div>
    </AnimatePresence>
  );
};

export default MediaDetailModal;
