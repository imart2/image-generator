import React, { useState } from 'react';
import { Download, Maximize2, Share2, ZoomIn, Info } from 'lucide-react';
import { GeneratedImage } from '../types';

interface ImageDisplayProps {
  image: GeneratedImage | null;
  isLoading: boolean;
  error: string | null;
}

export const ImageDisplay: React.FC<ImageDisplayProps> = ({ image, isLoading, error }) => {
  const [isZoomed, setIsZoomed] = useState(false);

  const handleDownload = () => {
    if (!image) return;
    const link = document.createElement('a');
    link.href = `data:image/png;base64,${image.base64}`;
    link.download = `lumina-${image.id}.png`;
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };

  if (isLoading) {
    return (
      <div className="flex-1 w-full flex flex-col items-center justify-center min-h-[400px] bg-slate-900/30 rounded-2xl border border-slate-800 border-dashed animate-pulse">
        <div className="relative w-24 h-24 mb-6">
           <div className="absolute inset-0 border-4 border-indigo-500/30 rounded-full animate-ping"></div>
           <div className="absolute inset-2 border-4 border-indigo-500 rounded-full animate-spin border-t-transparent"></div>
        </div>
        <p className="text-indigo-400 font-medium text-lg">Dreaming up your image...</p>
        <p className="text-slate-500 text-sm mt-2">This usually takes 5-10 seconds</p>
      </div>
    );
  }

  if (error) {
    return (
      <div className="flex-1 w-full flex flex-col items-center justify-center min-h-[400px] bg-red-950/10 rounded-2xl border border-red-900/30">
        <div className="p-4 bg-red-900/20 rounded-full mb-4">
            <Info className="w-8 h-8 text-red-400" />
        </div>
        <h3 className="text-red-400 font-medium text-lg mb-2">Generation Failed</h3>
        <p className="text-red-300/70 text-center max-w-md px-4">{error}</p>
      </div>
    );
  }

  if (!image) {
    return (
      <div className="flex-1 w-full flex flex-col items-center justify-center min-h-[400px] bg-slate-900/30 rounded-2xl border border-slate-800 border-dashed">
        <div className="w-20 h-20 bg-slate-800 rounded-2xl mb-4 flex items-center justify-center rotate-12 transition-transform hover:rotate-0">
            <Maximize2 className="w-8 h-8 text-slate-600" />
        </div>
        <p className="text-slate-400 font-medium">Ready to create</p>
        <p className="text-slate-600 text-sm mt-1">Enter a prompt below to start</p>
      </div>
    );
  }

  const imageData = `data:image/png;base64,${image.base64}`;

  return (
    <div className="relative w-full max-w-3xl mx-auto mb-8 group">
      <div className="relative rounded-2xl overflow-hidden shadow-2xl shadow-black/50 bg-slate-900 border border-slate-800">
        <img
          src={imageData}
          alt={image.prompt}
          className={`w-full h-auto object-contain max-h-[70vh] transition-transform duration-500 ${isZoomed ? 'scale-150 cursor-zoom-out' : 'cursor-zoom-in'}`}
          onClick={() => setIsZoomed(!isZoomed)}
        />
        
        {/* Overlay Controls */}
        <div className="absolute bottom-0 left-0 right-0 bg-gradient-to-t from-black/90 via-black/50 to-transparent p-6 opacity-0 group-hover:opacity-100 transition-opacity duration-300">
          <p className="text-white font-medium line-clamp-2 mb-4 drop-shadow-md">{image.prompt}</p>
          <div className="flex items-center gap-3">
             <button
              onClick={handleDownload}
              className="flex items-center gap-2 bg-white text-slate-900 px-4 py-2 rounded-lg font-semibold hover:bg-slate-200 transition-colors shadow-lg"
            >
              <Download className="w-4 h-4" />
              Download
            </button>
            <div className="flex-1"></div>
            <button
               onClick={() => setIsZoomed(!isZoomed)}
               className="p-2 bg-black/40 text-white rounded-lg hover:bg-black/60 backdrop-blur-sm border border-white/10"
               title="Zoom"
            >
                <ZoomIn className="w-5 h-5" />
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};