import React, { useState, useRef, useEffect, useMemo } from 'react';
import { Upload, Filter, X, ChevronDown, Check, Mail, Zap, Archive, AlertCircle, Calendar, Search } from './Icons';
import { Period, ChannelType } from '../types';
import { useTranslation } from '../contexts/LanguageContext';
import { TRANSITIONS } from '../constants/theme';

interface SourceNodeProps {
  label: string;
  icon: React.ReactNode;
  value: string;
  errorCount?: number;
}

const SourceNode: React.FC<SourceNodeProps> = ({ label, icon, value, errorCount }) => (
  <div className="bg-[#F5F7FA] dark:bg-[#262626] border border-gray-200 dark:border-gray-700 p-4 w-[220px] h-[80px] hover:border-brand-medium transition-colors flex items-center justify-between relative z-20 group rounded-[6px]">
    <div className="flex items-center gap-3">
      <div className="w-10 h-10 rounded-full bg-white dark:bg-[#353535] flex items-center justify-center text-brand-medium group-hover:bg-brand-medium group-hover:text-white transition-colors">
        {icon}
      </div>
      <div className="flex flex-col">
        <p className="text-[10px] font-bold text-gray-500 dark:text-gray-400 uppercase tracking-widest leading-tight">{label}</p>
        <div className="flex items-center gap-2">
            <p className="text-lg font-light text-brand-dark dark:text-white leading-tight">{value}</p>
            {errorCount !== undefined && errorCount > 0 && (
                <div className="flex items-center gap-0.5 text-red-500 bg-red-50 dark:bg-red-900/20 px-1.5 py-0.5 rounded-full border border-red-100 dark:border-red-900/30" title="Errors">
                    <AlertCircle size={10} strokeWidth={2.5} />
                    <span className="text-[9px] font-bold">{errorCount}</span>
                </div>
            )}
        </div>
      </div>
    </div>
    
    {/* Dot for connection on the right */}
    <div className="absolute right-[-5px] top-1/2 -translate-y-1/2 w-2.5 h-2.5 bg-white border-2 border-brand-medium rounded-full z-30 hidden lg:block" />
  </div>
);

interface InboundNodeProps {
  incomingValue: string;
  outgoingValue: string;
  incomingErrorRate?: string;
  outgoingErrorRate?: string;
}

