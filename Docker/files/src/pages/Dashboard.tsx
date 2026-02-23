
import React, { useState, useMemo, useRef, useEffect } from 'react';
import { useNavigate, useLocation } from 'react-router-dom';
import { Period } from '../types';
import { 
  Check, 
  TrendingUp, 
  Activity,
  X,
  Building,
  Search,
  ChevronDown
} from '../components/Icons';
import FlowDiagram from '../components/FlowDiagram';
import { Card, Button, PageHeader, Table, Thead, Tbody, Tr, Th, Td } from '../components/UI';
import { useTranslation } from '../contexts/LanguageContext';

import { transactionData } from '../data/transactions';
import { usageData } from '../data/usage';
import { topologyData } from '../data/topology';
import { companiesData } from '../data/companies';

type ChartPeriod = 'Week' | 'Month' | 'Year';

const SearchableDropdown: React.FC<{
  value: string;
  options: string[];
  onSelect: (val: string) => void;
  className?: string;
  placeholder?: string;
}> = ({ value, options, onSelect, className, placeholder }) => {
  const [isOpen, setIsOpen] = useState(false);
  const [searchTerm, setSearchTerm] = useState('');
  const dropdownRef = useRef<HTMLDivElement>(null);
  const searchInputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (dropdownRef.current && !dropdownRef.current.contains(event.target as Node)) {
        setIsOpen(false);
        setSearchTerm('');
      }
    };
    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  useEffect(() => {
    if (isOpen) {
        setTimeout(() => searchInputRef.current?.focus(), 50);
    }
  }, [isOpen]);

  const filteredOptions = options.filter(opt => 
    opt.toLowerCase().includes(searchTerm.toLowerCase())
  );

  return (
    <div className={`relative ${className}`} ref={dropdownRef}>
      <div 
        onClick={() => setIsOpen(!isOpen)}
        className={`flex items-center justify-between border px-3 h-8 text-[10px] font-bold uppercase tracking-wider cursor-pointer bg-white dark:bg-[#262626] rounded-md transition-all ${
          isOpen 
            ? 'border-[#474D22] ring-1 ring-[#474D22]/20' 
            : 'border-gray-200 hover:border-gray-300 dark:border-[#333]'
        } text-[#161616] dark:text-white min-w-[200px] shadow-sm`}
      >
        <span className="truncate mr-2">{value || placeholder}</span>
        <ChevronDown size={14} className={`text-gray-500 transition-transform duration-200 ${isOpen ? 'rotate-180' : ''}`} />
      </div>
      
      {isOpen && (
        <div className="absolute top-full left-0 bg-white dark:bg-[#262626] shadow-xl z-[100] border border-gray-200 dark:border-[#333] mt-1 rounded-md overflow-hidden min-w-[200px]">
            <div className="p-2 border-b border-gray-100 dark:border-[#333]">
                <div className="flex items-center bg-gray-50 dark:bg-[#1A1A1A] rounded-[4px] px-2 h-7 border border-transparent focus-within:border-brand-medium transition-colors">
                    <Search size={12} className="text-gray-400 mr-2" />
                    <input
                        ref={searchInputRef}
                        type="text"
                        className="bg-transparent border-none outline-none text-[10px] w-full text-[#161616] dark:text-white placeholder-gray-400 uppercase tracking-wider font-bold"
                        placeholder="SEARCH..."
                        value={searchTerm}
                        onChange={(e) => setSearchTerm(e.target.value)}
                        onClick={(e) => e.stopPropagation()} 
                    />
                </div>
            </div>
          <div className="max-h-48 overflow-y-auto custom-scrollbar">
            {filteredOptions.length > 0 ? (
                filteredOptions.map((option) => (
                <div
                    key={option}
                    onClick={() => {
                        onSelect(option);
                        setIsOpen(false);
                        setSearchTerm('');
                    }}
                    className={`px-3 py-2 text-[10px] font-bold uppercase tracking-wider cursor-pointer hover:bg-gray-50 dark:hover:bg-[#353535] ${
                        value === option 
                        ? 'bg-[#F4F4F4] dark:bg-[#353535] text-[#474D22] dark:text-white' 
                        : 'text-gray-600 dark:text-gray-400'
                    }`}
                >
                    {option}
                </div>
                ))
            ) : (
                <div className="px-3 py-2 text-[10px] text-gray-400 italic">No matches</div>
            )}
          </div>
        </div>
      )}
    </div>
  );
};

