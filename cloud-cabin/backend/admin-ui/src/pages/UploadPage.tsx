import { useState } from 'react';
import { Upload, FileImage, FileAudio, X, Check } from 'lucide-react';
import { uploadApi } from '../lib/api';
import toast from 'react-hot-toast';

export default function UploadPage() {
  const [uploading, setUploading] = useState(false);
  const [progress, setProgress] = useState(0);
  const [dragActive, setDragActive] = useState(false);
  const [uploadedFiles, setUploadedFiles] = useState<Array<{ url: string; name: string }>>([]);

  const handleDrag = (e: React.DragEvent) => {
    e.preventDefault();
    e.stopPropagation();
    if (e.type === 'dragenter' || e.type === 'dragover') {
      setDragActive(true);
    } else if (e.type === 'dragleave') {
      setDragActive(false);
    }
  };

  const handleDrop = async (e: React.DragEvent) => {
    e.preventDefault();
    e.stopPropagation();
    setDragActive(false);

    const files = e.dataTransfer.files;
    if (files && files[0]) {
      await handleUpload(files[0]);
    }
  };

  const handleUpload = async (file: File) => {
    setUploading(true);
    setProgress(0);

    try {
      // Determine upload type based on file type
      const isImage = file.type.startsWith('image/');
      const isAudio = file.type.startsWith('audio/');

      if (!isImage && !isAudio) {
        toast.error('Only image and audio files are allowed');
        return;
      }

      // Simulate progress
      const progressInterval = setInterval(() => {
        setProgress((prev) => {
          if (prev >= 90) {
            clearInterval(progressInterval);
            return 90;
          }
          return prev + 10;
        });
      }, 200);

      // Upload file
      const response = isImage
        ? await uploadApi.image(file)
        : await uploadApi.audio(file);

      clearInterval(progressInterval);
      setProgress(100);

      const { url } = response.data.data;
      setUploadedFiles((prev) => [...prev, { url, name: file.name }]);

      toast.success('File uploaded successfully!');
    } catch (error: any) {
      console.error('Upload error:', error);
      toast.error(error.message || 'Failed to upload file');
    } finally {
      setUploading(false);
      setProgress(0);
    }
  };

  const copyToClipboard = (url: string) => {
    navigator.clipboard.writeText(url);
    toast.success('URL copied to clipboard!');
  };

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-bold text-gray-900">文件上传</h1>
        <p className="mt-1 text-sm text-gray-500">
          上传图片和音频文件到 Cloudflare R2 存储
        </p>
      </div>

      {/* Upload Area */}
      <div
        className={`relative border-2 border-dashed rounded-lg p-8 text-center transition-colors ${
          dragActive
            ? 'border-indigo-500 bg-indigo-50'
            : 'border-gray-300 hover:border-gray-400'
        }`}
        onDragEnter={handleDrag}
        onDragLeave={handleDrag}
        onDragOver={handleDrag}
        onDrop={handleDrop}
      >
        <div className="flex flex-col items-center">
          <Upload
            className={`h-12 w-12 ${
              dragActive ? 'text-indigo-500' : 'text-gray-400'
            }`}
          />
          <p className="mt-4 text-lg font-medium text-gray-900">
            拖放文件到此处，或点击上传
          </p>
          <p className="mt-2 text-sm text-gray-500">
            支持图片 (JPG, PNG, WebP, GIF) 和音频 (MP3, WAV, OGG)
          </p>
          <label className="mt-4">
            <input
              type="file"
              className="hidden"
              accept="image/*,audio/*"
              onChange={(e) => {
                const file = e.target.files?.[0];
                if (file) handleUpload(file);
              }}
            />
            <span className="inline-flex items-center px-4 py-2 border border-transparent text-sm font-medium rounded-md text-white bg-indigo-600 hover:bg-indigo-700 cursor-pointer">
              选择文件
            </span>
          </label>
        </div>

        {/* Upload Progress */}
        {uploading && (
          <div className="absolute inset-0 bg-white bg-opacity-90 flex flex-col items-center justify-center rounded-lg">
            <div className="w-64">
              <div className="flex justify-between text-sm font-medium text-gray-900 mb-2">
                <span>上传中...</span>
                <span>{progress}%</span>
              </div>
              <div className="w-full bg-gray-200 rounded-full h-2.5">
                <div
                  className="bg-indigo-600 h-2.5 rounded-full transition-all duration-200"
                  style={{ width: `${progress}%` }}
                />
              </div>
            </div>
          </div>
        )}
      </div>

      {/* Uploaded Files */}
      {uploadedFiles.length > 0 && (
        <div className="bg-white shadow rounded-lg">
          <div className="px-4 py-5 sm:px-6 border-b border-gray-200">
            <h3 className="text-lg leading-6 font-medium text-gray-900">
              已上传文件
            </h3>
            <p className="mt-1 max-w-2xl text-sm text-gray-500">
              点击复制文件 URL
            </p>
          </div>
          <ul className="divide-y divide-gray-200">
            {uploadedFiles.map((file, index) => (
              <li key={index} className="px-4 py-4 sm:px-6">
                <div className="flex items-center justify-between">
                  <div className="flex items-center">
                    {file.name.match(/\.(jpg|jpeg|png|webp|gif)$/i) ? (
                      <FileImage className="h-5 w-5 text-gray-400" />
                    ) : (
                      <FileAudio className="h-5 w-5 text-gray-400" />
                    )}
                    <span className="ml-3 text-sm font-medium text-gray-900">
                      {file.name}
                    </span>
                  </div>
                  <button
                    onClick={() => copyToClipboard(file.url)}
                    className="inline-flex items-center px-3 py-1 border border-gray-300 shadow-sm text-sm leading-4 font-medium rounded-md text-gray-700 bg-white hover:bg-gray-50"
                  >
                    <Check className="h-4 w-4 mr-1" />
                    复制 URL
                  </button>
                </div>
                <p className="mt-1 text-xs text-gray-500 truncate">{file.url}</p>
              </li>
            ))}
          </ul>
        </div>
      )}
    </div>
  )
}