const InboundNode: React.FC<InboundNodeProps> = ({ incomingValue, outgoingValue, incomingErrorRate, outgoingErrorRate }) => {
  const { t } = useTranslation();
  return (
    <div className="flex flex-col items-center gap-0 relative group z-20">
       {/* Connection Dots - Centered vertically to match wires */}
      <div className="absolute left-[-5px] top-1/2 -translate-y-1/2 w-2.5 h-2.5 bg-white border-2 border-brand-medium rounded-full z-30 hidden lg:block" />
      <div className="absolute right-[-5px] top-1/2 -translate-y-1/2 w-2.5 h-2.5 bg-white border-2 border-brand-medium rounded-full z-30 hidden lg:block" />

      <div className="bg-[#F5F7FA] dark:bg-[#262626] w-[360px] border border-gray-300 dark:border-gray-600 relative transition-all duration-200 hover:border-brand-medium cursor-default rounded-[6px] overflow-hidden flex shadow-sm">
        
        {/* Left Section: Incoming */}
        <div className="flex-1 p-6 border-r border-gray-200 dark:border-gray-700 flex flex-col justify-between">
           <div className="flex items-center gap-2 mb-4">
              <div className="w-1.5 h-1.5 rounded-full bg-brand-medium" />
              <p className="text-[10px] font-bold uppercase tracking-widest text-gray-500 dark:text-gray-400">Total In</p>
           </div>
           <div>
              <p className="text-3xl font-light tracking-tight text-brand-dark dark:text-white leading-none">{incomingValue}</p>
              <div className="flex items-center justify-between mt-2">
                <p className="text-[10px] text-gray-400 uppercase tracking-wider font-medium">Ingested</p>
                {incomingErrorRate && (
                    <div className="flex items-center gap-1 text-red-600 dark:text-red-400 bg-red-50 dark:bg-red-900/10 px-1.5 py-0.5 rounded-[4px] border border-red-100 dark:border-red-900/20">
                        <AlertCircle size={10} strokeWidth={3} />
                        <span className="text-[9px] font-bold">{incomingErrorRate}</span>
                    </div>
                )}
              </div>
           </div>
        </div>

        {/* Right Section: Outgoing */}
        <div className="flex-1 p-6 flex flex-col justify-between bg-white dark:bg-[#1A1A1A]">
           <div className="flex items-center gap-2 mb-4">
              <div className="w-1.5 h-1.5 rounded-full bg-green-500" />
              <p className="text-[10px] font-bold uppercase tracking-widest text-gray-500 dark:text-gray-400">Total Out</p>
           </div>
           <div>
              <p className="text-3xl font-light tracking-tight text-brand-dark dark:text-white leading-none">{outgoingValue}</p>
              <div className="flex items-center justify-between mt-2">
                <p className="text-[10px] text-gray-400 mt-0 uppercase tracking-wider font-medium">Distributed</p>
                {outgoingErrorRate && (
                    <div className="flex items-center gap-1 text-red-600 dark:text-red-400 bg-red-50 dark:bg-red-900/10 px-1.5 py-0.5 rounded-[4px] border border-red-100 dark:border-red-900/20">
                        <AlertCircle size={10} strokeWidth={3} />
                        <span className="text-[9px] font-bold">{outgoingErrorRate}</span>
                    </div>
                )}
              </div>
           </div>
        </div>

        {/* Bottom Status Bar */}
        <div className="absolute bottom-0 left-0 right-0 h-1 bg-gradient-to-r from-brand-medium to-green-500 opacity-50" />
      </div>

      <div className="flex items-center gap-2 mt-3 bg-green-50 dark:bg-green-900/10 px-3 py-1 rounded-full border border-green-100 dark:border-green-900/20">
           <div className="w-1.5 h-1.5 bg-green-500 rounded-full animate-pulse" />
           <span className="text-[9px] font-bold uppercase tracking-widest text-green-700 dark:text-green-400">{t('ready_to_route')}</span>
      </div>
    </div>
  );
};

interface OutboundNodeProps {
  label: string;
  value: string;
  statusColor?: string;
  errorCount?: number;
}

const OutboundNode: React.FC<OutboundNodeProps> = ({ label, value, statusColor = '#71CFC4', errorCount = 0 }) => (
  <div className="bg-[#F5F7FA] dark:bg-[#262626] border border-gray-200 dark:border-gray-700 p-5 w-[260px] hover:border-brand-medium transition-colors relative group z-20 rounded-[6px]">
    <div className="absolute left-[-5px] top-1/2 -translate-y-1/2 w-2.5 h-2.5 bg-white border-2 border-brand-medium rounded-full z-30 hidden lg:block" />
    
    <div className="flex items-center justify-between mb-3">
      <p className="text-[10px] font-bold text-gray-500 dark:text-gray-400 uppercase tracking-widest">{label}</p>
      <div className="w-2 h-2 rounded-full" style={{ backgroundColor: statusColor }}></div>
    </div>
    
    <div className="flex items-end justify-between">
        <p className="text-3xl font-light text-brand-dark dark:text-white">{value}</p>
        
        {/* Error Rating Indicator */}
        <div className="flex flex-col items-end">
            <div className={`flex items-center gap-1.5 ${errorCount > 0 ? 'text-red-500' : 'text-gray-300 dark:text-gray-600'}`}>
                <AlertCircle size={14} />
                <span className="text-sm font-bold">{errorCount}</span>
            </div>
            <span className="text-[8px] font-bold uppercase tracking-widest text-gray-400 mt-0.5">Errors</span>
        </div>
    </div>
  </div>
);

