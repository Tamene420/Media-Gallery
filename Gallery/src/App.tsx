import React, { useState, useEffect, useMemo } from 'react';
import { motion } from 'framer-motion';
import { useAuth } from './hooks/useAuth';
import AuthForm from './components/auth/AuthForm';
import Header from './components/layout/Header';
import DropZone from './components/gallery/DropZone';
import SearchBar from './components/gallery/SearchBar';
import MediaGrid from './components/gallery/MediaGrid';
import FloatingActionButton from './components/gallery/FloatingActionButton';
import Stats from './components/gallery/Stats';
import type { MediaItem } from './types/media';
import MediaDetailModal from './components/gallery/MediaDetailModal';

// Mock data for demonstration
const generateMockData = (): MediaItem[] => {
  const categories = ['work', 'travel', 'products', 'events', 'personal'];
  const fileTypes = ['image', 'video', 'document'] as const;
  const sampleImages = [
    'https://images.pexels.com/photos/1563356/pexels-photo-1563356.jpeg?auto=compress&cs=tinysrgb&w=500',
    'https://images.pexels.com/photos/1108099/pexels-photo-1108099.jpeg?auto=compress&cs=tinysrgb&w=500',
    'https://images.pexels.com/photos/1386604/pexels-photo-1386604.jpeg?auto=compress&cs=tinysrgb&w=500',
    'https://images.pexels.com/photos/1462935/pexels-photo-1462935.jpeg?auto=compress&cs=tinysrgb&w=500',
    'https://images.pexels.com/photos/1832323/pexels-photo-1832323.jpeg?auto=compress&cs=tinysrgb&w=500',
    'https://images.pexels.com/photos/1640777/pexels-photo-1640777.jpeg?auto=compress&cs=tinysrgb&w=500',
    'https://images.pexels.com/photos/1761279/pexels-photo-1761279.jpeg?auto=compress&cs=tinysrgb&w=500',
    'https://images.pexels.com/photos/1912868/pexels-photo-1912868.jpeg?auto=compress&cs=tinysrgb&w=500',
    'https://images.pexels.com/photos/2150/sky-space-dark-galaxy.jpg?auto=compress&cs=tinysrgb&w=500',
    'https://images.pexels.com/photos/1103970/pexels-photo-1103970.jpeg?auto=compress&cs=tinysrgb&w=500',
    'https://images.pexels.com/photos/1205651/pexels-photo-1205651.jpeg?auto=compress&cs=tinysrgb&w=500',
    'https://images.pexels.com/photos/1624496/pexels-photo-1624496.jpeg?auto=compress&cs=tinysrgb&w=500',
    'https://images.pexels.com/photos/1366919/pexels-photo-1366919.jpeg?auto=compress&cs=tinysrgb&w=500',
    'https://images.pexels.com/photos/1559821/pexels-photo-1559821.jpeg?auto=compress&cs=tinysrgb&w=500',
    'https://images.pexels.com/photos/1183099/pexels-photo-1183099.jpeg?auto=compress&cs=tinysrgb&w=500',
  ];

  return Array.from({ length: 24 }, (_, index) => {
    const fileType = fileTypes[Math.floor(Math.random() * fileTypes.length)];
    const category = categories[Math.floor(Math.random() * categories.length)];
    
    return {
      id: `media-${index + 1}`,
      fileName: `${fileType}-${index + 1}.${fileType === 'image' ? 'jpg' : fileType === 'video' ? 'mp4' : 'pdf'}`,
      fileType,
      url: fileType === 'image' ? sampleImages[index % sampleImages.length] : '#',
      category,
      tags: ['creative', 'professional', category].filter((tag, i, arr) => arr.indexOf(tag) === i),
      uploadDate: new Date(Date.now() - Math.random() * 90 * 24 * 60 * 60 * 1000),
      size: Math.floor(Math.random() * 10000000) + 500000,
      description: `Beautiful ${fileType} from ${category} collection`,
      userId: 'user-1',
      isPrivate: Math.random() > 0.7,
    };
  });
};