// --- Digital Transformation Chart Component ---

const DigitalTransformationChart: React.FC = () => {
  const [period, setPeriod] = useState<ChartPeriod>('Month');
  const [selectedCompany, setSelectedCompany] = useState<string>('All');
  const [hoveredIndex, setHoveredIndex] = useState<number | null>(null);
  const { t } = useTranslation();

  // Mock Data Generator for "Transformation Story"
  const chartData = useMemo(() => {
    const dataPoints = period === 'Week' ? 7 : period === 'Month' ? 30 : 12;
    const labels = period === 'Week' 
      ? ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'] 
      : period === 'Year' 
        ? ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec']
        : Array.from({length: 30}, (_, i) => `Day ${i + 1}`);

    return labels.map((label, i) => {
      const progress = i / (dataPoints - 1);
      
      // Generate varying total volume
      const totalVolume = Math.floor(1000 + Math.random() * 600 + Math.sin(i * 0.8) * 300);
      
      // Calculate Digital Share
      // Starts around 40% and grows to ~90%, with some random fluctuation per bar
      const baseTrend = 0.4 + (0.5 * (progress * progress)); // Accelerating adoption
      const randomFluctuation = (Math.random() * 0.15) - 0.075; // +/- 7.5% noise
      let digitalShare = baseTrend + randomFluctuation;
      digitalShare = Math.max(0.2, Math.min(0.98, digitalShare)); // Clamp

      // Calculate concrete values
      const digitalTotal = Math.floor(totalVolume * digitalShare);
      const print = totalVolume - digitalTotal;
      
      // Split digital between eBill and Email
      const ebill = Math.floor(digitalTotal * 0.7);
      const email = digitalTotal - ebill;
      
      // Calculate exact adoption rate based on these specific bars
      const adoptionRate = (digitalTotal / totalVolume) * 100;

      return { label, print, ebill, email, total: totalVolume, adoptionRate };
    });
  }, [period]);

  // SVG Config
  const width = 1000;
  const height = 300;
  const padding = { top: 40, right: 60, bottom: 40, left: 60 };
  const chartWidth = width - padding.left - padding.right;
  const chartHeight = height - padding.top - padding.bottom;

  // Scales - Use 1.05 to fill vertical space better
  const maxVolume = Math.max(...chartData.map(d => d.total)) * 1.05;
  const xStep = chartWidth / (chartData.length || 1);
  const barWidth = Math.max(4, Math.min(xStep * 0.6, 40));

  // Colors
  const colors = {
    ebill: '#0EA5E9', // Deep Sky Blue (unchanged)
    email: '#10B981', // Emerald Green
    print: '#8B5CF6', // Vivid Violet
    line: '#F59E0B'   // Amber (warm contrast)
  };

  const companyOptions = useMemo(() => ['All', ...companiesData.map(c => c.name)], []);

  const getSmoothPath = (data: typeof chartData) => {
    const points = data.map((d, i) => ({
        x: padding.left + (i * xStep) + (xStep / 2),
        // Position line at the top of the bar (total volume)
        y: padding.top + chartHeight - ((d.total / maxVolume) * chartHeight)
    }));

    if (points.length === 0) return "";
    if (points.length === 1) return `M ${points[0].x} ${points[0].y}`;

    let d = `M ${points[0].x} ${points[0].y}`;

    for (let i = 0; i < points.length - 1; i++) {
        const p0 = points[i === 0 ? 0 : i - 1];
        const p1 = points[i];
        const p2 = points[i + 1];
        const p3 = points[i + 2] || p2;

        // Using tension 4 for a curve that follows peaks nicely but smoother than straight lines
        const tension = 4;
        const cp1x = p1.x + (p2.x - p0.x) / tension;
        const cp1y = p1.y + (p2.y - p0.y) / tension;

        const cp2x = p2.x - (p3.x - p1.x) / tension;
        const cp2y = p2.y - (p3.y - p1.y) / tension;

        d += ` C ${cp1x} ${cp1y}, ${cp2x} ${cp2y}, ${p2.x} ${p2.y}`;
    }
    return d;
  };

  return (
    <div className="p-6 h-full flex flex-col justify-between bg-white dark:bg-[#161616] text-[#161616] dark:text-white rounded-[6px] relative transition-colors duration-300">
      
      {/* Header Controls */}
      <div className="flex items-center justify-between mb-2 z-10 relative">
        <div className="flex flex-col gap-1">
           <h3 className="text-lg font-bold uppercase tracking-tight">Digital Transformation Journey</h3>
           <p className="text-[10px] text-gray-500 font-bold uppercase tracking-widest">Physical vs. Digital Volume & Adoption Rate</p>
        </div>
        
        <div className="flex items-center gap-4">
            <SearchableDropdown 
                value={selectedCompany} 
                options={companyOptions} 
                onSelect={setSelectedCompany} 
                placeholder="Select Company"
            />
            <div className="flex bg-gray-100 dark:bg-white/5 p-1 rounded-lg">
                {(['Week', 'Month', 'Year'] as ChartPeriod[]).map((p) => (
                <button
                    key={p}
                    onClick={() => setPeriod(p)}
                    className={`px-3 py-1 text-[10px] font-bold uppercase tracking-widest rounded-md transition-all ${
                    period === p 
                        ? 'bg-[#474D22] text-white shadow-sm' 
                        : 'text-gray-500 hover:text-[#161616] dark:hover:text-white'
                    }`}
                >
                    {t(p.toLowerCase() as any)}
                </button>
                ))}
            </div>
        </div>
      </div>
      
      {/* Chart Area */}
      <div className="relative w-full flex-1 min-h-[220px] select-none">
        <svg viewBox={`0 0 ${width} ${height}`} className="w-full h-full overflow-visible">
            <defs>
                <filter id="shadow" x="-20%" y="-20%" width="140%" height="140%">
                    <feDropShadow dx="0" dy="2" stdDeviation="2" floodColor="rgba(0,0,0,0.2)" />
                </filter>
            </defs>

            {/* Grid Lines & Left Y Axis (Volume) */}
            {[0, 0.25, 0.5, 0.75, 1].map((tick) => {
                const y = padding.top + chartHeight - (tick * chartHeight);
                const val = Math.round(tick * maxVolume);
                return (
                    <g key={`y-vol-${tick}`}>
                        <line x1={padding.left} y1={y} x2={width - padding.right} y2={y} strokeWidth="1" strokeDasharray="4 4" className="stroke-gray-100 dark:stroke-[#333]" />
                        <text x={padding.left - 10} y={y + 4} textAnchor="end" className="text-[10px] fill-gray-400 dark:fill-gray-500 font-mono">
                            {val >= 1000 ? (val/1000).toFixed(1) + 'k' : val}
                        </text>
                    </g>
                );
            })}

            {/* Right Y Axis (Percentage) */}
            {[0, 25, 50, 75, 100].map((tick) => {
                const y = padding.top + chartHeight - ((tick / 100) * chartHeight);
                return (
                    <text key={`y-perc-${tick}`} x={width - padding.right + 10} y={y + 4} textAnchor="start" className="text-[10px] fill-red-800/60 dark:fill-red-400/60 font-mono">
                        {tick}%
                    </text>
                );
            })}

            {/* Stacked Bars */}
            {chartData.map((d, i) => {
                const x = padding.left + (i * xStep) + (xStep - barWidth) / 2;
                
                // Calculate heights relative to total chart height
                const hEbill = (d.ebill / maxVolume) * chartHeight;
                const hEmail = (d.email / maxVolume) * chartHeight;
                const hPrint = (d.print / maxVolume) * chartHeight;

                // Stack positions (Bottom Up: eBill -> Email -> Print)
                // eBill at bottom
                const yEbill = padding.top + chartHeight - hEbill;
                const yEmail = yEbill - hEmail;
                const yPrint = yEmail - hPrint;

                const isHovered = hoveredIndex === i;

                return (
                    <g key={`bar-group-${i}`} onMouseEnter={() => setHoveredIndex(i)} onMouseLeave={() => setHoveredIndex(null)} className="cursor-pointer transition-opacity duration-200">
                        {/* eBill Bar */}
                        <rect x={x} y={yEbill} width={barWidth} height={hEbill} fill={colors.ebill} className={`${hoveredIndex !== null && !isHovered ? 'opacity-40' : 'opacity-100'}`} />
                        {/* Email Bar */}
                        <rect x={x} y={yEmail} width={barWidth} height={hEmail} fill={colors.email} className={`${hoveredIndex !== null && !isHovered ? 'opacity-40' : 'opacity-100'}`} />
                        {/* Print Bar */}
                        <rect x={x} y={yPrint} width={barWidth} height={hPrint} fill={colors.print} rx="1" className={`${hoveredIndex !== null && !isHovered ? 'opacity-40' : 'opacity-100'}`} />
                        
                        {/* Invisible Hit Area */}
                        <rect x={padding.left + (i * xStep)} y={padding.top} width={xStep} height={chartHeight} fill="transparent" />
                    </g>
                );
            })}

            {/* Line Chart (Total Volume Trend) - Smoothed */}
            <path 
                d={getSmoothPath(chartData)}
                fill="none"
                stroke={colors.line}
                strokeWidth="3"
                strokeLinecap="round"
                strokeLinejoin="round"
                className="drop-shadow-sm transition-all duration-500 ease-in-out"
            />

            {/* Line Markers - Only show on hover */}
            {chartData.map((d, i) => {
                const x = padding.left + (i * xStep) + (xStep / 2);
                // Position marker at total volume height
                const y = padding.top + chartHeight - ((d.total / maxVolume) * chartHeight);
                const isHovered = hoveredIndex === i;
                
                return (
                    <rect 
                        key={`dot-${i}`}
                        x={x - 3} 
                        y={y - 3} 
                        width={6}
                        height={6}
                        fill={isHovered ? '#fff' : colors.line}
                        stroke={colors.line}
                        strokeWidth="2"
                        className={`transition-all duration-200 ${isHovered ? 'opacity-100 scale-125' : 'opacity-0'}`}
                    />
                );
            })}

            {/* X Axis Labels */}
            {chartData.map((d, i) => {
                let showLabel = true;
                if (period === 'Month' && i % 4 !== 0) showLabel = false; // Sparsity for month view

                if (!showLabel) return null;
                const x = padding.left + (i * xStep) + (xStep / 2);
                
                return (
                    <text 
                        key={`label-${i}`} 
                        x={x} 
                        y={height - 15} 
                        textAnchor="middle" 
                        className={`text-[10px] font-bold uppercase tracking-wider transition-colors ${hoveredIndex === i ? 'fill-brand-dark dark:fill-white' : 'fill-gray-400 dark:fill-gray-500'}`}
                    >
                        {d.label}
                    </text>
                );
            })}

            {/* Tooltip */}
            {hoveredIndex !== null && (
                <g pointerEvents="none" className="transition-opacity duration-200">
                    {(() => {
                        const d = chartData[hoveredIndex];
                        const x = padding.left + (hoveredIndex * xStep) + (xStep / 2);
                        // Position tooltip based on where the mouse likely is (top of the highest bar or line)
                        // Let's float it top center of the column area
                        const y = padding.top; 

                        // Tooltip Box
                        const boxWidth = 140;
                        const boxHeight = 95;
                        // Keep tooltip within bounds
                        let tx = x - boxWidth / 2;
                        if (tx < 10) tx = 10;
                        if (tx + boxWidth > width - 10) tx = width - boxWidth - 10;

                        return (
                            <g transform={`translate(${tx}, ${y})`}>
                                <rect width={boxWidth} height={boxHeight} rx="4" fill="#161616" fillOpacity="0.95" filter="url(#shadow)" stroke="#333" />
                                <text x={boxWidth/2} y="20" textAnchor="middle" className="fill-white text-[11px] font-bold uppercase tracking-wider">{d.label}</text>
                                
                                {/* Adoption Rate */}
                                <text x="15" y="40" className="fill-red-400 text-[10px] font-bold">Adoption: {d.adoptionRate.toFixed(1)}%</text>
                                
                                {/* Breakdown */}
                                <g transform="translate(15, 55)">
                                    <rect width="8" height="8" fill={colors.print} />
                                    <text x="15" y="7" className="fill-gray-300 text-[9px]">Print: {d.print}</text>
                                    
                                    <rect y="13" width="8" height="8" fill={colors.ebill} />
                                    <text x="15" y="20" className="fill-gray-300 text-[9px]">eBill: {d.ebill}</text>

                                    <rect y="26" width="8" height="8" fill={colors.email} />
                                    <text x="15" y="33" className="fill-gray-300 text-[9px]">Email: {d.email}</text>
                                </g>
                            </g>
                        );
                    })()}
                </g>
            )}
        </svg>
      </div>

      {/* Legend */}
      <div className="flex flex-wrap justify-center gap-6 mt-2 pt-2 border-t border-gray-200 dark:border-[#333] relative z-10">
         {[
            { label: 'eBill', color: colors.ebill },
            { label: 'Email', color: colors.email },
            { label: 'Print (Legacy)', color: colors.print },
            { label: 'Adoption %', color: colors.line, isLine: true }
         ].map((item, i) => (
             <div key={i} className="flex items-center gap-2">
                {item.isLine ? (
                    <div className="w-4 h-0.5 bg-red-600 relative flex items-center justify-center">
                        <div className="w-1.5 h-1.5 bg-red-600"></div>
                    </div>
                ) : (
                    <div className="w-3 h-3 rounded-[1px]" style={{ backgroundColor: item.color }}></div>
                )}
                <span className="text-[10px] font-bold text-gray-500 dark:text-gray-400 uppercase tracking-widest">{item.label}</span>
             </div>
         ))}
      </div>
    </div>
  );
};