const Dropdown: React.FC<{ 
  label: string; 
  value: string; 
  options: string[]; 
  onSelect: (val: string) => void; 
  className?: string; 
  searchable?: boolean;
}> = ({ label, value, options, onSelect, className, searchable }) => {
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
    if (isOpen && searchable) {
        setTimeout(() => searchInputRef.current?.focus(), 50);
    }
  }, [isOpen, searchable]);

  const filteredOptions = searchable 
    ? options.filter(opt => opt.toLowerCase().includes(searchTerm.toLowerCase()))
    : options;

  return (
    <div className={`flex flex-col gap-1.5 flex-1 min-w-[200px] relative ${className}`} ref={dropdownRef}>
      <label className="text-[10px] font-bold text-gray-500 dark:text-gray-400 uppercase tracking-widest">{label}</label>
      <div 
        onClick={() => setIsOpen(!isOpen)}
        className={`flex items-center justify-between border px-4 h-10 text-sm font-medium text-[#161616] dark:text-white ${TRANSITIONS} cursor-pointer bg-white dark:bg-[#262626] rounded-[6px] ${
          isOpen 
            ? 'border-[#474D22] ring-1 ring-[#474D22]' 
            : 'border-gray-200 hover:border-gray-300 dark:border-gray-700'
        }`}
      >
        <span className="truncate">{value}</span>
        <ChevronDown size={16} className={`text-gray-500 transition-transform duration-200 ${isOpen ? 'rotate-180' : ''}`} />
      </div>
      
      {isOpen && (
        <div className="absolute top-full left-0 right-0 bg-white dark:bg-[#262626] shadow-lg z-[100] border border-gray-200 dark:border-gray-700 mt-1 rounded-[6px] overflow-hidden">
          {searchable && (
            <div className="p-2 border-b border-gray-100 dark:border-[#333]">
                <div className="flex items-center bg-gray-50 dark:bg-[#1A1A1A] rounded-[4px] px-2 h-8 border border-transparent focus-within:border-brand-medium transition-colors">
                    <Search size={14} className="text-gray-400 mr-2" />
                    <input
                        ref={searchInputRef}
                        type="text"
                        className="bg-transparent border-none outline-none text-xs w-full text-[#161616] dark:text-white placeholder-gray-400"
                        placeholder="Search..."
                        value={searchTerm}
                        onChange={(e) => setSearchTerm(e.target.value)}
                        onClick={(e) => e.stopPropagation()} 
                    />
                </div>
            </div>
          )}
          <div className="max-h-60 overflow-y-auto custom-scrollbar">
            {filteredOptions.length > 0 ? (
                filteredOptions.map((option) => (
                <div
                    key={option}
                    onClick={() => {
                        onSelect(option);
                        setIsOpen(false);
                        setSearchTerm('');
                    }}
                    className={`px-4 h-10 flex items-center text-sm cursor-pointer hover:bg-gray-50 dark:hover:bg-[#353535] ${
                        value === option 
                        ? 'bg-[#F4F4F4] dark:bg-[#353535] text-[#474D22] dark:text-white font-bold' 
                        : 'text-gray-600 dark:text-gray-300'
                    }`}
                >
                    {option}
                </div>
                ))
            ) : (
                <div className="px-4 h-10 flex items-center text-xs text-gray-400 italic">No matches found</div>
            )}
          </div>
        </div>
      )}
    </div>
  );
};

