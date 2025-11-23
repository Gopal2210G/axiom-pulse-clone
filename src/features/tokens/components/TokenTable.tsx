"use client"
import React, { useState, useEffect, useMemo, useCallback, memo } from 'react';
import { ChevronDown, ChevronUp, Zap, TrendingUp, TrendingDown, AlertCircle } from 'lucide-react';
import {
  createColumnHelper,
  getCoreRowModel,
  getSortedRowModel,
  useReactTable,
  SortingState,
  ColumnDef
} from '@tanstack/react-table';

import Tooltip from './Tooltip'
import Modal from './Modal'
import Popover from './Popover'
import GlobalQuickBuy from '@/components/GlobalQuickBuy'
import FiltersModal from '@/components/FiltersModal'
import { useSelector } from 'react-redux'
import { RootState } from '@/features/tokens/store'
import { useDispatch } from 'react-redux'
import { setFilters as setFiltersAction, setProtocols, setSearchQuery, setTheme } from '@/features/tokens/store'

// ============================================================================
// TYPE DEFINITIONS
// ============================================================================

interface Token {
  id: string;
  name: string;
  symbol: string;
  price: number;
  priceChange24h: number;
  marketCap: number;
  volume24h: number;
  liquidity: number;
  age: number;
  holders: number;
  transactions: number;
  buyTxns: number;
  sellTxns: number;
  top10Holders: number;
  devHolding: number;
  snipers: number;
  insiders: number;
  bondingCurve: number;
  risk: 'low' | 'medium' | 'high';
  isHoneypot: boolean;
}

type SortField = keyof Token;
type SortDirection = 'asc' | 'desc';
type TabType = 'new' | 'final' | 'migrated';

// ============================================================================
// MOCK DATA GENERATOR
// ============================================================================

const generateMockToken = (index: number, tab: TabType): Token => {
  const names = ['DOGE', 'PEPE', 'SHIB', 'BONK', 'WIF', 'MEME', 'WOJAK', 'COPE', 'MOON', 'PUMP'];
  const symbols = names;
  
  const basePrice = Math.random() * 0.01;
  const bondingCurve = tab === 'new' ? Math.random() * 40 : 
                       tab === 'final' ? 85 + Math.random() * 14 : 100;
  
  return {
    id: `token-${tab}-${index}`,
    name: `${names[index % names.length]}${Math.floor(Math.random() * 1000)}`,
    symbol: `${symbols[index % symbols.length]}${Math.floor(Math.random() * 100)}`,
    price: basePrice,
    priceChange24h: (Math.random() - 0.5) * 200,
    marketCap: Math.random() * 10000000,
    volume24h: Math.random() * 5000000,
    liquidity: Math.random() * 1000000,
    age: tab === 'new' ? Math.random() * 60 : 
         tab === 'final' ? 60 + Math.random() * 240 : 300 + Math.random() * 1440,
    holders: Math.floor(Math.random() * 5000),
    transactions: Math.floor(Math.random() * 10000),
    buyTxns: Math.floor(Math.random() * 6000),
    sellTxns: Math.floor(Math.random() * 4000),
    top10Holders: Math.random() * 60,
    devHolding: Math.random() * 30,
    snipers: Math.random() * 40,
    insiders: Math.random() * 20,
    bondingCurve,
    risk: Math.random() > 0.7 ? 'high' : Math.random() > 0.4 ? 'medium' : 'low',
    isHoneypot: Math.random() > 0.95
  };
};

// ============================================================================
// UTILITY FUNCTIONS
// ============================================================================

const formatPrice = (price: number): string => {
  if (price < 0.000001) return price.toExponential(2);
  if (price < 0.01) return price.toFixed(6);
  if (price < 1) return price.toFixed(4);
  return price.toFixed(2);
};

const formatMarketCap = (value: number): string => {
  if (value >= 1000000) return `$${(value / 1000000).toFixed(2)}M`;
  if (value >= 1000) return `$${(value / 1000).toFixed(1)}K`;
  return `$${value.toFixed(0)}`;
};

const formatAge = (minutes: number): string => {
  if (minutes < 60) return `${Math.floor(minutes)}m`;
  const hours = Math.floor(minutes / 60);
  if (hours < 24) return `${hours}h`;
  return `${Math.floor(hours / 24)}d`;
};