const Dashboard: React.FC = () => {
  const navigate = useNavigate();
  const location = useLocation();
  const [selectedPeriod, setSelectedPeriod] = useState<Period | 'Custom'>('Day');
  const [company, setCompany] = useState('OctoSuite Enterprise');
  const [status, setStatus] = useState('All');
  const [dateRange, setDateRange] = useState('Last 30 Days');
  const [showWelcome, setShowWelcome] = useState(false);
  const { t } = useTranslation();

  useEffect(() => {
    const params = new URLSearchParams(location.search);
    if (params.get('new') === 'true') {
      setShowWelcome(true);
    }
  }, [location]);

  // --- Chart Logic ---

  const filteredTransactions = useMemo(() => {
    return transactionData.transactions.filter(t => {
      const matchesStatus = status === 'All' || t.status === status;
      // Force 'Send' direction for Debtors only view
      const matchesDirection = t.direction === 'Send';
      return matchesStatus && matchesDirection;
    });
  }, [status]);

  const reactiveTopology = useMemo(() => {
    const nodes = [...topologyData.nodes];
    return nodes.map((node) => {
      const baseVal = parseFloat(node.value.replace('.', ''));
      const ledgerMultiplier = 1.0;
      const filterRatio = filteredTransactions.length / transactionData.transactions.length;
      const finalVal = Math.max(1, Math.floor(baseVal * ledgerMultiplier * (filterRatio + 0.3)));
      return { ...node, value: finalVal.toLocaleString().replace(',', '.') };
    });
  }, [status, filteredTransactions]);

  const primaryIngestionValue = useMemo(() => {
    const sum = reactiveTopology.reduce((acc, node) => {
      const numericVal = parseFloat(node.value.replace(/\./g, ''));
      return acc + numericVal;
    }, 0);
    return sum.toLocaleString().replace(',', '.');
  }, [reactiveTopology]);

  // Generate mock stats for top companies
  const companyStats = useMemo(() => {
    return companiesData.map(c => ({
        ...c,
        transactions: Math.floor(Math.random() * 10000) + 2000,
        volume: Math.floor(Math.random() * 5000000) + 100000,
        activeChannels: c.channels.filter(ch => ch.status === 'Active').length
    })).sort((a, b) => b.transactions - a.transactions);
  }, []);

  return (
    <div className="p-6 max-w-[1920px] mx-auto space-y-6">
      
      {showWelcome && (
        <div className="animate-in slide-in-from-top-4 duration-500 mb-6">
          <Card className="p-6 bg-green-50 dark:bg-green-900/10 border-green-200 dark:border-green-800 flex items-center justify-between shadow-lg">
            <div className="flex items-center gap-4">
              <div className="w-12 h-12 rounded-full bg-green-600 flex items-center justify-center text-white shadow-md">
                 <Check size={24} strokeWidth={3} />
              </div>
              <div>
                <h3 className="text-lg font-bold text-green-800 dark:text-green-300">Successfully completed onboarding</h3>
                <p className="text-sm text-green-700 dark:text-green-400 font-medium">Your multichannel gateway is live and configured for {company}.</p>
              </div>
            </div>
            <button onClick={() => setShowWelcome(false)} className="text-green-700 dark:text-green-400 hover:scale-110 transition-transform">
               <X size={20} />
            </button>
          </Card>
        </div>
      )}

      <PageHeader 
        title={t('gateway_dashboard')} 
        breadcrumbs={[{ label: t('main') }, { label: t('dashboard') }]}
      />

      <div className="grid grid-cols-1 xl:grid-cols-12 gap-6 items-stretch">
        {/* Main Gateway Visualization Card - Replaced with Digital Transformation Chart */}
        <div className="xl:col-span-9 flex flex-col">
          <Card overflowHidden className="flex flex-col flex-grow bg-white dark:bg-[#161616] p-0 border-t-4 border-t-[#474D22] min-h-[350px]">
             <DigitalTransformationChart />
          </Card>
        </div>

        {/* Right Column: Network Insights */}
        <div className="xl:col-span-3 flex flex-col">
          <Card overflowHidden className="p-0 flex flex-col h-full bg-white dark:bg-[#161616] border border-gray-200 dark:border-[#393939]">
            <div className="p-6 border-b border-gray-200 dark:border-[#333]">
              <div className="flex justify-between items-center">
                 <h3 className="text-lg font-bold tracking-wider text-[#161616] dark:text-white uppercase">Network Insights</h3>
                 <div className="p-2 bg-gray-100 dark:bg-white/10 rounded-full">
                    <Activity size={18} className="text-[#474D22] dark:text-white" />
                 </div>
              </div>
            </div>
            
            <div className="p-6 flex flex-col space-y-6 flex-grow">
                 {/* Total Companies */}
                 <div className="flex items-center justify-between group cursor-pointer hover:bg-gray-50 dark:hover:bg-white/5 p-2 rounded-lg transition-colors -mx-2">
                    <div className="flex items-center gap-4">
                        <div className="w-10 h-10 rounded-full bg-brand-light dark:bg-[#262626] flex items-center justify-center text-brand-dark dark:text-white border border-gray-200 dark:border-[#333]">
                            <Building size={18} />
                        </div>
                        <div>
                            <p className="text-[10px] font-bold uppercase tracking-widest text-gray-500 dark:text-gray-400">Total Companies</p>
                            <p className="text-2xl font-bold text-[#161616] dark:text-white mt-0.5">{companiesData.length}</p>
                        </div>
                    </div>
                    <div className="text-green-600 dark:text-green-400 text-xs font-bold flex items-center gap-1 bg-green-50 dark:bg-green-900/20 px-2 py-1 rounded-full border border-green-100 dark:border-green-900/30">
                        <TrendingUp size={12} /> +2
                    </div>
                 </div>

                 {/* Total Transactions */}
                 <div className="flex items-center justify-between group cursor-pointer hover:bg-gray-50 dark:hover:bg-white/5 p-2 rounded-lg transition-colors -mx-2">
                    <div className="flex items-center gap-4">
                        <div className="w-10 h-10 rounded-full bg-brand-light dark:bg-[#262626] flex items-center justify-center text-brand-dark dark:text-white border border-gray-200 dark:border-[#333]">
                            <TrendingUp size={18} />
                        </div>
                        <div>
                            <p className="text-[10px] font-bold uppercase tracking-widest text-gray-500 dark:text-gray-400">Transactions</p>
                            <p className="text-2xl font-bold text-[#161616] dark:text-white mt-0.5">{usageData.txe.used.toLocaleString()}</p>
                        </div>
                    </div>
                 </div>

                 {/* Active Gateways */}
                 <div className="flex items-center justify-between group cursor-pointer hover:bg-gray-50 dark:hover:bg-white/5 p-2 rounded-lg transition-colors -mx-2">
                    <div className="flex items-center gap-4">
                        <div className="w-10 h-10 rounded-full bg-brand-light dark:bg-[#262626] flex items-center justify-center text-brand-dark dark:text-white border border-gray-200 dark:border-[#333]">
                            <Check size={18} />
                        </div>
                        <div>
                            <p className="text-[10px] font-bold uppercase tracking-widest text-gray-500 dark:text-gray-400">Active Gateways</p>
                            <p className="text-2xl font-bold text-[#161616] dark:text-white mt-0.5">
                                {topologyData.connectivity.filter(c => c.isActive).length}
                            </p>
                        </div>
                    </div>
                 </div>
            </div>
          </Card>
        </div>
      </div>

      <div className="mt-6">
        <FlowDiagram 
          period={selectedPeriod} 
          onPeriodChange={setSelectedPeriod} 
          customNodes={reactiveTopology} 
          customIngestionValue={primaryIngestionValue}
          filters={{ company, view: 'debitor', status, dateRange }}
          onFilterChange={{
            setCompany,
            setView: () => {}, // No-op
            setStatus,
            setDateRange
          }}
        />
      </div>

      {/* Top Companies Table */}
      <div className="mt-6">
        <Card className="overflow-hidden border-t-4 border-t-brand-medium p-0">
            <div className="px-6 py-4 border-b border-gray-200 dark:border-[#393939] bg-white dark:bg-[#161616] flex justify-between items-center">
                <h3 className="font-bold text-brand-dark dark:text-white text-sm uppercase tracking-widest">{t('company_transaction_overview')}</h3>
                <Button variant="ghost" size="sm" onClick={() => navigate('/companies')}>{t('view_all')}</Button>
            </div>
            <Table>
                <Thead>
                    <Tr isHeader>
                        <Th>{t('company')}</Th>
                        <Th>{t('sector')}</Th>
                        <Th className="text-right">{t('transactions')}</Th>
                        <Th className="text-right">{t('volume')}</Th>
                        <Th className="text-center">{t('active_channels')}</Th>
                        <Th className="text-right">{t('status')}</Th>
                    </Tr>
                </Thead>
                <Tbody>
                    {companyStats.map((company) => (
                        <Tr key={company.id} onClick={() => navigate(`/companies/${company.id}`)} className="cursor-pointer hover:bg-gray-50 dark:hover:bg-[#1A1A1A]">
                            <Td>
                                <div className="flex items-center gap-3">
                                    <div className="w-8 h-8 rounded-full bg-brand-light dark:bg-[#262626] border border-gray-200 dark:border-[#333] flex items-center justify-center text-xs font-bold text-brand-dark dark:text-white">
                                        {company.logo}
                                    </div>
                                    <span className="font-bold text-brand-dark dark:text-white text-sm">{company.name}</span>
                                </div>
                            </Td>
                            <Td className="text-gray-600 dark:text-gray-300 text-xs">{company.sector}</Td>
                            <Td className="text-right font-mono text-brand-dark dark:text-white">{company.transactions.toLocaleString()}</Td>
                            <Td className="text-right font-mono text-gray-600 dark:text-gray-300">CHF {company.volume.toLocaleString()}</Td>
                            <Td className="text-center">
                                <span className="inline-flex items-center justify-center bg-gray-100 dark:bg-[#262626] text-gray-600 dark:text-gray-300 rounded-full px-2 py-0.5 text-xs font-bold border border-gray-200 dark:border-gray-800">
                                    {company.activeChannels}
                                </span>
                            </Td>
                            <Td className="text-right">
                                <span className={`px-2 py-0.5 rounded text-[10px] font-black uppercase tracking-widest border ${
                                    company.status === 'Active' 
                                    ? 'bg-green-50 text-green-700 border-green-200 dark:bg-green-900/20 dark:text-green-400 dark:border-green-900/30' 
                                    : 'bg-gray-100 text-gray-500 border-gray-200 dark:bg-[#262626] dark:text-gray-400 dark:border-[#333]'
                                }`}>
                                    {company.status}
                                </span>
                            </Td>
                        </Tr>
                    ))}
                </Tbody>
            </Table>
        </Card>
      </div>
    </div>
  );
};

export default Dashboard;