const DateRangeSelector: React.FC<{ 
  label: string; 
  value: string; 
  onSelect: (val: string) => void; 
  className?: string; 
}> = ({ label, value, onSelect, className }) => {
  const [isOpen, setIsOpen] = useState(false);
  const wrapperRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (wrapperRef.current && !wrapperRef.current.contains(event.target as Node)) {
        setIsOpen(false);
      }
    };
    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  const presets = [
    'Last 1 Hour',
    'Last 2 Hours',
    'Last 3 Hours',
    'Today',
    'Last 3 Days',
    'Last 7 Days', 
    'Last 30 Days', 
    'This Month', 
    'Last Month', 
    'Year to Date'
  ];

  return (
    <div className={`flex flex-col gap-1.5 flex-[1.5] min-w-[200px] relative ${className}`} ref={wrapperRef}>
      <label className="text-[10px] font-bold text-gray-500 dark:text-gray-400 uppercase tracking-widest">{label}</label>
      <div 
        onClick={() => setIsOpen(!isOpen)}
        className={`flex items-center justify-between border px-4 h-10 text-sm font-medium text-[#161616] dark:text-white ${TRANSITIONS} cursor-pointer bg-white dark:bg-[#262626] rounded-[6px] ${
          isOpen 
            ? 'border-[#474D22] ring-1 ring-[#474D22]' 
            : 'border-gray-200 hover:border-gray-300 dark:border-gray-700'
        }`}
      >
        <div className="flex items-center gap-2 truncate">
           <Calendar size={16} className="text-gray-500" />
           <span>{value}</span>
        </div>
        <ChevronDown size={16} className={`text-gray-500 transition-transform duration-200 ${isOpen ? 'rotate-180' : ''}`} />
      </div>
      
      {isOpen && (
        <div className="absolute top-full left-0 right-0 bg-white dark:bg-[#262626] shadow-lg z-[100] border border-gray-200 dark:border-gray-700 mt-1 rounded-[6px] overflow-hidden p-2 min-w-[280px]">
           <div className="text-[10px] font-bold text-gray-400 uppercase tracking-widest px-2 py-2">Presets</div>
           <div className="grid grid-cols-2 gap-1">
             {presets.map(p => (
               <div 
                 key={p} 
                 onClick={() => { onSelect(p); setIsOpen(false); }}
                 className={`px-3 py-2 text-sm rounded-[4px] cursor-pointer hover:bg-gray-50 dark:hover:bg-[#353535] ${value === p ? 'bg-[#F4F4F4] dark:bg-[#353535] font-bold text-[#474D22] dark:text-white' : 'text-gray-600 dark:text-gray-300'}`}
               >
                 {p}
               </div>
             ))}
           </div>
           <div className="border-t border-gray-100 dark:border-[#393939] my-2"></div>
           <div className="text-[10px] font-bold text-gray-400 uppercase tracking-widest px-2 py-2">Custom Range</div>
           <div className="px-2 pb-2 space-y-3">
              <div className="flex flex-col gap-1">
                <label className="text-[9px] text-gray-400 uppercase font-bold">From</label>
                <input type="datetime-local" className="w-full text-xs p-1.5 border border-gray-200 dark:border-gray-700 rounded bg-transparent dark:text-white dark:[color-scheme:dark]" />
              </div>
              <div className="flex flex-col gap-1">
                <label className="text-[9px] text-gray-400 uppercase font-bold">To</label>
                <input type="datetime-local" className="w-full text-xs p-1.5 border border-gray-200 dark:border-gray-700 rounded bg-transparent dark:text-white dark:[color-scheme:dark]" />
              </div>
              <button 
                onClick={() => { onSelect('Custom Range'); setIsOpen(false); }}
                className="w-full bg-[#474D22] text-white text-xs font-bold py-2 rounded uppercase tracking-wider hover:bg-[#3A3F1C] transition-colors mt-1"
              >
                Apply
              </button>
           </div>
        </div>
      )}
    </div>
  );
};

interface FlowDiagramProps {
  period?: Period | 'Custom';
  onPeriodChange?: (p: Period | 'Custom') => void;
  customNodes?: { label: string; value: string }[];
  customIngestionValue?: string;
  filters?: {
    company: string;
    view: 'debitor' | 'creditor';
    status: string;
    dateRange?: string;
  };
  onFilterChange?: {
    setCompany: (v: string) => void;
    setView: (v: 'debitor' | 'creditor') => void;
    setStatus: (v: string) => void;
    setDateRange?: (v: string) => void;
  };
}