// ============================================================================
// SHIMMER LOADING SKELETON
// ============================================================================

const Shimmer = memo(() => (
  <div className="animate-pulse">
    <div className="h-12 bg-gradient-to-r from-gray-800 via-gray-700 to-gray-800 bg-[length:200%_100%] animate-shimmer rounded"></div>
  </div>
));

Shimmer.displayName = 'Shimmer';

// Tooltip replaced by Radix-backed `Tooltip` component (imported above)

// Modal replaced by Radix-backed `Modal` component (imported above)

// Popover replaced by Radix-backed `Popover` component (imported above)

// ============================================================================
// TABLE ROW COMPONENT
// ============================================================================

const TableRow = memo<{ token: Token; onQuickBuy: (token: Token, quantity?: number) => void; onClick: (token: Token) => void }>(
  ({ token, onQuickBuy, onClick }) => {
    const [priceColor, setPriceColor] = useState('text-white');
    
    useEffect(() => {
      if (Math.random() > 0.7) {
        const isUp = Math.random() > 0.5;
        setPriceColor(isUp ? 'text-green-400' : 'text-red-400');
        const timer = setTimeout(() => setPriceColor('text-white'), 1000);
        return () => clearTimeout(timer);
      }
    }, [token.price]);
    
    return (
      <tr 
        className="border-b border-gray-800 hover:bg-gray-800/50 transition-all duration-200 cursor-pointer group"
        onClick={() => onClick(token)}
      >
        <td className="py-3 px-4">
          <div className="flex items-center gap-3">
            <div className="w-8 h-8 rounded-full flex items-center justify-center text-white font-bold text-sm" style={{ background: `linear-gradient(135deg, rgba(168,85,247,1), rgba(236,72,153,1))` }}>
              {token.symbol.substring(0, 2)}
            </div>
            <div>
              <div className="flex items-center gap-2">
                <div className="text-sm font-semibold text-white">{token.symbol}</div>
                {token.risk === 'high' && (
                  <Tooltip label="High risk — exercise caution">
                    <AlertCircle className="w-4 h-4 text-red-500" />
                  </Tooltip>
                )}
                {token.isHoneypot && (
                  <Tooltip label="Potential honeypot detected">
                    <AlertCircle className="w-4 h-4 text-red-500" />
                  </Tooltip>
                )}
              </div>
              <div className="text-xs text-gray-400">{token.name}</div>
            </div>
          </div>
        </td>
        
        <td className="py-3 px-4">
          <div className={`font-mono transition-colors duration-300 ${priceColor}`}>
            ${formatPrice(token.price)}
          </div>
        </td>
        
        <td className="py-3 px-4">
          <div className="flex items-center gap-1">
            {token.priceChange24h >= 0 ? (
              <TrendingUp className="w-4 h-4 text-green-400" />
            ) : (
              <TrendingDown className="w-4 h-4 text-red-400" />
            )}
            <span className={token.priceChange24h >= 0 ? 'text-green-400' : 'text-red-400'}>
              {token.priceChange24h >= 0 ? '+' : ''}{token.priceChange24h.toFixed(2)}%
            </span>
          </div>
        </td>
        
        <td className="py-3 px-4">
          <Popover content={
            <div className="space-y-1 text-sm">
              <div className="text-gray-400">Market Cap</div>
              <div className="text-white font-semibold">{formatMarketCap(token.marketCap)}</div>
              <div className="text-gray-400 mt-2">FDV</div>
              <div className="text-white font-semibold">{formatMarketCap(token.marketCap * 1.2)}</div>
            </div>
          }>
            <div className="text-white hover:text-blue-400 cursor-help">
              {formatMarketCap(token.marketCap)}
            </div>
          </Popover>
        </td>
        
        <td className="py-3 px-4 text-white">
          {formatMarketCap(token.volume24h)}
        </td>
        
        <td className="py-3 px-4 text-white">
          {formatMarketCap(token.liquidity)}
        </td>
        
        <td className="py-3 px-4">
          <span className="px-2 py-1 bg-gray-700 text-gray-300 rounded text-sm">
            {formatAge(token.age)}
          </span>
        </td>
        
        <td className="py-3 px-4 text-white">
          {token.holders.toLocaleString()}
        </td>
        
        <td className="py-3 px-4">
          <Tooltip label={`Buy: ${token.buyTxns} | Sell: ${token.sellTxns}`}>
            <div className="text-white cursor-help">
              {token.transactions.toLocaleString()}
            </div>
          </Tooltip>
        </td>
        
        <td className="py-3 px-4">
          <Popover content={
            <div className="space-y-2 text-sm">
              <div className="text-gray-400">Top 10 Holders</div>
              <div className="text-white font-semibold">{token.top10Holders.toFixed(1)}%</div>
              <div className="text-gray-400 mt-2">Dev Holding</div>
              <div className="text-white font-semibold">{token.devHolding.toFixed(1)}%</div>
              <div className="text-gray-400 mt-2">Insiders</div>
              <div className="text-white font-semibold">{token.insiders.toFixed(1)}%</div>
              <div className="text-gray-400 mt-2">Snipers</div>
              <div className="text-white font-semibold">{token.snipers.toFixed(1)}%</div>
            </div>
          }>
            <div className={`font-semibold ${
              token.top10Holders > 40 ? 'text-red-400' : 
              token.top10Holders > 20 ? 'text-yellow-400' : 'text-green-400'
            } cursor-help`}>
              {token.top10Holders.toFixed(1)}%
            </div>
          </Popover>
        </td>
        
        <td className="py-3 px-4">
          <div className={`font-semibold ${
            token.devHolding > 15 ? 'text-red-400' : 
            token.devHolding > 5 ? 'text-yellow-400' : 'text-green-400'
          }`}>
            {token.devHolding.toFixed(1)}%
          </div>
        </td>
        
        <td className="py-3 px-4">
          <div className="w-full bg-gray-700 rounded-full h-2">
            <div 
              className="bg-gradient-to-r from-blue-500 to-purple-500 h-2 rounded-full transition-all duration-500"
              style={{ width: `${token.bondingCurve}%` }}
            ></div>
          </div>
          <div className="text-xs text-gray-400 mt-1">{token.bondingCurve.toFixed(1)}%</div>
        </td>
        
        <td className="py-3 px-4">
          <button
            onClick={(e) => {
              e.stopPropagation();
              onQuickBuy(token);
            }}
            aria-label={`Buy ${token.symbol}`}
            className="px-3 py-1 bg-emerald-600 hover:bg-emerald-500 rounded-md text-sm font-semibold transition-transform active:scale-95"
          >
            Buy
          </button>
        </td>
      </tr>
    );
  }
);

