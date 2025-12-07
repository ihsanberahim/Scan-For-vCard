import React, { useRef } from 'react';
import { Image as ImageIcon, Settings, Camera, FolderOpen } from 'lucide-react';

interface ImageUploaderProps {
  onImageSelected: (base64: string) => void;
  onOpenSaved: () => void;
  onOpenSettings: () => void;
}

const ImageUploader: React.FC<ImageUploaderProps> = ({ onImageSelected, onOpenSaved, onOpenSettings }) => {
  const cameraInputRef = useRef<HTMLInputElement>(null);
  const galleryInputRef = useRef<HTMLInputElement>(null);

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      processFile(file);
    }
    // Reset value so same file can be selected again if needed
    e.target.value = '';
  };

  const processFile = (file: File) => {
    const reader = new FileReader();
    reader.onloadend = () => {
      const base64String = reader.result as string;
      onImageSelected(base64String);
    };
    reader.readAsDataURL(file);
  };

  return (
    <div className="flex flex-col h-full w-full max-w-md mx-auto relative bg-white">
       {/* Header */}
       <div className="flex justify-end items-center p-6 pt-8">
          <button 
            className="text-gray-900 hover:text-gray-600 transition-colors"
            onClick={onOpenSettings}
          >
            <Settings size={24} />
          </button>
       </div>

       {/* Viewfinder Area */}
       <div className="flex-1 flex flex-col items-center justify-center relative w-full px-8">
          <div className="relative w-full aspect-square max-w-[280px]">
             {/* Top Left */}
             <div className="absolute top-0 left-0 w-12 h-12 border-l-[4px] border-t-[4px] border-gray-300 rounded-tl-3xl"></div>
             {/* Top Right */}
             <div className="absolute top-0 right-0 w-12 h-12 border-r-[4px] border-t-[4px] border-gray-300 rounded-tr-3xl"></div>
             {/* Bottom Left */}
             <div className="absolute bottom-0 left-0 w-12 h-12 border-l-[4px] border-b-[4px] border-gray-300 rounded-bl-3xl"></div>
             {/* Bottom Right */}
             <div className="absolute bottom-0 right-0 w-12 h-12 border-r-[4px] border-b-[4px] border-gray-300 rounded-br-3xl"></div>
          </div>
          
          <p className="mt-12 text-center text-gray-500 text-sm font-medium leading-relaxed max-w-[250px]">
            Position the card within the frame to scan it
          </p>
       </div>

       {/* Footer Controls */}
       <div className="p-8 pb-12 flex items-center justify-between relative mt-auto">
           {/* Gallery Button */}
           <button 
             className="flex flex-col items-center gap-1 text-gray-500 hover:text-gray-900 transition-colors group"
             onClick={() => galleryInputRef.current?.click()}
           >
              <div className="p-2 rounded-lg group-hover:bg-gray-50 transition-colors">
                <ImageIcon size={28} />
              </div>
              <span className="text-xs font-medium">Gallery</span>
           </button>

           {/* Camera Shutter Button */}
           <div className="absolute left-1/2 transform -translate-x-1/2 top-1/2 -translate-y-1/2">
             <button 
               className="w-20 h-20 bg-gray-900 rounded-full flex items-center justify-center shadow-lg hover:bg-gray-800 transition-transform transform active:scale-95 active:shadow-sm"
               onClick={() => cameraInputRef.current?.click()}
               aria-label="Take picture"
             >
                <Camera size={32} className="text-white" />
             </button>
           </div>
           
           {/* Saved Cards Button */}
           <button 
             className="flex flex-col items-center gap-1 text-gray-500 hover:text-gray-900 transition-colors group"
             onClick={onOpenSaved}
           >
              <div className="p-2 rounded-lg group-hover:bg-gray-50 transition-colors">
                <FolderOpen size={28} />
              </div>
              <span className="text-xs font-medium">Saved</span>
           </button>
       </div>

       {/* Hidden Inputs */}
       <input 
         type="file" 
         ref={cameraInputRef} 
         accept="image/*" 
         capture="environment" 
         className="hidden" 
         onChange={handleFileChange}
       />
       <input 
         type="file" 
         ref={galleryInputRef} 
         accept="image/*" 
         className="hidden" 
         onChange={handleFileChange}
       />
    </div>
  );
};

export default ImageUploader;
