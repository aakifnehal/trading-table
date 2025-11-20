import Image from 'next/image';
import { 
  CircleHelp, 
  List, 
  Bookmark, 
  Keyboard, 
  Volume2, 
  Crosshair, 
  Settings,
  Wallet,
  Box,
  ChevronDown
} from 'lucide-react';

export function Header() {
  return (
    <header className="flex items-center justify-between px-4 h-14 bg-black border-b border-white/5 shrink-0">
      {/* Left Side */}
      <div className="flex items-center gap-3">
        <h1 className="text-xl font-bold text-white tracking-tight">Pulse</h1>
        <div className="flex items-center gap-2">
            <Image src="/icons/solanalogo.svg" alt="Solana" width={20} height={20} className="opacity-80" />
            <Box className="text-yellow-600" size={20} strokeWidth={2.5} />
        </div>
      </div>

      {/* Right Side */}
      <div className="flex items-center gap-4">
        <CircleHelp className="text-gray-500 hover:text-gray-300 cursor-pointer transition-colors" size={18} />
        
        <button className="flex items-center gap-2 bg-[#1a1d21] hover:bg-[#25282c] text-white px-3 py-1.5 rounded-full border border-white/10 transition-colors">
          <List size={16} className="text-gray-400" />
          <span className="text-sm font-medium">Display</span>
          <ChevronDown size={14} className="text-gray-500 ml-1" />
        </button>

        <div className="flex items-center gap-5 text-gray-500 mx-2">
          <Bookmark className="hover:text-gray-300 cursor-pointer transition-colors" size={18} />
          <Keyboard className="hover:text-gray-300 cursor-pointer transition-colors" size={18} />
          <Volume2 className="hover:text-gray-300 cursor-pointer transition-colors" size={18} />
          <div className="relative group cursor-pointer">
             <Crosshair className="hover:text-gray-300 transition-colors" size={18} />
             <Settings size={10} className="absolute -bottom-1 -right-1 text-gray-500 bg-black rounded-full p-px" />
          </div>
        </div>

        <button className="flex items-center gap-2 bg-[#1a1d21] hover:bg-[#25282c] text-white px-3 py-1.5 rounded-full border border-white/10 transition-colors">
           <Wallet size={16} className="text-gray-400" />
           <span className="text-sm font-medium">1</span>
           <div className="w-px h-3 bg-gray-700 mx-1"></div>
           <Image src="/icons/solanalogo.svg" alt="SOL" width={12} height={12} />
           <span className="text-sm font-medium">0</span>
           <ChevronDown size={14} className="text-gray-500 ml-1" />
        </button>
      </div>
    </header>
  );
}