TableRow.displayName = 'TableRow';

// ============================================================================
// MAIN APP COMPONENT
// ============================================================================

export default function TokenTable() {
  const [activeTab, setActiveTab] = useState<TabType>('new');
  const [sorting, setSorting] = useState<SortingState>([{ id: 'age', desc: false }]);
  const [tokens, setTokens] = useState<Token[]>([]);
  const [loading, setLoading] = useState(true);
  const [selectedToken, setSelectedToken] = useState<Token | null>(null);
  const [showModal, setShowModal] = useState(false);
  
  // Load initial data
  useEffect(() => {
    setLoading(true);
    setTimeout(() => {
      const mockTokens = Array.from({ length: 20 }, (_, i) => generateMockToken(i, activeTab));
      setTokens(mockTokens);
      setLoading(false);
    }, 800);
  }, [activeTab]);
  
  // WebSocket simulation for real-time updates
  useEffect(() => {
    const interval = setInterval(() => {
      setTokens(prev => prev.map(token => ({
        ...token,
        price: token.price * (1 + (Math.random() - 0.5) * 0.02),
        priceChange24h: token.priceChange24h + (Math.random() - 0.5) * 5,
        volume24h: token.volume24h * (1 + (Math.random() - 0.5) * 0.1)
      })));
    }, 3000);
    
    return () => clearInterval(interval);
  }, []);
  
  // sorting is handled by TanStack Table via `sorting` state
  
  const handleQuickBuy = useCallback((token: Token, quantity = 1) => {
    // mock behavior: in a production app this would call the trading/exchange API
    setToastMessage(`Quick buy initiated for ${token.symbol} x${quantity}`)
  }, []);
  // Read global search/filters from Redux
  const dispatch = useDispatch()
  const searchQuery = useSelector((s: RootState) => s.ui.searchQuery)
  const filters = useSelector((s: RootState) => s.ui.filters)
  const protocolsSelected = useSelector((s: RootState) => s.ui.protocols)
  const theme = useSelector((s: RootState) => s.ui.theme)

  const [showFiltersModal, setShowFiltersModal] = useState(false)

  const filteredTokens = useMemo(() => {
    let filtered = tokens.slice()
    if (searchQuery && searchQuery.trim() !== '') {
      const q = searchQuery.toLowerCase()
      filtered = filtered.filter(token => token.name.toLowerCase().includes(q) || token.symbol.toLowerCase().includes(q))
    }
    if (filters.maxAge != null) filtered = filtered.filter(t => t.age <= filters.maxAge!)
    if (filters.top10Max != null) filtered = filtered.filter(t => t.top10Holders <= filters.top10Max!)
    if (filters.minLiquidity != null) filtered = filtered.filter(t => t.liquidity >= filters.minLiquidity!)
    if (filters.minMarketCap != null) filtered = filtered.filter(t => t.marketCap >= filters.minMarketCap!)
    if (filters.honeypot) filtered = filtered.filter(t => !t.isHoneypot)
    // risk filter: low => only low; medium => low+medium; high => all
    if (filters.risk === 'low') filtered = filtered.filter(t => t.risk === 'low')
    if (filters.risk === 'medium') filtered = filtered.filter(t => t.risk === 'low' || t.risk === 'medium')
    // protocols filter
    if (protocolsSelected && protocolsSelected.length > 0) {
      filtered = filtered.filter(t => protocolsSelected.some(p => t.name.toLowerCase().includes(p.toLowerCase()) || t.symbol.toLowerCase().includes(p.toLowerCase())))
    }
    return filtered
  }, [tokens, searchQuery, filters, protocolsSelected])

  const handleGlobalQuickBuy = useCallback((quantity: number) => {
    if (quantity <= 0) {
      setToastMessage('Quantity must be greater than 0')
      return
    }
    filteredTokens.forEach(t => handleQuickBuy(t, quantity))
  }, [filteredTokens, handleQuickBuy])

  // shared quantity for quick buys
  const [quantity, setQuantity] = useState<number | ''>(1)

  // toast for non-blocking feedback
  const [toastMessage, setToastMessage] = useState<string | null>(null)
  useEffect(() => {
    if (!toastMessage) return
    const t = setTimeout(() => setToastMessage(null), 2000)
    return () => clearTimeout(t)
  }, [toastMessage])

  // TanStack Table columns
  const columnHelper = createColumnHelper<Token>();
  const columns = useMemo<ColumnDef<Token, any>[]>(() => [
    columnHelper.display({ id: 'pair', header: 'Token', cell: (info: any) => info.row.original }),
    columnHelper.accessor('price', { header: 'Price' }),
    columnHelper.accessor('priceChange24h', { header: '24h %' }),
    columnHelper.accessor('marketCap', { header: 'Market Cap' }),
    columnHelper.accessor('volume24h', { header: 'Volume' }),
    columnHelper.accessor('liquidity', { header: 'Liquidity' }),
    columnHelper.accessor('age', { header: 'Age' }),
    columnHelper.accessor('holders', { header: 'Holders' }),
    columnHelper.accessor('transactions', { header: 'Txns' }),
    columnHelper.accessor('top10Holders', { header: 'Top 10%' }),
    columnHelper.accessor('devHolding', { header: 'Dev%' }),
    columnHelper.accessor('bondingCurve', { header: 'Bonding' }),
    columnHelper.display({ id: 'action', header: 'Action', cell: () => null })
  ], [columnHelper]);

  const table = useReactTable({
    data: filteredTokens,
    columns,
    state: { sorting },
    onSortingChange: setSorting,
    getCoreRowModel: getCoreRowModel(),
    getSortedRowModel: getSortedRowModel()
  });
  
  const SortIcon = ({ columnId }: { columnId: string }) => {
    const col = table.getColumn(columnId as any);
    const sorted = col?.getIsSorted();
    if (!sorted) return <ChevronDown className="w-4 h-4 text-gray-500" />;
    return sorted === 'asc' ? <ChevronUp className="w-4 h-4 text-blue-400" /> : <ChevronDown className="w-4 h-4 text-blue-400" />;
  };
  
  return (
    <div className="w-full min-h-screen bg-[#0a0a0f] text-white p-4 md:p-6 lg:p-8 pb-32">
      <div className="app-container">
        
        {/* Tabs */}
        {/* Live & Trending badges */}
        <div className="flex items-center justify-between mb-3">
          <div />
          <div className="flex items-center gap-4">
            <div className="flex items-center gap-2 text-sm text-gray-300">
              <div className="w-2.5 h-2.5 rounded-full bg-green-400" />
              <div className="font-semibold">Live</div>
              <div className="text-gray-400">{filteredTokens.length}</div>
            </div>
            <div className="flex items-center gap-2 text-sm text-gray-300">
              <div className="font-semibold">Trending</div>
              <div className="text-gray-400">{filteredTokens.filter(t => Math.abs(t.priceChange24h) > 5).length}</div>
            </div>
          </div>
        </div>
        <div className="flex flex-wrap gap-2 mb-6 border-b border-gray-800">
          {[
            { id: 'new' as TabType, label: 'New Pairs', desc: 'Just launched' },
            { id: 'final' as TabType, label: 'Final Stretch', desc: '85-99% bonding' },
            { id: 'migrated' as TabType, label: 'Migrated', desc: 'On Raydium' }
          ].map(tab => (
            <button
              key={tab.id}
              onClick={() => setActiveTab(tab.id)}
              className={`px-6 py-3 rounded-t-lg font-semibold transition-all ${
                activeTab === tab.id
                  ? 'bg-gray-800 text-white border-b-2 border-purple-500'
                  : 'text-gray-400 hover:text-white hover:bg-gray-800/50'
              }`}
            >
              <div>{tab.label}</div>
              <div className="text-xs opacity-70">{tab.desc}</div>
            </button>
          ))}
        </div>
        {/* Search / QuickBuy / Filters bar (below tabs, above table) */}
        <div className="flex items-center gap-3 mb-4">
          <div className="w-full flex items-center">
            <div className="flex-1">
              <input
                type="text"
                placeholder="Search tokens or CA..."
                defaultValue={searchQuery}
                onChange={(e) => dispatch(setSearchQuery(e.target.value))}
                className="w-full pl-3 pr-3 py-2 bg-gray-800 border border-gray-700 rounded-lg text-sm placeholder-gray-400 focus:outline-none"
              />
            </div>

            <div className="ml-4 flex items-center gap-3">
              <GlobalQuickBuy quantity={quantity} onQuantityChange={setQuantity} onQuickBuyAll={handleGlobalQuickBuy} />
              <button onClick={() => setShowFiltersModal(true)} className="px-4 py-2 bg-gray-800 border border-gray-700 rounded-lg text-sm">Filters</button>
              <button onClick={() => dispatch(setTheme(theme === 'dark' ? 'light' : 'dark'))} className="px-4 py-2 bg-gray-800 border border-gray-700 rounded-lg text-sm">Settings</button>
            </div>
          </div>
        </div>
        
        
        
        {/* Table */}
        <div className="bg-gray-900 rounded-xl border border-gray-800 overflow-hidden shadow-2xl">
          <div className="overflow-x-auto">
            <table className="w-full">
              <thead className="bg-gray-800 sticky top-0 z-10">
                {table.getHeaderGroups().map((headerGroup: any) => (
                  <tr key={headerGroup.id}>
                    {headerGroup.headers.map((header: any) => (
                      <th key={header.id} colSpan={header.colSpan} className="py-4 px-4 text-left text-sm font-semibold text-gray-300 cursor-pointer hover:bg-gray-700 transition-colors select-none group">
                        {header.isPlaceholder ? null : (
                          <div
                            {...{
                              onClick: header.column.getToggleSortingHandler(),
                              className: 'flex items-center gap-2'
                            }}
                          >
                            <span>{header.column.columnDef.header as any}</span>
                            <SortIcon columnId={header.column.id} />
                            <Tooltip label={String(header.column.columnDef.header)}>
                              <span className="inline-block w-3 h-3 text-gray-500 opacity-0 group-hover:opacity-100 transition-opacity text-xs leading-none">i</span>
                            </Tooltip>
                          </div>
                        )}
                      </th>
                    ))}
                  </tr>
                ))}
              </thead>
              
              <tbody>
                {loading ? (
                  Array.from({ length: 10 }).map((_, i) => (
                    <tr key={i} className="border-b border-gray-800">
                      <td colSpan={13} className="py-3 px-4">
                        <Shimmer />
                      </td>
                    </tr>
                  ))
                ) : table.getRowModel().rows.length === 0 ? (
                  <tr>
                    <td colSpan={13} className="py-12 text-center text-gray-400">
                      No tokens found
                    </td>
                  </tr>
                ) : (
                  table.getRowModel().rows.map((row: any) => {
                    const token = row.original;
                    return (
                      <TableRow
                        key={token.id}
                        token={token}
                        onQuickBuy={(t, q) => handleQuickBuy(t, q ?? (Number(quantity) || 1))}
                        onClick={(t: Token) => {
                          setSelectedToken(t);
                          setShowModal(true);
                        }}
                      />
                    );
                  })
                )}
              </tbody>
            </table>
          </div>
        </div>
        
        {/* KPI Stats (glassmorphic cards) */}
        <div className="mt-6 grid grid-cols-2 md:grid-cols-4 gap-4">
          <div className="glass-card p-4 rounded-xl">
            <div className="text-gray-400 text-sm mb-1">Total Tokens</div>
            <div className="text-2xl font-bold text-white">{tokens.length}</div>
          </div>
          <div className="glass-card p-4 rounded-xl">
            <div className="text-gray-400 text-sm mb-1">Avg Market Cap</div>
            <div className="text-2xl font-bold text-white">{formatMarketCap(tokens.length ? tokens.reduce((sum, t) => sum + t.marketCap, 0) / tokens.length : 0)}</div>
          </div>
          <div className="glass-card p-4 rounded-xl">
            <div className="text-gray-400 text-sm mb-1">24h Volume</div>
            <div className="text-2xl font-bold text-white">{formatMarketCap(tokens.reduce((sum, t) => sum + t.volume24h, 0))}</div>
          </div>
          <div className="glass-card p-4 rounded-xl flex items-center justify-between">
            <div>
              <div className="text-gray-400 text-sm">Live</div>
              <div className="text-white font-semibold">Live</div>
            </div>
            <div className="ml-4 flex items-center gap-2">
              <div className="w-3 h-3 rounded-full bg-green-400 animate-pulse" />
            </div>
          </div>
        </div>

        <FiltersModal
          open={showFiltersModal}
          onClose={() => setShowFiltersModal(false)}
          value={filters as any}
          onApply={(v) => {
            // v already has the full FiltersState shape
            dispatch(setFiltersAction({
              maxAge: v.maxAge ?? null,
              top10Max: v.top10Max ?? null,
              minLiquidity: v.minLiquidity ?? null,
              minMarketCap: v.minMarketCap ?? null,
              honeypot: v.honeypot ?? false,
              risk: v.risk ?? 'low'
            }))
            setShowFiltersModal(false)
          }}
        />
      </div>
      
      {/* Modal */}
      <Modal isOpen={showModal} onClose={() => setShowModal(false)} token={selectedToken} />
      {/* Toast */}
      {toastMessage && (
        <div className="fixed right-4 bottom-20 z-50" role="status" aria-live="polite">
          <div className="toast">{toastMessage}</div>
        </div>
      )}
      
      {/* Custom CSS for shimmer animation */}
      <style jsx global>{`
        @keyframes shimmer { 0% { background-position: -200% 0; } 100% { background-position: 200% 0; } }
        .animate-shimmer { animation: shimmer 2s infinite; }

        /* Smooth scrollbar */
        ::-webkit-scrollbar { width: 8px; height: 8px; }
        ::-webkit-scrollbar-track { background: #1a1a1f; }
        ::-webkit-scrollbar-thumb { background: #4a4a5f; border-radius: 4px; }
        ::-webkit-scrollbar-thumb:hover { background: #5a5a6f; }

        /* Responsive table */
        @media (max-width: 1280px) {
          table { font-size: 0.875rem; }
          th, td { padding: 0.5rem 0.75rem !important; }
        }

        @media (max-width: 768px) {
          table { font-size: 0.75rem; }
          th, td { padding: 0.375rem 0.5rem !important; }
          .w-8.h-8 { width: 1.5rem !important; height: 1.5rem !important; }
        }
      `}</style>
    </div>
  )
}
