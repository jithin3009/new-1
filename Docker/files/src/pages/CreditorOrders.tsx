
import React, { useState, useMemo } from 'react';
import {
  Search, Calendar, RefreshCw, ChevronLeft, ChevronRight, Send, Check, AlertCircle, SlidersHorizontal
} from '../components/Icons';
import { Card, Table, Thead, Tbody, Tr, Th, Td, PageHeader } from '../components/UI';
import { DocumentPreview } from '../components/DocumentPreview';
import { creditorOrdersData } from '../data/creditorOrders';
import { useTranslation } from '../contexts/LanguageContext';

const CreditorOrders: React.FC = () => {
  const { t } = useTranslation();
  const [activeTab, setActiveTab] = useState('All');
  const [selectedOrder, setSelectedOrder] = useState<any>(null);
  const [selectedIds, setSelectedIds] = useState<Set<string>>(new Set());
  const [filters, setFilters] = useState<Record<string, string>>({});
  const [globalSearch, setGlobalSearch] = useState('');

  const tabs = [
    { id: 'All', label: 'all' },
    { id: 'Sent', label: 'sent' },
    { id: 'Failed', label: 'failed' }
  ];

  const formatSwissCurrency = (val: string) => {
    if (val === '-') return '-';
    const num = parseFloat(val);
    return new Intl.NumberFormat('de-CH', { minimumFractionDigits: 2, maximumFractionDigits: 2 }).format(num) + ' CHF';
  };

  const handleFilterChange = (key: string, value: string) => {
    setFilters(prev => ({ ...prev, [key]: value }));
  };

  const filteredData = useMemo(() => {
    return creditorOrdersData.filter(item => {
      if (activeTab === 'Sent' && item.status !== 'DONE') return false;
      if (activeTab === 'Failed' && item.status !== 'ERROR') return false;

      if (globalSearch) {
        const searchLower = globalSearch.toLowerCase();
        const matchesGlobal =
          item.orderNumber.toLowerCase().includes(searchLower) ||
          item.customer.toLowerCase().includes(searchLower) ||
          item.title.toLowerCase().includes(searchLower);
        if (!matchesGlobal) return false;
      }

      return Object.entries(filters).every(([key, value]) => {
        if (!value) return true;
        const itemValue = String(item[key as keyof typeof item] || '').toLowerCase();
        return itemValue.includes(String(value).toLowerCase());
      });
    });
  }, [activeTab, filters, globalSearch]);

  const selectableItems = filteredData.filter(i => i.status !== 'DONE');

  const toggleSelectAll = () => {
    if (selectedIds.size === selectableItems.length && selectableItems.length > 0) {
      setSelectedIds(new Set());
    } else {
      setSelectedIds(new Set(selectableItems.map(i => i.id)));
    }
  };

  const toggleSelectRow = (e: React.MouseEvent, id: string) => {
    e.stopPropagation();
    const newSelected = new Set(selectedIds);
    if (newSelected.has(id)) {
      newSelected.delete(id);
    } else {
      newSelected.add(id);
    }
    setSelectedIds(newSelected);
  };

  if (selectedOrder) {
    return <DocumentPreview type="ORDER" document={selectedOrder} onBack={() => setSelectedOrder(null)} />;
  }

  return (
    <div className="p-6 space-y-4 max-w-[1800px] mx-auto animate-in fade-in duration-500">
      <PageHeader
        title={t('order_management')}
        breadcrumbs={[
          { label: t('creditors') },
          { label: t('orders') }
        ]}
      />

      <Card className="overflow-hidden border-t-4 border-t-brand-medium">
        <div className="px-6 py-4 border-b border-gray-200 dark:border-[#393939] bg-white dark:bg-[#161616] flex flex-wrap items-center justify-between gap-4">
          <div className="flex items-center gap-1 bg-[#F5F7FA] dark:bg-[#262626] p-1 rounded-md">
            {tabs.map(tab => (
              <button
                key={tab.id}
                onClick={() => setActiveTab(tab.id)}
                className={`h-8 px-4 text-[10px] font-bold uppercase tracking-widest transition-all rounded-sm ${activeTab === tab.id
                  ? 'bg-white dark:bg-[#161616] text-brand-dark dark:text-white shadow-sm'
                  : 'text-gray-500 hover:text-brand-dark dark:hover:text-white'
                  }`}
              >
                {t(tab.label as any)}
              </button>
            ))}
          </div>

          <div className="flex items-center gap-3">
            <div className="relative group">
              <Search size={14} className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400 group-focus-within:text-brand-medium transition-colors" />
              <input
                type="text"
                placeholder={t('search_orders')}
                value={globalSearch}
                onChange={(e) => setGlobalSearch(e.target.value)}
                className="h-9 pl-9 pr-4 bg-[#F5F7FA] dark:bg-[#262626] border border-transparent focus:border-brand-medium focus:bg-white dark:focus:bg-[#1F1F1F] rounded-sm text-xs w-64 outline-none transition-all"
              />
            </div>
            <button className="h-9 w-9 flex items-center justify-center bg-[#F5F7FA] dark:bg-[#262626] hover:bg-brand-medium hover:text-white text-gray-500 dark:text-gray-400 rounded-sm transition-colors" title={t('advanced_search')}>
              <SlidersHorizontal size={14} />
            </button>
            <button className="h-9 w-9 flex items-center justify-center bg-[#F5F7FA] dark:bg-[#262626] hover:text-brand-dark dark:hover:text-white text-gray-500 dark:text-gray-400 rounded-sm transition-colors" title={t('auto_refresh')}>
              <RefreshCw size={14} />
            </button>

            <div className="h-4 w-px bg-gray-300 dark:bg-gray-700 mx-1"></div>

            <button
              disabled={selectedIds.size === 0}
              className={`h-9 px-6 flex items-center gap-2 text-[10px] font-bold uppercase tracking-widest rounded-sm transition-all ${selectedIds.size > 0
                ? 'bg-brand-dark text-white hover:bg-brand-medium shadow-md'
                : 'bg-gray-100 dark:bg-[#262626] text-gray-400 cursor-not-allowed'
                }`}
            >
              <Send size={12} /> {t('send')}
            </button>
          </div>
        </div>

        <Table>
          <Thead>
            <Tr isHeader>
              <Th className="w-12 !px-6 text-center">
                <input
                  type="checkbox"
                  checked={selectedIds.size === selectableItems.length && selectableItems.length > 0}
                  onChange={toggleSelectAll}
                  className="w-4 h-4 rounded-sm border-gray-300 text-brand-medium focus:ring-0 cursor-pointer accent-brand-medium"
                />
              </Th>
              <Th>
                <div className="flex flex-col gap-1.5 pb-1">
                  <span className="text-[10px] font-bold uppercase text-gray-500">{t('order_number')}</span>
                  <input
                    className="w-full bg-white dark:bg-[#1F1F1F] border border-gray-200 dark:border-gray-700 rounded-sm h-7 text-[10px] px-2 focus:outline-none focus:border-brand-medium transition-colors"
                    placeholder={t('filter') + "..."}
                    onChange={(e) => handleFilterChange('orderNumber', e.target.value)}
                  />
                </div>
              </Th>
              <Th>
                <div className="flex flex-col gap-1.5 pb-1">
                  <span className="text-[10px] font-bold uppercase text-gray-500">{t('customer_vendor')}</span>
                  <input
                    className="w-full bg-white dark:bg-[#1F1F1F] border border-gray-200 dark:border-gray-700 rounded-sm h-7 text-[10px] px-2 focus:outline-none focus:border-brand-medium transition-colors"
                    placeholder={t('filter') + "..."}
                    onChange={(e) => handleFilterChange('customer', e.target.value)}
                  />
                </div>
              </Th>
              <Th>
                <div className="flex flex-col gap-1.5 pb-1">
                  <span className="text-[10px] font-bold uppercase text-gray-500">{t('description')}</span>
                  <input
                    className="w-full bg-white dark:bg-[#1F1F1F] border border-gray-200 dark:border-gray-700 rounded-sm h-7 text-[10px] px-2 focus:outline-none focus:border-brand-medium transition-colors"
                    placeholder={t('filter') + "..."}
                    onChange={(e) => handleFilterChange('title', e.target.value)}
                  />
                </div>
              </Th>
              <Th>
                <div className="flex flex-col gap-1.5 pb-1">
                  <span className="text-[10px] font-bold uppercase text-gray-500">{t('sent_date')}</span>
                  <input
                    className="w-full bg-white dark:bg-[#1F1F1F] border border-gray-200 dark:border-gray-700 rounded-sm h-7 text-[10px] px-2 focus:outline-none focus:border-brand-medium transition-colors"
                    placeholder={t('date_format_placeholder')}
                    onChange={(e) => handleFilterChange('sentDate', e.target.value)}
                  />
                </div>
              </Th>
              <Th>
                <div className="flex flex-col gap-1.5 pb-1">
                  <span className="text-[10px] font-bold uppercase text-gray-500">{t('gross_amount')}</span>
                  <input
                    className="w-full bg-white dark:bg-[#1F1F1F] border border-gray-200 dark:border-gray-700 rounded-sm h-7 text-[10px] px-2 focus:outline-none focus:border-brand-medium transition-colors"
                    placeholder={t('filter') + "..."}
                    onChange={(e) => handleFilterChange('gross', e.target.value)}
                  />
                </div>
              </Th>
              <Th>
                <div className="flex flex-col gap-1.5 pb-1">
                  <span className="text-[10px] font-bold uppercase text-gray-500">{t('status')}</span>
                  <select
                    className="w-full bg-white dark:bg-[#1F1F1F] border border-gray-200 dark:border-gray-700 rounded-sm h-7 text-[10px] px-1 focus:outline-none focus:border-brand-medium transition-colors cursor-pointer text-gray-600 dark:text-gray-300"
                    onChange={(e) => handleFilterChange('status', e.target.value)}
                  >
                    <option value="">{t('all')}</option>
                    <option value="DONE">{t('completed')}</option>
                    <option value="ERROR">{t('error')}</option>
                  </select>
                </div>
              </Th>
              <Th className="text-right align-bottom pb-3">{t('actions')}</Th>
            </Tr>
          </Thead>
          <Tbody>
            {filteredData.length > 0 ? filteredData.map((row) => (
              <Tr key={row.id}>
                <Td className="!px-6 text-center">
                  <input
                    type="checkbox"
                    disabled={row.status === 'DONE'}
                    checked={selectedIds.has(row.id)}
                    onChange={(e) => toggleSelectRow(e as any, row.id)}
                    className={`w-4 h-4 rounded-sm border-gray-300 text-brand-medium focus:ring-0 accent-brand-medium ${row.status === 'DONE' ? 'opacity-30 cursor-not-allowed' : 'cursor-pointer'}`}
                  />
                </Td>
                <Td>
                  <div className="flex flex-col">
                    <button
                      onClick={() => setSelectedOrder(row)}
                      className="text-left font-medium text-[#161616] dark:text-white hover:text-brand-medium cursor-pointer transition-all"
                    >
                      {row.orderNumber}
                    </button>
                    <span className="text-[10px] text-gray-500 dark:text-gray-400 mt-0.5">
                      {row.orderDate}
                    </span>
                  </div>
                </Td>
                <Td className="text-[#161616] dark:text-white">
                  {row.customer}
                </Td>
                <Td className="text-gray-500 dark:text-gray-400 truncate max-w-[150px]">
                  {row.title || t('no_records_found_generic')}
                </Td>
                <Td className="text-gray-500 dark:text-gray-400">
                  {row.sentDate}
                </Td>
                <Td className="text-[#161616] dark:text-white whitespace-nowrap">
                  {formatSwissCurrency(row.gross)}
                </Td>
                <Td>
                  {row.status === 'DONE' ? (
                    <div className="flex items-center gap-1.5 text-green-700 dark:text-green-400 text-[9px] font-bold uppercase tracking-wider">
                      <Check size={12} strokeWidth={4} /> {t('success')}
                    </div>
                  ) : row.status === 'ERROR' ? (
                    <div className="flex items-center gap-1.5 text-red-600 dark:text-red-400 text-[9px] font-bold uppercase tracking-wider">
                      <AlertCircle size={12} strokeWidth={4} /> {t('error')}
                    </div>
                  ) : (
                    <span className="text-gray-400 text-[9px] font-bold uppercase tracking-wider">{t('processing')}</span>
                  )}
                </Td>
                <Td>
                  <div className="flex items-center justify-end gap-2 min-h-[32px]">
                    {row.status === 'DONE' ? (
                      <button
                        disabled
                        className="p-1.5 bg-gray-100 dark:bg-[#262626] text-gray-300 rounded-sm cursor-not-allowed"
                      >
                        <Send size={14} />
                      </button>
                    ) : (
                      <button className="p-1.5 bg-brand-dark text-white rounded-sm hover:bg-brand-medium transition-all shadow-sm" title={t('send')}>
                        <Send size={14} />
                      </button>
                    )}
                  </div>
                </Td>
              </Tr>
            )) : (
              <Tr>
                <Td colSpan={8} className="text-center py-12 text-xs text-gray-400 uppercase tracking-widest font-bold">{t('no_records_found_generic')}</Td>
              </Tr>
            )}
          </Tbody>
        </Table>

        <div className="px-6 py-4 border-t border-gray-200 dark:border-[#393939] flex items-center justify-between gap-2 bg-gray-50/50 dark:bg-[#161616]">
          <div className="text-[10px] font-bold text-gray-400 uppercase tracking-widest">
            {t('showing_entries', { n: filteredData.length })}
          </div>
          <div className="flex items-center gap-1">
            <button className="p-1.5 text-gray-400 hover:text-brand-dark dark:hover:text-white transition-colors" title={t('back')}><ChevronLeft size={16} /></button>
            <button className="p-1.5 text-gray-400 hover:text-brand-dark dark:hover:text-white transition-colors" title={t('save_next')}><ChevronRight size={16} /></button>
          </div>
        </div>
      </Card>
    </div>
  );
};

export default CreditorOrders;