function App() {
  const { user, loading } = useAuth();
  const [mediaItems, setMediaItems] = useState<MediaItem[]>([]);
  const [selectedItems, setSelectedItems] = useState<string[]>([]);
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('all');
  const [viewMode, setViewMode] = useState<'grid' | 'list'>('grid');
  const [sortBy, setSortBy] = useState('date-desc');
  const [showUploader, setShowUploader] = useState(false);
  const [selectedType, setSelectedType] = useState<'all' | 'image' | 'video' | 'document'>('all');
  const [detailItem, setDetailItem] = useState<MediaItem | null>(null);

  useEffect(() => {
    if (user) {
      setMediaItems(generateMockData());
    }
  }, [user]);

  const filteredAndSortedItems = useMemo(() => {
    const filtered = mediaItems.filter(item => {
      const matchesSearch = item.fileName.toLowerCase().includes(searchTerm.toLowerCase()) ||
                          item.tags.some(tag => tag.toLowerCase().includes(searchTerm.toLowerCase()));
      const matchesCategory = selectedCategory === 'all' || item.category === selectedCategory;
      const matchesType = selectedType === 'all' || item.fileType === selectedType;
      
      return matchesSearch && matchesCategory && matchesType;
    });

    // Sort items
    filtered.sort((a, b) => {
      switch (sortBy) {
        case 'date-desc':
          return new Date(b.uploadDate).getTime() - new Date(a.uploadDate).getTime();
        case 'date-asc':
          return new Date(a.uploadDate).getTime() - new Date(b.uploadDate).getTime();
        case 'name-asc':
          return a.fileName.localeCompare(b.fileName);
        case 'name-desc':
          return b.fileName.localeCompare(a.fileName);
        case 'size-desc':
          return b.size - a.size;
        case 'size-asc':
          return a.size - b.size;
        default:
          return 0;
      }
    });

    return filtered;
  }, [mediaItems, searchTerm, selectedCategory, selectedType, sortBy]);

  const stats = useMemo(() => {
    const images = mediaItems.filter(item => item.fileType === 'image').length;
    const videos = mediaItems.filter(item => item.fileType === 'video').length;
    const documents = mediaItems.filter(item => item.fileType === 'document').length;
    const totalSize = mediaItems.reduce((sum, item) => sum + item.size, 0);

    return { images, videos, documents, totalSize };
  }, [mediaItems]);

  const handleItemSelect = (id: string) => {
    setSelectedItems(prev => 
      prev.includes(id) ? prev.filter(item => item !== id) : [...prev, id]
    );
  };

  const handleFilesUploaded = (files: File[]) => {
    // In a real app, you would upload files to storage and save metadata to database
    const newItems: MediaItem[] = files.map((file, index) => ({
      id: `new-${Date.now()}-${index}`,
      fileName: file.name,
      fileType: file.type.startsWith('image/') ? 'image' : 
                file.type.startsWith('video/') ? 'video' : 'document',
      url: URL.createObjectURL(file),
      category: 'work',
      tags: ['new', 'upload'],
      uploadDate: new Date(),
      size: file.size,
      userId: user?.id || 'user-1',
      isPrivate: false,
    }));

    setMediaItems(prev => [...newItems, ...prev]);
    setShowUploader(false);
  };

  const handleBulkAction = (action: string) => {
    switch (action) {
      case 'delete':
        setMediaItems(prev => prev.filter(item => !selectedItems.includes(item.id)));
        setSelectedItems([]);
        break;
      case 'download':
        console.log('Downloading selected items:', selectedItems);
        break;
      case 'share':
        console.log('Sharing selected items:', selectedItems);
        break;
    }
  };

  if (loading) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-slate-900 via-blue-900 to-slate-900 flex items-center justify-center">
        <motion.div
          animate={{ rotate: 360 }}
          transition={{ duration: 1, repeat: Infinity, ease: "linear" }}
          className="w-16 h-16 border-4 border-blue-500 border-t-transparent rounded-full"
        />
      </div>
    );
  }

  if (!user) {
    return <AuthForm />;
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-50 to-blue-50">
      <Header />
      
      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Stats Dashboard */}
        <Stats
          totalItems={mediaItems.length}
          {...stats}
          onTypeClick={(type) => {
            setSelectedType(type);
          }}
        />

        {/* Upload Zone */}
        {showUploader && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            className="mb-8"
          >
            <DropZone onFilesUploaded={handleFilesUploaded} />
          </motion.div>
        )}

        {/* Search and Filters */}
        <SearchBar
          searchTerm={searchTerm}
          onSearchChange={setSearchTerm}
          selectedCategory={selectedCategory}
          onCategoryChange={setSelectedCategory}
          viewMode={viewMode}
          onViewModeChange={setViewMode}
          sortBy={sortBy}
          onSortChange={setSortBy}
        />

        {/* Media Grid */}
        <MediaGrid
          items={filteredAndSortedItems}
          selectedItems={selectedItems}
          onItemSelect={handleItemSelect}
          viewMode={viewMode}
          onItemOpen={(item: MediaItem) => setDetailItem(item)}
        />

        {/* Floating Action Button */}
        <FloatingActionButton
          selectedCount={selectedItems.length}
          onUpload={() => setShowUploader(!showUploader)}
          onDelete={() => handleBulkAction('delete')}
          onDownload={() => handleBulkAction('download')}
          onShare={() => handleBulkAction('share')}
        />
        {/* Detail Modal */}
        {detailItem && (
          <MediaDetailModal
            item={detailItem}
            onClose={() => setDetailItem(null)}
          />
        )}
      </main>
    </div>
  );
}

export default App;