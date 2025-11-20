'use client';

import { useTokenData } from '@/hooks/useTokenData';
import { TokenColumn } from './TokenColumn';

export function TokenTable() {
  const { newPairs, finalStretch, migrated } = useTokenData();

  return (
    <div className="flex flex-col md:flex-row h-full w-full bg-black overflow-hidden">
      <TokenColumn title="New Pairs" tokens={newPairs} />
      <TokenColumn title="Final Stretch" tokens={finalStretch} />
      <TokenColumn title="Migrated" tokens={migrated} />
    </div>
  );
}
