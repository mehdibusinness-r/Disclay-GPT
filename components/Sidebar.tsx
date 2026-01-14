
import React from 'react';

interface SidebarProps {
  onNewChat: () => void;
  onImageGen: () => void;
}

const Sidebar: React.FC<SidebarProps> = ({ onNewChat, onImageGen }) => {
  return (
    <div className="w-64 bg-[#0a0a0a] border-l border-slate-800 flex flex-col h-full hidden md:flex">
      <div className="p-6">
        <h1 className="text-2xl font-bold bg-gradient-to-r from-blue-400 to-blue-600 bg-clip-text text-transparent mb-8">
          Disclay GPT
        </h1>
        
        <button 
          onClick={onNewChat}
          className="w-full flex items-center gap-3 bg-slate-800/50 hover:bg-slate-800 border border-slate-700 text-white p-3 rounded-xl transition-all mb-4"
        >
          <i className="fas fa-plus text-blue-400"></i>
          <span>محادثة جديدة</span>
        </button>

        <nav className="space-y-2">
          <button 
            onClick={onImageGen}
            className="w-full flex items-center gap-3 text-slate-400 hover:text-white hover:bg-slate-800/30 p-3 rounded-xl transition-all"
          >
            <i className="fas fa-magic text-blue-500"></i>
            <span>توليد صور احترافية</span>
          </button>
          <button className="w-full flex items-center gap-3 text-slate-400 hover:text-white hover:bg-slate-800/30 p-3 rounded-xl transition-all">
            <i className="fas fa-graduation-cap text-blue-500"></i>
            <span>حل التمارين والامتحانات</span>
          </button>
          <button className="w-full flex items-center gap-3 text-slate-400 hover:text-white hover:bg-slate-800/30 p-3 rounded-xl transition-all">
            <i className="fas fa-spell-check text-blue-500"></i>
            <span>تصحيح الأخطاء</span>
          </button>
        </nav>
      </div>

      <div className="mt-auto p-6 border-t border-slate-800">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 rounded-full bg-blue-600 flex items-center justify-center text-white font-bold">
            U
          </div>
          <div>
            <p className="text-sm font-semibold text-white">المستخدم</p>
            <p className="text-xs text-slate-500">الخطة المجانية</p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Sidebar;
