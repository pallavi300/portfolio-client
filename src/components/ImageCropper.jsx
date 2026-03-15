import { useState, useRef } from 'react';
import { FiMove, FiZoomIn, FiZoomOut, FiRotateCw, FiCheck, FiX } from 'react-icons/fi';

const ImageCropper = ({ image, onCrop, onCancel }) => {
  const [scale, setScale] = useState(1);
  const [position, setPosition] = useState({ x: 0, y: 0 });
  const [rotation, setRotation] = useState(0);
  const [isDragging, setIsDragging] = useState(false);
  const [dragStart, setDragStart] = useState({ x: 0, y: 0 });
  const canvasRef = useRef(null);
  const imageRef = useRef(null);

  const handleMouseDown = (e) => {
    setIsDragging(true);
    setDragStart({
      x: e.clientX - position.x,
      y: e.clientY - position.y,
    });
  };

  const handleMouseMove = (e) => {
    if (!isDragging) return;
    setPosition({
      x: e.clientX - dragStart.x,
      y: e.clientY - dragStart.y,
    });
  };

  const handleMouseUp = () => {
    setIsDragging(false);
  };

  const handleCrop = async () => {
    const canvas = document.createElement('canvas');
    const ctx = canvas.getContext('2d');
    const size = 400; // Output size
    canvas.width = size;
    canvas.height = size;

    let imageDataUrl = image;

    // If image is a URL (not data URL), fetch it as blob first to avoid CORS issues
    if (!image.startsWith('data:')) {
      try {
        const response = await fetch(image, { mode: 'cors' });
        const blob = await response.blob();
        imageDataUrl = await new Promise((resolve) => {
          const reader = new FileReader();
          reader.onloadend = () => resolve(reader.result);
          reader.readAsDataURL(blob);
        });
      } catch (error) {
        console.error('Error fetching image:', error);
        // Fallback: try with crossOrigin
        imageDataUrl = image;
      }
    }

    const img = new Image();
    
    img.onload = () => {
      try {
        // Draw the cropped and transformed image
        ctx.fillStyle = '#ffffff';
        ctx.fillRect(0, 0, size, size);
        
        ctx.save();
        ctx.translate(size / 2, size / 2);
        ctx.rotate((rotation * Math.PI) / 180);
        ctx.scale(scale, scale);
        ctx.translate(-size / 2 - position.x, -size / 2 - position.y);
        ctx.drawImage(img, 0, 0, size, size);
        ctx.restore();

        // Convert to blob
        canvas.toBlob((blob) => {
          if (blob) {
            const file = new File([blob], 'profile.jpg', { type: 'image/jpeg' });
            onCrop(file);
          } else {
            console.error('Failed to create blob from canvas');
          }
        }, 'image/jpeg', 0.9);
      } catch (error) {
        console.error('Error drawing image to canvas:', error);
      }
    };
    
    img.onerror = () => {
      console.error('Failed to load image');
    };
    
    img.src = imageDataUrl;
  };

  return (
    <div className="fixed inset-0 z-50 bg-black/90 flex items-center justify-center p-2 sm:p-4">
      <div className="bg-white dark:bg-gray-800 rounded-lg p-4 sm:p-6 max-w-2xl w-full max-h-screen overflow-y-auto">
        <h3 className="text-xl sm:text-2xl font-bold mb-3 sm:mb-4">Adjust Your Photo</h3>
        
        {/* Preview Area */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-4 sm:gap-6 mb-4 sm:mb-6">
          {/* Editor Area */}
          <div className="bg-gray-100 dark:bg-gray-700 rounded-lg overflow-hidden">
            <div
              className="relative w-full aspect-square cursor-move touch-none"
              onMouseDown={handleMouseDown}
              onMouseMove={handleMouseMove}
              onMouseUp={handleMouseUp}
              onMouseLeave={handleMouseUp}
              onTouchStart={(e) => {
                const touch = e.touches[0];
                setIsDragging(true);
                setDragStart({
                  x: touch.clientX - position.x,
                  y: touch.clientY - position.y,
                });
              }}
              onTouchMove={(e) => {
                if (!isDragging) return;
                const touch = e.touches[0];
                setPosition({
                  x: touch.clientX - dragStart.x,
                  y: touch.clientY - dragStart.y,
                });
              }}
              onTouchEnd={() => setIsDragging(false)}
            >
              {/* Dark Overlay Outside Circle */}
              <div className="absolute inset-0 bg-black/50 pointer-events-none"></div>
              
              {/* Circular Crop Area (Clear) */}
              <div 
                className="absolute inset-0 flex items-center justify-center pointer-events-none"
                style={{
                  clipPath: 'circle(20% at center)',
                }}
              >
                <div className="w-full h-full bg-transparent"></div>
              </div>
              
              {/* Circular Crop Guide */}
              <div className="absolute inset-0 flex items-center justify-center pointer-events-none">
                <div className="w-40 h-40 sm:w-48 sm:h-48 md:w-64 md:h-64 rounded-full border-2 sm:border-4 border-white shadow-lg"></div>
              </div>
              
              {/* Image */}
              <div
                className="absolute inset-0 flex items-center justify-center"
                style={{
                  transform: `translate(${position.x}px, ${position.y}px) scale(${scale}) rotate(${rotation}deg)`,
                  transformOrigin: 'center',
                }}
              >
                <img
                  ref={imageRef}
                  src={image}
                  alt="Preview"
                  className="max-w-full max-h-full object-contain"
                  draggable={false}
                />
              </div>
            </div>
          </div>

          {/* Circular Preview */}
          <div className="bg-gradient-to-br from-primary-50 to-purple-50 dark:from-gray-800 dark:to-gray-700 rounded-lg p-6 flex flex-col items-center justify-center">
            <p className="text-sm font-semibold mb-4 text-gray-700 dark:text-gray-300">
              👁️ Final Preview
            </p>
            <div className="relative w-40 h-40 sm:w-48 sm:h-48 rounded-full overflow-hidden bg-gray-200 dark:bg-gray-600 shadow-xl">
              {/* Image in Circle */}
              <div
                className="absolute inset-0 flex items-center justify-center"
                style={{
                  transform: `translate(${position.x}px, ${position.y}px) scale(${scale}) rotate(${rotation}deg)`,
                  transformOrigin: 'center',
                }}
              >
                <img
                  src={image}
                  alt="Circular Preview"
                  className="max-w-full max-h-full object-contain"
                  draggable={false}
                />
              </div>
            </div>
            <p className="text-xs text-gray-600 dark:text-gray-400 mt-4 text-center">
              This is how your photo will appear on your profile
            </p>
          </div>
        </div>

        {/* Controls */}
        <div className="space-y-3 sm:space-y-4 mb-4 sm:mb-6">
          {/* Zoom Control */}
          <div>
            <label className="block text-xs sm:text-sm font-medium mb-2 flex items-center gap-2">
              <FiZoomIn className="w-4 h-4" /> Zoom: {Math.round(scale * 100)}%
            </label>
            <input
              type="range"
              min="0.5"
              max="3"
              step="0.1"
              value={scale}
              onChange={(e) => setScale(parseFloat(e.target.value))}
              className="w-full h-2 bg-gray-200 rounded-lg appearance-none cursor-pointer dark:bg-gray-700"
            />
          </div>

          {/* Rotation Control */}
          <div>
            <label className="block text-xs sm:text-sm font-medium mb-2 flex items-center gap-2">
              <FiRotateCw className="w-4 h-4" /> Rotation: {rotation}°
            </label>
            <input
              type="range"
              min="0"
              max="360"
              step="1"
              value={rotation}
              onChange={(e) => setRotation(parseInt(e.target.value))}
              className="w-full h-2 bg-gray-200 rounded-lg appearance-none cursor-pointer dark:bg-gray-700"
            />
          </div>
        </div>

        {/* Tips */}
        <div className="mb-4 sm:mb-6 p-3 sm:p-4 bg-blue-50 dark:bg-blue-900/20 rounded-lg">
          <p className="text-xs sm:text-sm text-blue-800 dark:text-blue-200 font-semibold">
            💡 Tips:
          </p>
          <ul className="text-xs sm:text-sm text-blue-700 dark:text-blue-300 mt-2 space-y-1">
            <li>• Drag/swipe to move image</li>
            <li>• Use zoom slider to resize</li>
            <li>• Align face in center circle</li>
            <li>• Ensure face is fully visible</li>
          </ul>
        </div>

        {/* Action Buttons */}
        <div className="flex flex-col sm:flex-row gap-3 sm:gap-4">
          <button
            onClick={handleCrop}
            className="btn-primary w-full sm:flex-1 flex items-center justify-center gap-2 text-sm sm:text-base py-3 sm:py-2"
          >
            <FiCheck /> Apply & Upload
          </button>
          <button
            onClick={onCancel}
            className="btn-secondary w-full sm:flex-1 flex items-center justify-center gap-2 text-sm sm:text-base py-3 sm:py-2"
          >
            <FiX /> Cancel
          </button>
        </div>

        {/* Reset Button */}
        <button
          onClick={() => {
            setScale(1);
            setPosition({ x: 0, y: 0 });
            setRotation(0);
          }}
          className="w-full mt-3 text-xs sm:text-sm text-gray-600 dark:text-gray-400 hover:text-primary-600 py-2"
        >
          Reset to Default
        </button>
      </div>
    </div>
  );
};

export default ImageCropper;

