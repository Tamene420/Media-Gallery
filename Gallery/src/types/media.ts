export interface MediaItem {
  id: string;
  fileName: string;
  fileType: 'image' | 'video' | 'document';
  url: string;
  thumbnailUrl?: string;
  category: string;
  tags: string[];
  uploadDate: Date;
  size: number;
  description?: string;
  userId: string;
  isPrivate: boolean;
}

export interface Category {
  id: string;
  name: string;
  color: string;
  icon: string;
  count: number;
}

export interface UploadProgress {
  fileName: string;
  progress: number;
  status: 'uploading' | 'completed' | 'error';
}