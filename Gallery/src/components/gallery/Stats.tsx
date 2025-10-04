import React from 'react';
import { motion } from 'framer-motion';
import { Image, Video, FileText, HardDrive } from 'lucide-react';

interface StatsProps {
  totalItems: number;
  images: number;
  videos: number;
  documents: number;
  totalSize: number;
  onTypeClick?: (type: 'all' | 'image' | 'video' | 'document') => void;
}

const Stats: React.FC<StatsProps> = ({ totalItems, images, videos, documents, totalSize, onTypeClick }) => {
  const formatSize = (bytes: number) => {
    const sizes = ['Bytes', 'KB', 'MB', 'GB'];
    if (bytes === 0) return '0 Bytes';
    const i = Math.floor(Math.log(bytes) / Math.log(1024));
    return Math.round(bytes / Math.pow(1024, i) * 100) / 100 + ' ' + sizes[i];
  };

  const stats = [
    {
      label: 'Total Files',
      value: totalItems.toLocaleString(),
      icon: HardDrive,
      color: 'from-blue-500 to-blue-600',
      bgColor: 'bg-blue-50',
      type: 'all' as const,
    },
    {
      label: 'Images',
      value: images.toLocaleString(),
      icon: Image,
      color: 'from-green-500 to-green-600',
      bgColor: 'bg-green-50',
      type: 'image' as const,
    },
    {
      label: 'Videos',
      value: videos.toLocaleString(),
      icon: Video,
      color: 'from-purple-500 to-purple-600',
      bgColor: 'bg-purple-50',
      type: 'video' as const,
    },
    {
      label: 'Documents',
      value: documents.toLocaleString(),
      icon: FileText,
      color: 'from-orange-500 to-orange-600',
      bgColor: 'bg-orange-50',
      type: 'document' as const,
    },
  ];

  return (
    <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 mb-8">
      {stats.map((stat, index) => (
        <motion.button
          key={stat.label}
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: index * 0.1 }}
          onClick={() => onTypeClick && onTypeClick(stat.type)}
          className={`${stat.bgColor} rounded-2xl p-6 border border-white/50 shadow-sm hover:shadow-md transition-shadow text-left`}
        >
          <div className="flex items-center justify-between mb-4">
            <div className={`w-12 h-12 bg-gradient-to-r ${stat.color} rounded-xl flex items-center justify-center`}>
              <stat.icon className="w-6 h-6 text-white" />
            </div>
            <div className="text-right">
              <p className="text-2xl font-bold text-gray-800">{stat.value}</p>
              <p className="text-sm text-gray-600">{stat.label}</p>
            </div>
          </div>
        </motion.button>
      ))}
      
      {/* Storage Usage */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.4 }}
        className="lg:col-span-4 bg-gradient-to-r from-gray-50 to-gray-100 rounded-2xl p-6 border border-white/50 shadow-sm"
      >
        <div className="flex items-center justify-between mb-4">
          <div>
            <h3 className="text-lg font-semibold text-gray-800">Storage Usage</h3>
            <p className="text-sm text-gray-600">{formatSize(totalSize)} of 100 GB used</p>
          </div>
          <div className="text-right">
            <p className="text-sm text-gray-600">
              {Math.round((totalSize / (100 * 1024 * 1024 * 1024)) * 100)}% used
            </p>
          </div>
        </div>
        <div className="w-full bg-gray-200 rounded-full h-3 overflow-hidden">
          <motion.div
            initial={{ width: 0 }}
            animate={{ width: `${Math.min((totalSize / (100 * 1024 * 1024 * 1024)) * 100, 100)}%` }}
            transition={{ duration: 1, ease: "easeOut" }}
            className="h-full bg-gradient-to-r from-blue-500 to-teal-500 rounded-full"
          />
        </div>
      </motion.div>
    </div>
  );
};

export default Stats;