
import React, { useRef, useEffect, useState } from 'react';

interface CameraModuleProps {
  onCapture: (base64: string) => void;
  onClose: () => void;
}

const CameraModule: React.FC<CameraModuleProps> = ({ onCapture, onClose }) => {
  const videoRef = useRef<HTMLVideoElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    const startCamera = async () => {
      try {
        const stream = await navigator.mediaDevices.getUserMedia({ video: { facingMode: 'environment' } });
        if (videoRef.current) {
          videoRef.current.srcObject = stream;
        }
      } catch (err) {
        setError("لا يمكن الوصول للكاميرا. يرجى التحقق من الأذونات.");
      }
    };
    startCamera();

    return () => {
      const stream = videoRef.current?.srcObject as MediaStream;
      stream?.getTracks().forEach(track => track.stop());
    };
  }, []);

  const captureImage = () => {
    if (videoRef.current && canvasRef.current) {
      const video = videoRef.current;
      const canvas = canvasRef.current;
      canvas.width = video.videoWidth;
      canvas.height = video.videoHeight;
      const ctx = canvas.getContext('2d');
      if (ctx) {
        ctx.drawImage(video, 0, 0);
        const dataUrl = canvas.toDataURL('image/jpeg');
        onCapture(dataUrl);
      }
    }
  };

  return (
    <div className="fixed inset-0 z-50 bg-black flex flex-col items-center justify-center p-4">
      <div className="relative w-full max-w-2xl bg-slate-900 rounded-2xl overflow-hidden shadow-2xl">
        <video 
          ref={videoRef} 
          autoPlay 
          playsInline 
          className="w-full aspect-video object-cover"
        />
        <canvas ref={canvasRef} className="hidden" />
        
        {error && (
          <div className="absolute inset-0 flex items-center justify-center bg-black/80 text-red-500 p-4 text-center">
            {error}
          </div>
        )}

        <div className="absolute bottom-6 inset-x-0 flex justify-center items-center gap-8">
          <button 
            onClick={onClose}
            className="w-12 h-12 bg-white/10 hover:bg-white/20 rounded-full flex items-center justify-center text-white transition-all"
          >
            <i className="fas fa-times text-xl"></i>
          </button>
          
          <button 
            onClick={captureImage}
            className="w-16 h-16 bg-blue-600 hover:bg-blue-500 rounded-full border-4 border-white flex items-center justify-center text-white shadow-lg transform active:scale-95 transition-all"
          >
            <i className="fas fa-camera text-2xl"></i>
          </button>
          
          <div className="w-12 h-12"></div> {/* Spacer */}
        </div>
      </div>
    </div>
  );
};

export default CameraModule;