const FlowDiagram: React.FC<FlowDiagramProps> = ({ 
  period = 'Day', 
  customNodes, 
  customIngestionValue,
  filters,
  onFilterChange
}) => {
  const [isFilterOpen, setIsFilterOpen] = useState(false);
  const [selectedChannels, setSelectedChannels] = useState<Set<string>>(new Set(['eBill', 'eMail', 'Print']));
  const filterRef = useRef<HTMLDivElement>(null);
  const { t } = useTranslation();

  const toggleChannel = (channel: string) => {
    const next = new Set(selectedChannels);
    if (next.has(channel)) next.delete(channel);
    else next.add(channel);
    setSelectedChannels(next);
  };

  const getMultiplier = () => {
    switch (period) {
      case '1h': return 1;
      case '4h': return 3.5;
      case 'Day': return 12;
      case 'Week': return 70;
      case 'Month': return 300;
      case 'Year': return 3600;
      case 'Custom': return 15;
      default: return 12;
    }
  };

  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (filterRef.current && !filterRef.current.contains(event.target as Node)) {
        setIsFilterOpen(false);
      }
    };
    if (isFilterOpen) {
      document.addEventListener('mousedown', handleClickOutside);
    }
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, [isFilterOpen]);

  const m = getMultiplier();
  const val = (n: number) => Math.floor(n * m).toLocaleString().replace(/,/g, '.');

  const nodesToRender = customNodes || [
    { label: 'EBILL NETWORK', value: val(241) },
    { label: 'DIGITAL EMAIL', value: val(46) },
    { label: 'PHYSICAL PRINT', value: val(20) }
  ];

  // Calculate Outgoing and Errors
  const { outgoingTotal, nodesWithErrors, outgoingErrorRate } = useMemo(() => {
    const withErrors = nodesToRender.map(node => {
        // Pseudo-random error generation based on the value to keep it consistent-ish
        const numVal = parseInt(node.value.replace(/\./g, '')) || 0;
        const errorCount = Math.floor(numVal * 0.012) + (numVal % 3); // Approx 1.2% errors + randomness
        return { ...node, errorCount };
    });

    const totalOut = withErrors.reduce((acc, curr) => {
        return acc + (parseInt(curr.value.replace(/\./g, '')) || 0);
    }, 0);

    const totalErrors = withErrors.reduce((acc, curr) => acc + curr.errorCount, 0);
    const rate = totalOut > 0 ? (totalErrors / totalOut * 100).toFixed(1) + '%' : '0%';

    return { 
        outgoingTotal: totalOut.toLocaleString().replace(/,/g, '.'),
        nodesWithErrors: withErrors,
        outgoingErrorRate: rate
    };
  }, [nodesToRender]);

  const ingestionVal = customIngestionValue || val(833);

  // Derive inbound values based on total roughly
  const totalNum = parseInt(ingestionVal.replace(/\./g, '').replace(/,/g, '')) || 833;
  const inboundSftpVal = Math.floor(totalNum * 0.45);
  const inboundEmailVal = Math.floor(totalNum * 0.35);
  const inboundApiVal = Math.floor(totalNum * 0.20);

  const inboundSftp = inboundSftpVal.toLocaleString().replace(/,/g, '.');
  const inboundEmail = inboundEmailVal.toLocaleString().replace(/,/g, '.');
  const inboundApi = inboundApiVal.toLocaleString().replace(/,/g, '.');

  // Pseudo-random errors for inbound sources
  const errSftp = Math.floor(inboundSftpVal * 0.008); 
  const errEmail = Math.floor(inboundEmailVal * 0.015);
  const errApi = Math.floor(inboundApiVal * 0.002);

  return (
    <div className="w-full bg-white dark:bg-[#161616] border border-gray-200 dark:border-[#393939] rounded-[6px] overflow-hidden">
      
      {/* Integrated Filter Bar */}
      {filters && onFilterChange && (
        <div className="p-8 border-b border-gray-200 dark:border-[#393939] bg-white dark:bg-[#161616]">
          <div className="flex flex-wrap items-end gap-6">
            <Dropdown 
              label={t('company')} 
              value={filters.company} 
              options={['OctoSuite Enterprise', 'Global Admin', 'Partner Hub LLC']} 
              onSelect={onFilterChange.setCompany} 
              className="flex-[2] min-w-[240px]" 
              searchable={true}
            />
            
            {/* New Date Range Selector */}
            {filters.dateRange && onFilterChange.setDateRange && (
              <DateRangeSelector
                label="DATE RANGE"
                value={filters.dateRange}
                onSelect={onFilterChange.setDateRange}
              />
            )}

            <Dropdown 
              label={t('status')} 
              value={filters.status === 'All' ? 'All' : t(filters.status.toLowerCase() as any)} 
              options={['All', 'COMPLETED', 'PENDING', 'FAILED', 'REJECTED']} 
              onSelect={onFilterChange.setStatus} 
            />

            <div className="flex flex-col gap-1.5 relative" ref={filterRef}>
              <label className="text-[10px] font-bold text-gray-500 dark:text-gray-400 uppercase tracking-widest">{t('advanced_filter')}</label>
              <button
                onClick={() => setIsFilterOpen(!isFilterOpen)}
                className={`flex items-center gap-2 h-10 px-4 border text-sm font-medium transition-colors rounded-[6px] ${
                  isFilterOpen 
                    ? 'bg-brand-medium text-white border-brand-medium' 
                    : 'bg-white dark:bg-[#262626] border-gray-200 dark:border-gray-700 text-[#161616] dark:text-white hover:border-gray-400'
                }`}
              >
                <Filter size={16} />
                <span className="uppercase text-[10px] font-bold tracking-widest">{t('advanced_filter')}</span>
              </button>

              {isFilterOpen && (
                <div className="absolute top-full right-0 mt-1 w-[360px] bg-white dark:bg-[#262626] border border-gray-200 dark:border-gray-700 shadow-xl z-[110] rounded-[6px]">
                  <div className="p-6 space-y-8">
                    <div className="flex items-center justify-between border-b border-gray-200 dark:border-gray-700 pb-4">
                      <div className="flex items-center gap-2">
                        <Filter size={16} className="text-[#161616] dark:text-white" />
                        <h4 className="text-xs font-bold uppercase tracking-widest text-[#161616] dark:text-white">Filter Parameters</h4>
                      </div>
                      <button onClick={() => setIsFilterOpen(false)} className="hover:bg-gray-100 dark:hover:bg-[#353535] p-1 rounded-sm text-gray-500 dark:text-gray-400">
                        <X size={16} />
                      </button>
                    </div>

                    <div className="space-y-4">
                      <label className="text-[10px] font-bold uppercase tracking-widest text-gray-500 dark:text-gray-400">Enabled Channels</label>
                      <div className="flex flex-wrap gap-2">
                        {['eBill', 'eMail', 'Print'].map(chan => (
                          <button 
                            key={chan}
                            onClick={() => toggleChannel(chan)}
                            className={`px-3 py-2 text-[10px] font-bold uppercase tracking-wider border transition-all rounded-[4px] ${
                              selectedChannels.has(chan) 
                                ? 'bg-brand-medium text-white border-brand-medium' 
                                : 'bg-transparent text-gray-500 dark:text-gray-400 border-gray-300 dark:border-gray-600 hover:border-gray-400'
                            }`}
                          >
                            {chan}
                          </button>
                        ))}
                      </div>
                    </div>

                    <div className="flex gap-4 pt-4">
                      <button 
                        onClick={() => setIsFilterOpen(false)}
                        className="flex-1 border border-gray-300 dark:border-gray-600 py-3 text-[11px] font-bold uppercase hover:bg-gray-100 dark:hover:bg-[#353535] text-gray-600 dark:text-white rounded-[6px]"
                      >
                        Reset
                      </button>
                      <button 
                        onClick={() => setIsFilterOpen(false)}
                        className="flex-[2] bg-brand-dark text-white py-3 text-[11px] font-bold uppercase hover:bg-brand-medium transition-colors rounded-[6px]"
                      >
                        {t('update')}
                      </button>
                    </div>
                  </div>
                </div>
              )}
            </div>
          </div>
        </div>
      )}

      {/* Graph Area */}
      <div className="p-8 lg:p-12 min-h-[500px] flex items-center justify-center relative overflow-hidden">
        <div className="relative w-full flex flex-col lg:flex-row items-center justify-between gap-6 max-w-[1600px]">
          
          {/* Column 1: Inbound Sources */}
          <div className="flex flex-col gap-8 flex-shrink-0 z-10 justify-center h-[480px]">
            <SourceNode label="SFTP Upload" value={inboundSftp} icon={<Archive size={16} />} errorCount={errSftp} />
            <SourceNode label="eMail Gateway" value={inboundEmail} icon={<Mail size={16} />} errorCount={errEmail} />
            <SourceNode label="API Interface" value={inboundApi} icon={<Zap size={16} />} errorCount={errApi} />
          </div>

          {/* Lines: Sources -> Total Files */}
          <div className="hidden lg:block flex-1 h-[480px] relative pointer-events-none -mx-2">
            <svg className="w-full h-full" viewBox="0 0 100 100" preserveAspectRatio="none">
              {/* Converging lines from left 3 nodes to middle center */}
              <path d="M 0 27 C 50 27, 50 50, 100 50" fill="none" stroke="#717C26" strokeWidth="0.2" className="opacity-40" />
              <path d="M 0 50 C 50 50, 50 50, 100 50" fill="none" stroke="#717C26" strokeWidth="0.2" className="opacity-40" />
              <path d="M 0 73 C 50 73, 50 50, 100 50" fill="none" stroke="#717C26" strokeWidth="0.2" className="opacity-40" />
            </svg>
          </div>

          {/* Column 2: Total Files (Middle) - Now Split */}
          <div className="flex-shrink-0 z-10 relative">
            <InboundNode 
              incomingValue={ingestionVal} 
              outgoingValue={outgoingTotal}
              incomingErrorRate="0.4%"
              outgoingErrorRate={outgoingErrorRate}
            />
          </div>

          {/* Lines: Total Files -> Outbound */}
          <div className="hidden lg:block flex-1 h-[480px] relative pointer-events-none -mx-2">
             <svg className="w-full h-full" viewBox="0 0 100 100" preserveAspectRatio="none">
                {/* Diverging lines from middle (Y=50) to right 3 nodes */}
                <path d="M 0 50 C 50 50, 50 24, 100 24" fill="none" stroke="#717C26" strokeWidth="0.2" className="opacity-40" />
                <path d="M 0 50 C 50 50, 50 50, 100 50" fill="none" stroke="#717C26" strokeWidth="0.2" className="opacity-40" />
                <path d="M 0 50 C 50 50, 50 76, 100 76" fill="none" stroke="#717C26" strokeWidth="0.2" className="opacity-40" />
             </svg>
          </div>

          {/* Column 3: Outbound Insights with Errors */}
          <div className="flex flex-col gap-4 flex-shrink-0 z-10 h-[480px] justify-center">
            {nodesWithErrors.map((node, i) => (
               <OutboundNode 
                 key={i} 
                 label={node.label} 
                 value={node.value} 
                 errorCount={node.errorCount}
               />
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};

export default FlowDiagram;