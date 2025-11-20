import { Token } from '@/types/token';
import { 
  Globe, 
  Search, 
  User, 
  Trophy, 
  Crown, 
  Copy, 
  Zap, 
  ChefHat, 
  Crosshair, 
  Ghost, 
  Box, 
  CandlestickChart,
  Pill,
  Camera,
  EyeOff
} from 'lucide-react';
import Image from 'next/image';
import { cn } from '@/lib/utils';
import { useState, useEffect } from 'react';
import {
  HoverCard,
  HoverCardContent,
  HoverCardTrigger,
} from "@/components/ui/hover-card"

interface TokenCardProps {
  token: Token;
  shimmer?: boolean;
}

export function TokenCard({ token, shimmer }: TokenCardProps) {
  const [now, setNow] = useState(() => Date.now());

  useEffect(() => {
    // Update time every second to keep "ago" timestamps fresh
    const interval = setInterval(() => setNow(Date.now()), 1000);
    return () => clearInterval(interval);
  }, []);

  const formatCurrency = (value: number) => {
    if (value >= 1000) return `$${(value / 1000).toFixed(2)}K`;
    return `$${value.toFixed(2)}`;
  };

  const formatTime = (timestamp: number) => {
    const seconds = Math.floor((now - timestamp) / 1000);
    if (seconds < 60) return `${seconds}s`;
    const minutes = Math.floor(seconds / 60);
    if (minutes < 60) return `${minutes}m`;
    const hours = Math.floor(minutes / 60);
    return `${hours}h`;
  };

  const truncateAddress = (address: string) => {
    if (!address) return '';
    return `${address.slice(0, 4)}...${address.slice(-4)}`;
  };

  // Helper to determine color based on value (mock logic)
  const getStatusColor = (value: number) => {
    if (value > 50) return 'text-red-500';
    if (value > 20) return 'text-yellow-500';
    return 'text-green-500';
  };

  const getBorderColor = (value: number) => {
    if (value > 50) return 'border-red-500/50';
    if (value > 20) return 'border-yellow-500/50';
    return 'border-green-500/50';
  };

  const getPillColor = (value: number) => {
    if (value > 50) return 'bg-red-900/80 text-red-400';
    if (value > 20) return 'bg-yellow-900/80 text-yellow-400';
    return 'bg-green-900/80 text-green-400';
  };

  return (
    <div className={cn(
      "flex items-start justify-between p-3 hover:bg-white/5 rounded-lg transition-colors cursor-pointer group border border-transparent hover:border-white/10 bg-[#0b0e11] relative overflow-hidden",
      shimmer && ""
    )}>
      {shimmer && (
        <div className="absolute inset-0 -translate-x-full animate-shimmer bg-linear-to-r from-transparent via-blue-500/10 to-transparent z-20 pointer-events-none" />
      )}
      {/* Left Section: Image & Address */}
      <div className="flex flex-col items-center gap-1 mr-3">
        <HoverCard>
          <HoverCardTrigger asChild>
            <div className={cn("relative w-[72px] h-[72px] rounded-md overflow-hidden bg-gray-800 shrink-0 border cursor-help group/image", getBorderColor(token.stats.sniperScore))}>
              <Image 
                src={token.imageUrl} 
                alt={token.name} 
                fill 
                className="object-cover"
              />
              
              {/* Hover Overlay Icons */}
              <div className="absolute inset-0 bg-black/40 flex items-center justify-center gap-2 opacity-0 group-hover/image:opacity-100 transition-opacity z-10">
                <Camera size={16} className="text-white drop-shadow-md" />
                <EyeOff size={16} className="text-white drop-shadow-md" />
              </div>

              <div className="absolute bottom-0 right-0 bg-[#0b0e11] rounded-tl-md p-0.5 z-20">
                 <div className={cn("rounded-full p-0.5", getPillColor(token.stats.sniperScore))}>
                    <Pill size={10} className="rotate-45" fill="currentColor" />
                 </div>
              </div>
            </div>
          </HoverCardTrigger>
          <HoverCardContent className="w-80 p-0 bg-[#1a1d21] border-gray-800 text-gray-200" side="right" align="start">
            <div className="flex flex-col">
              {/* Large Image Preview */}
              <div className="relative w-full h-48 bg-gray-900">
                <Image 
                  src={token.imageUrl} 
                  alt={token.name} 
                  fill 
                  className="object-contain"
                />
              </div>
              
              {/* Reused Tokens List */}
              <div className="p-3">
                <h4 className="text-xs font-semibold text-gray-500 mb-2 uppercase tracking-wider">Reused Image Tokens (67)</h4>
                <div className="space-y-2">
                  {/* Mock Item 1 */}
                  <div className="flex items-center justify-between text-xs group/item hover:bg-white/5 p-1 rounded transition-colors">
                    <div className="flex items-center gap-2">
                      <div className="relative w-6 h-6 rounded overflow-hidden bg-gray-800">
                        <Image src={token.imageUrl} alt="Token" fill className="object-cover" />
                      </div>
                      <div className="flex flex-col">
                        <span className="font-medium text-gray-300">Action</span>
                        <span className="text-[10px] text-gray-500">4mo</span>
                      </div>
                    </div>
                    <div className="flex items-center gap-3">
                      <span className="text-gray-500">TX: 4mo</span>
                      <span className="text-blue-400 font-medium">4.01K</span>
                    </div>
                  </div>

                  {/* Mock Item 2 */}
                  <div className="flex items-center justify-between text-xs group/item hover:bg-white/5 p-1 rounded transition-colors">
                    <div className="flex items-center gap-2">
                      <div className="relative w-6 h-6 rounded overflow-hidden bg-gray-800">
                        <Image src={token.imageUrl} alt="Token" fill className="object-cover" />
                      </div>
                      <div className="flex flex-col">
                        <span className="font-medium text-gray-300">Pepe</span>
                        <span className="text-[10px] text-gray-500">2d</span>
                      </div>
                    </div>
                    <div className="flex items-center gap-3">
                      <span className="text-gray-500">TX: 2d</span>
                      <span className="text-blue-400 font-medium">120K</span>
                    </div>
                  </div>
                  
                   {/* Mock Item 3 */}
                   <div className="flex items-center justify-between text-xs group/item hover:bg-white/5 p-1 rounded transition-colors">
                    <div className="flex items-center gap-2">
                      <div className="relative w-6 h-6 rounded overflow-hidden bg-gray-800">
                        <Image src={token.imageUrl} alt="Token" fill className="object-cover" />
                      </div>
                      <div className="flex flex-col">
                        <span className="font-medium text-gray-300">Doge</span>
                        <span className="text-[10px] text-gray-500">1y</span>
                      </div>
                    </div>
                    <div className="flex items-center gap-3">
                      <span className="text-gray-500">TX: 1y</span>
                      <span className="text-blue-400 font-medium">1.2M</span>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </HoverCardContent>
        </HoverCard>
        <span className="text-[10px] text-gray-500 font-mono">{truncateAddress(token.address)}</span>
      </div>
      
      {/* Middle Section: Info */}
      <div className="flex flex-col flex-1 gap-1 min-w-0">
        {/* Row 1: Symbol, Name, Copy */}
        <div className="flex items-center gap-2">
          <span className="font-bold text-white text-[15px] leading-none">{token.symbol}</span>
          <span className="text-xs text-gray-500 truncate">{token.name}</span>
          <div className="flex items-center gap-1">
             <span className="text-yellow-500">💰</span>
             <Copy size={12} className="text-gray-600 hover:text-gray-400 cursor-pointer" />
          </div>
        </div>
        
        {/* Row 2: Time & Icons */}
        <div className="flex items-center gap-3 text-xs mt-0.5">
          <span className="text-green-400 font-medium">{formatTime(token.createdAt)}</span>
          <div className="flex items-center gap-2 text-gray-400">
            <Globe size={13} className="hover:text-gray-200 cursor-pointer" />
            <Search size={13} className="hover:text-gray-200 cursor-pointer" />
            <div className="flex items-center gap-0.5">
                <User size={13} />
                <span className="text-gray-300 text-[11px]">{token.stats.holderCount}</span>
            </div>
            <div className="flex items-center gap-0.5">
                <CandlestickChart size={13} />
                <span className="text-gray-300 text-[11px]">0</span>
            </div>
            <div className="flex items-center gap-0.5">
                <Trophy size={13} />
                <span className="text-gray-300 text-[11px]">{token.stats.smartMoneyCount}</span>
            </div>
            <div className="flex items-center gap-0.5">
                <Crown size={13} className="text-yellow-500" />
                <span className="text-gray-300 text-[11px]">{token.stats.challenge.completed}/{token.stats.challenge.total}</span>
            </div>
          </div>
        </div>

        {/* Row 3: Badges */}
        <div className="flex items-center gap-1.5 mt-1.5 flex-wrap">
           <div className="flex items-center gap-1 bg-[#1a1d21] px-1.5 py-0.5 rounded-full border border-white/5">
              <User size={10} className={getStatusColor(token.stats.devHolding)} fill="currentColor" />
              <span className={cn("text-[10px] font-medium", getStatusColor(token.stats.devHolding))}>{token.stats.devHolding}%</span>
           </div>
           <div className="flex items-center gap-1 bg-[#1a1d21] px-1.5 py-0.5 rounded-full border border-white/5">
              <ChefHat size={10} className={getStatusColor(token.stats.insiderHolding)} />
              <span className={cn("text-[10px] font-medium", getStatusColor(token.stats.insiderHolding))}>{token.stats.insiderHolding}%</span>
              {token.stats.insiderTime && (
                <>
                  <span className="text-[10px] text-gray-500 font-medium ml-0.5">{token.stats.insiderTime}</span>
                </>
              )}
           </div>
           <div className="flex items-center gap-1 bg-[#1a1d21] px-1.5 py-0.5 rounded-full border border-white/5">
              <Crosshair size={10} className={getStatusColor(token.stats.sniperScore)} />
              <span className={cn("text-[10px] font-medium", getStatusColor(token.stats.sniperScore))}>{token.stats.sniperScore}%</span>
           </div>
           <div className="flex items-center gap-1 bg-[#1a1d21] px-1.5 py-0.5 rounded-full border border-white/5">
              <Ghost size={10} className={getStatusColor(token.stats.ghostScore)} />
              <span className={cn("text-[10px] font-medium", getStatusColor(token.stats.ghostScore))}>{token.stats.ghostScore}%</span>
           </div>
           <div className="flex items-center gap-1 bg-[#1a1d21] px-1.5 py-0.5 rounded-full border border-white/5">
              <Box size={10} className={getStatusColor(token.stats.cubeScore)} />
              <span className={cn("text-[10px] font-medium", getStatusColor(token.stats.cubeScore))}>{token.stats.cubeScore}%</span>
           </div>
        </div>
      </div>

      {/* Right Section: Stats & Action */}
      <div className="flex flex-col items-end gap-0.5 ml-2 shrink-0">
        <div className="flex items-center gap-1.5">
            <span className="text-gray-500 text-[10px] font-medium uppercase">MC</span>
            <span className={cn("font-bold text-sm", token.priceChange > 0 ? "text-green-400" : "text-blue-400")}>{formatCurrency(token.marketCap)}</span>
        </div>
        <div className="flex items-center gap-1.5">
            <span className="text-gray-500 text-[10px] font-medium uppercase">V</span>
            <span className="font-bold text-white text-sm">{formatCurrency(token.volume)}</span>
        </div>
        <div className="flex items-center gap-2 text-[10px] text-gray-500 mt-0.5 w-full justify-end">
            <div className="flex items-center gap-1">
                <span className="uppercase">F</span>
                <Image src="/icons/solanalogo.svg" alt="SOL" width={10} height={10} />
                <span className="text-gray-300 font-medium">{token.liquidity.toFixed(3)}</span>
            </div>
            <div className="flex items-center gap-1">
                <span className="uppercase">TX</span>
                <span className="text-gray-300 font-medium">{token.transactions}</span>
                <div className="w-8 h-1 bg-gray-800 rounded-full overflow-hidden">
                    <div className="h-full bg-green-500 w-1/2"></div>
                </div>
            </div>
        </div>
        
        <button className="mt-2 bg-[#4c82fb] hover:bg-blue-500 text-black text-[11px] font-bold px-3 py-1 rounded-full flex items-center gap-1.5 transition-colors shadow-[0_0_10px_rgba(76,130,251,0.3)]">
            <Zap size={12} fill="currentColor" /> 0 SOL
        </button>
      </div>
    </div>
  );
}
