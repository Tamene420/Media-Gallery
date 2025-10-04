import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Plus, Upload, Trash2, Download, Share, X } from 'lucide-react';

interface FloatingActionButtonProps {
  selectedCount: number;
  onUpload: () => void;
  onDelete: () => void;
  onDownload: () => void;
  onShare: () => void;
}

const FloatingActionButton: React.FC<FloatingActionButtonProps> = ({
  selectedCount,
  onUpload,
  onDelete,
  onDownload,
  onShare,
}) => {
  const [isExpanded, setIsExpanded] = useState(false);

  const actions = selectedCount > 0 ? [
    { icon: Download, label: 'Download', action: onDownload, color: 'bg-blue-500' },
    { icon: Share, label: 'Share', action: onShare, color: 'bg-green-500' },
    { icon: Trash2, label: 'Delete', action: onDelete, color: 'bg-red-500' },
  ] : [
    { icon: Upload, label: 'Upload', action: onUpload, color: 'bg-blue-500' },
  ];

  return (
    <div className="fixed bottom-6 right-6 z-50">
      <AnimatePresence>
        {isExpanded && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="absolute bottom-16 right-0 space-y-3"
          >
            {actions.map((action, index) => (
              <motion.button
                key={action.label}
                initial={{ scale: 0, y: 20 }}
                animate={{ scale: 1, y: 0 }}
                exit={{ scale: 0, y: 20 }}
                transition={{ delay: index * 0.1 }}
                onClick={() => {
                  action.action();
                  setIsExpanded(false);
                }}
                className={`${action.color} text-white w-12 h-12 rounded-full shadow-lg hover:shadow-xl transition-all flex items-center justify-center group`}
              >
                <action.icon className="w-5 h-5" />
                <span className="absolute right-14 bg-gray-800 text-white px-3 py-1 rounded-lg text-sm whitespace-nowrap opacity-0 group-hover:opacity-100 transition-opacity pointer-events-none">
                  {action.label}
                </span>
              </motion.button>
            ))}
          </motion.div>
        )}
      </AnimatePresence>

      <motion.button
        whileHover={{ scale: 1.1 }}
        whileTap={{ scale: 0.9 }}
        onClick={() => setIsExpanded(!isExpanded)}
        className={`w-14 h-14 rounded-full shadow-xl flex items-center justify-center text-white transition-all ${
          selectedCount > 0
            ? 'bg-gradient-to-r from-purple-500 to-pink-500'
            : 'bg-gradient-to-r from-blue-500 to-teal-500'
        } ${isExpanded ? 'rotate-45' : ''}`}
      >
        {selectedCount > 0 ? (
          <span className="text-sm font-bold">{selectedCount}</span>
        ) : (
          <Plus className="w-6 h-6" />
        )}
      </motion.button>

      {selectedCount > 0 && (
        <motion.div
          initial={{ scale: 0 }}
          animate={{ scale: 1 }}
          className="absolute -top-2 -right-2 w-6 h-6 bg-red-500 rounded-full flex items-center justify-center text-white text-xs font-bold"
        >
          {selectedCount}
        </motion.div>
      )}
    </div>
  );
};

export default FloatingActionButton;