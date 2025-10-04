import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { Heart, Share, Tag, Calendar, Eye } from 'lucide-react';
import { formatDistanceToNow } from 'date-fns';
import type { MediaItem } from '../../types/media';

interface MediaCardProps {
  item: MediaItem;
  onSelect: (id: string) => void;
  isSelected: boolean;
  onOpen?: (item: MediaItem) => void;
}

const MediaCard: React.FC<MediaCardProps> = ({ item, onSelect, isSelected, onOpen }) => {
  const [isLiked, setIsLiked] = useState(false);
  const [showActions, setShowActions] = useState(false);

  const formatFileSize = (bytes: number) => {
    const sizes = ['Bytes', 'KB', 'MB', 'GB'];
    if (bytes === 0) return '0 Bytes';
    const i = Math.floor(Math.log(bytes) / Math.log(1024));
    return Math.round(bytes / Math.pow(1024, i) * 100) / 100 + ' ' + sizes[i];
  };

  const getCategoryColor = (category: string) => {
    const colors = {
      work: 'bg-blue-500',
      travel: 'bg-green-500',
      products: 'bg-purple-500',
      events: 'bg-orange-500',
      personal: 'bg-pink-500'
    };
    return colors[category.toLowerCase() as keyof typeof colors] || 'bg-gray-500';
  };

  return (
    <motion.div
      layout
      initial={{ opacity: 0, scale: 0.8 }}
      animate={{ opacity: 1, scale: 1 }}
      exit={{ opacity: 0, scale: 0.8 }}
      whileHover={{ y: -8 }}
      className="group relative bg-white rounded-2xl overflow-hidden shadow-lg hover:shadow-2xl transition-all duration-300"
      onMouseEnter={() => setShowActions(true)}
      onMouseLeave={() => setShowActions(false)}
    >
      {/* Selection Overlay */}
      {isSelected && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          className="absolute inset-0 bg-blue-500/20 z-10 border-4 border-blue-500 rounded-2xl"
        />
      )}

      {/* Media Preview */}
      <div
        className="relative overflow-hidden aspect-square cursor-pointer"
        onClick={() => onOpen && onOpen(item)}
        role="button"
        aria-label={`Open details for ${item.fileName}`}
      >
        {item.fileType === 'image' ? (
          <img
            src={item.url}
            alt={item.fileName}
            className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-110"
            loading="lazy"
          />
        ) : item.fileType === 'video' ? (
          <div className="w-full h-full bg-gradient-to-br from-gray-800 to-gray-900 flex items-center justify-center">
            <div className="text-center text-white">
              <div className="w-16 h-16 bg-white/20 rounded-full flex items-center justify-center mx-auto mb-2">
                <div className="w-0 h-0 border-l-6 border-r-0 border-t-4 border-b-4 border-l-white border-t-transparent border-b-transparent ml-1" />
              </div>
              <p className="text-sm font-medium">{item.fileName}</p>
            </div>
          </div>
        ) : (
          <div className="w-full h-full bg-gradient-to-br from-blue-50 to-indigo-100 flex items-center justify-center">
            <div className="text-center">
              <div className="w-16 h-16 bg-blue-500 rounded-xl flex items-center justify-center mx-auto mb-3">
                <span className="text-white font-bold text-lg">
                  {item.fileName.split('.').pop()?.toUpperCase()}
                </span>
              </div>
              <p className="text-sm font-medium text-gray-700 px-2">{item.fileName}</p>
            </div>
          </div>
        )}

        {/* Category Badge */}
        <div className="absolute top-3 left-3">
          <motion.div
            initial={{ scale: 0 }}
            animate={{ scale: 1 }}
            className={`px-3 py-1 rounded-full text-xs font-medium text-white ${getCategoryColor(item.category)} backdrop-blur-sm`}
          >
            {item.category}
          </motion.div>
        </div>

        {/* Action Buttons */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: showActions ? 1 : 0 }}
          className="absolute top-3 right-3 flex gap-2"
        >
          <button
            onClick={() => setIsLiked(!isLiked)}
            className={`w-8 h-8 rounded-full backdrop-blur-md ${
              isLiked ? 'bg-red-500 text-white' : 'bg-white/20 text-white hover:bg-white/30'
            } flex items-center justify-center transition-all`}
          >
            <Heart className={`w-4 h-4 ${isLiked ? 'fill-current' : ''}`} />
          </button>
          
          <button className="w-8 h-8 rounded-full backdrop-blur-md bg-white/20 text-white hover:bg-white/30 flex items-center justify-center transition-all">
            <Share className="w-4 h-4" />
          </button>
          
          <button
            onClick={(e) => { e.stopPropagation(); onOpen && onOpen(item); }}
            className="w-8 h-8 rounded-full backdrop-blur-md bg-white/20 text-white hover:bg-white/30 flex items-center justify-center transition-all"
            aria-label="View details"
            title="View details"
          >
            <Eye className="w-4 h-4" />
          </button>
        </motion.div>

        {/* Selection Checkbox */}
        <motion.button
          initial={{ scale: 0 }}
          animate={{ scale: showActions ? 1 : 0 }}
          onClick={(e) => { e.stopPropagation(); onSelect(item.id); }}
          className="absolute bottom-3 left-3 w-6 h-6 rounded-full bg-white/90 backdrop-blur-sm flex items-center justify-center"
        >
          {isSelected && <div className="w-3 h-3 bg-blue-500 rounded-full" />}
        </motion.button>
      </div>

      {/* Card Info */}
      <div className="p-4">
        <h3 className="font-semibold text-gray-800 truncate mb-2">{item.fileName}</h3>
        
        <div className="flex items-center justify-between text-sm text-gray-600 mb-3">
          <div className="flex items-center gap-1">
            <Calendar className="w-4 h-4" />
            <span>{formatDistanceToNow(item.uploadDate, { addSuffix: true })}</span>
          </div>
          <span className="font-medium">{formatFileSize(item.size)}</span>
        </div>

        {item.tags.length > 0 && (
          <div className="flex flex-wrap gap-1 mb-3">
            {item.tags.slice(0, 3).map((tag) => (
              <span
                key={tag}
                className="px-2 py-1 bg-gray-100 text-gray-600 rounded-lg text-xs flex items-center gap-1"
              >
                <Tag className="w-3 h-3" />
                {tag}
              </span>
            ))}
            {item.tags.length > 3 && (
              <span className="px-2 py-1 bg-gray-100 text-gray-600 rounded-lg text-xs">
                +{item.tags.length - 3}
              </span>
            )}
          </div>
        )}

        {item.description && (
          <p className="text-sm text-gray-600 line-clamp-2">{item.description}</p>
        )}
      </div>
    </motion.div>
  );
};

export default MediaCard;