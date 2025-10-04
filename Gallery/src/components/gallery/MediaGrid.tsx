import React from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import MediaCard from './MediaCard';
import type { MediaItem } from '../../types/media';

interface MediaGridProps {
  items: MediaItem[];
  selectedItems: string[];
  onItemSelect: (id: string) => void;
  viewMode: 'grid' | 'list';
  loading?: boolean;
  onItemOpen?: (item: MediaItem) => void;
}

const MediaGrid: React.FC<MediaGridProps> = ({
  items,
  selectedItems,
  onItemSelect,
  viewMode,
  loading = false,
  onItemOpen,
}) => {
  // Using responsive CSS grid for a consistent multi-column gallery layout

  if (loading) {
    return (
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
        {Array.from({ length: 8 }).map((_, index) => (
          <div key={index} className="animate-pulse">
            <div className="bg-gray-200 rounded-2xl aspect-square mb-4" />
            <div className="h-4 bg-gray-200 rounded mb-2" />
            <div className="h-3 bg-gray-200 rounded w-3/4" />
          </div>
        ))}
      </div>
    );
  }

  if (items.length === 0) {
    return (
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="text-center py-16"
      >
        <div className="w-24 h-24 bg-gray-100 rounded-full flex items-center justify-center mx-auto mb-6">
          <div className="w-12 h-12 border-2 border-gray-300 rounded-lg" />
        </div>
        <h3 className="text-xl font-semibold text-gray-800 mb-2">No media found</h3>
        <p className="text-gray-600">Try adjusting your search or upload some files to get started.</p>
      </motion.div>
    );
  }

  if (viewMode === 'list') {
    return (
      <div className="space-y-4">
        <AnimatePresence>
          {items.map((item) => (
            <motion.div
              key={item.id}
              layout
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: 20 }}
              className="bg-white rounded-xl p-4 shadow-sm hover:shadow-md transition-shadow"
            >
              <div className="flex items-center gap-4">
                <div className="w-16 h-16 rounded-lg overflow-hidden flex-shrink-0">
                  {item.fileType === 'image' ? (
                    <img
                      src={item.url}
                      alt={item.fileName}
                      className="w-full h-full object-cover"
                    />
                  ) : (
                    <div className="w-full h-full bg-gradient-to-br from-blue-100 to-purple-100 flex items-center justify-center">
                      <span className="text-xs font-medium text-blue-600">
                        {item.fileName.split('.').pop()?.toUpperCase()}
                      </span>
                    </div>
                  )}
                </div>
                
                <div className="flex-1 min-w-0">
                  <h3 className="font-medium text-gray-800 truncate">{item.fileName}</h3>
                  <p className="text-sm text-gray-600">{item.category}</p>
                  <div className="flex items-center gap-4 mt-1 text-xs text-gray-500">
                    <span>{new Date(item.uploadDate).toLocaleDateString()}</span>
                    <span>{Math.round(item.size / 1024)} KB</span>
                  </div>
                </div>
                <div className="flex items-center gap-3">
                  <button
                    onClick={() => onItemSelect(item.id)}
                    className={`w-5 h-5 rounded border-2 flex items-center justify-center transition-colors ${
                      selectedItems.includes(item.id)
                        ? 'bg-blue-500 border-blue-500'
                        : 'border-gray-300 hover:border-blue-400'
                    }`}
                  >
                    {selectedItems.includes(item.id) && (
                      <div className="w-2 h-2 bg-white rounded-sm" />
                    )}
                  </button>
                  {onItemOpen && (
                    <button
                      onClick={() => onItemOpen(item)}
                      className="text-blue-600 hover:text-blue-800 text-sm font-medium"
                    >
                      Details
                    </button>
                  )}
                </div>
              </div>
            </motion.div>
          ))}
        </AnimatePresence>
      </div>
    );
  }

  return (
    <div className="grid grid-cols-2 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5 gap-6">
      <AnimatePresence>
        {items.map((item) => (
          <motion.div key={item.id} layout initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}>
            <MediaCard
              item={item}
              onSelect={onItemSelect}
              isSelected={selectedItems.includes(item.id)}
              onOpen={onItemOpen}
            />
          </motion.div>
        ))}
      </AnimatePresence>
    </div>
  );
};

export default MediaGrid;