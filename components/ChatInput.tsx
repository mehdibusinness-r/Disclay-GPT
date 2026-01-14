
import React, { useState, useRef } from 'react';

interface ChatInputProps {
  onSendMessage: (text: string, image?: string) => void;
  onOpenCamera: () => void;
  disabled: boolean;
}

const ChatInput: React.FC<ChatInputProps> = ({ onSendMessage, onOpenCamera, disabled }) => {
  const [text, setText] = useState('');
  const [selectedImage, setSelectedImage] = useState<string | null>(null);
  const fileInputRef = useRef<HTMLInputElement>(null);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if ((text.trim() || selectedImage) && !disabled) {
      onSendMessage(text, selectedImage || undefined);
      setText('');
      setSelectedImage(null);
    }
  };

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      const reader = new FileReader();
      reader.onload = (event) => {
        setSelectedImage(event.target?.result as string);
      };
      reader.readAsDataURL(file);
    }
  };

  return (
    <div className="w-full max-w-4xl mx-auto p-4">
      {selectedImage && (
        <div className="mb-2 relative inline-block">
          <img src={selectedImage} alt="Preview" className="h-20 w-20 object-cover rounded-lg border-2 border-blue-500" />
          <button 
            onClick={() => setSelectedImage(null)}
            className="absolute -top-2 -right-2 bg-red-500 text-white rounded-full w-5 h-5 flex items-center justify-center text-xs"
          >
            <i className="fas fa-times"></i>
          </button>
        </div>
      )}
      
      <form onSubmit={handleSubmit} className="flex items-center gap-2 bg-slate-900/50 backdrop-blur-md border border-slate-700/50 rounded-2xl p-2 shadow-xl">
        <button 
          type="button"
          onClick={() => fileInputRef.current?.click()}
          className="p-3 text-slate-400 hover:text-blue-400 transition-colors"
          title="Upload image"
        >
          <i className="fas fa-image text-xl"></i>
        </button>
        <input 
          type="file" 
          ref={fileInputRef} 
          onChange={handleFileChange} 
          className="hidden" 
          accept="image/*" 
        />
        
        <button 
          type="button"
          onClick={onOpenCamera}
          className="p-3 text-slate-400 hover:text-blue-400 transition-colors"
          title="Open camera"
        >
          <i className="fas fa-camera text-xl"></i>
        </button>

        <textarea
          value={text}
          onChange={(e) => setText(e.target.value)}
          placeholder="اسأل Disclay GPT عن أي شيء..."
          className="flex-1 bg-transparent border-none focus:ring-0 text-white placeholder-slate-500 resize-none py-3 text-lg scrollbar-hide h-14"
          onKeyDown={(e) => {
            if (e.key === 'Enter' && !e.shiftKey) {
              e.preventDefault();
              handleSubmit(e);
            }
          }}
        />

        <button
          type="submit"
          disabled={disabled || (!text.trim() && !selectedImage)}
          className={`p-4 rounded-xl flex items-center justify-center transition-all ${
            disabled || (!text.trim() && !selectedImage)
              ? 'bg-slate-800 text-slate-500'
              : 'bg-blue-600 hover:bg-blue-500 text-white shadow-lg shadow-blue-900/20'
          }`}
        >
          <i className={`fas ${disabled ? 'fa-spinner fa-spin' : 'fa-paper-plane'} text-xl`}></i>
        </button>
      </form>
      <p className="text-center text-slate-600 text-xs mt-2">
        Disclay GPT يمكنه ارتكاب الأخطاء. تحقق من المعلومات المهمة.
      </p>
    </div>
  );
};

export default ChatInput;
