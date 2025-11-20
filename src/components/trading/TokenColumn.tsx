import { Token } from '@/types/token';
import { TokenCard } from './TokenCard';
import { Zap, SlidersHorizontal } from 'lucide-react';
import Image from 'next/image';

interface TokenColumnProps {
  title: string;
  tokens: Token[];
}

export function TokenColumn({ title, tokens }: TokenColumnProps) {
  return (
    <div className="flex flex-col h-full min-w-[320px] flex-1 bg-[#0b0e11] border-r border-white/5 last:border-r-0">
      <div className="flex items-center justify-between p-3 border-b border-white/5 sticky top-0 bg-[#0b0e11] z-10">
        <div className="font-bold text-gray-200">{title}</div>
        <div className="flex items-center gap-3">
            <div className="flex items-center gap-1 text-gray-400 text-xs">
                <Zap size={14} />
                <span>0</span>
            </div>
            <Image src="/icons/solanalogo.svg" alt="SOL" width={14} height={14} />
            <div className="flex items-center gap-1 text-blue-500 text-xs font-medium">
                <span className="cursor-pointer hover:text-blue-400">P1</span>
                <span className="cursor-pointer hover:text-blue-400 text-gray-600">P2</span>
                <span className="cursor-pointer hover:text-blue-400 text-gray-600">P3</span>
            </div>
            <SlidersHorizontal size={14} className="text-gray-400 cursor-pointer hover:text-white" />
        </div>
      </div>
      
      <div className="flex-1 overflow-y-auto p-2 space-y-1 scrollbar-thin scrollbar-thumb-gray-800 scrollbar-track-transparent">
        {tokens.map((token, index) => (
          <TokenCard 
            key={token.id} 
            token={token} 
            shimmer={title === "Final Stretch" && index < 2}
          />
        ))}
      </div>
    </div>
  );
}
