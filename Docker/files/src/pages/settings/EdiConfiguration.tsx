
import React, { useState, useMemo } from 'react';
import { useLocation } from 'react-router-dom';
import { Card, Table, Thead, Tbody, Tr, Th, Td, PageHeader, Input, Button } from '../../components/UI';
import { Search, Plus, ArrowUpRight, ArrowLeft, RefreshCw, ChevronDown, ArrowDownLeft, SlidersHorizontal } from '../../components/Icons';
import { ediConnectionData } from '../../data/ediConnections';
import { useAdminNavigate } from '../../hooks/useAdminNavigate';
import { useTranslation } from '../../contexts/LanguageContext';

const EdiConfiguration: React.FC = () => {
  const navigate = useAdminNavigate();
  const location = useLocation();
  const { t } = useTranslation();
  const queryParams = new URLSearchParams(location.search);
  const isOnboarding = queryParams.get('onboarding') === 'true';
  const obStep = queryParams.get('step');
  const obType = queryParams.get('type');
  const obCategory = queryParams.get('category');

  const [view, setView] = useState<'LIST' | 'FORM'>('LIST');
  const [activeTab, setActiveTab] = useState('ALL');
  const [filters, setFilters] = useState<Record<string, string>>({});
  const [globalSearch, setGlobalSearch] = useState('');

  const [direction, setDirection] = useState<'SEND' | 'RECEIVE'>('SEND');
  const [docType, setDocType] = useState<'INVOICE' | 'ORDER' | 'DELIVERY NOTES'>('INVOICE');

  const tabs = ['ALL', 'INVOICE', 'ORDER', 'DELIVERY NOTES'];

  const goBack = () => {
    if (view === 'FORM') {
      setView('LIST');
    } else if (isOnboarding) {
      navigate(`/onboarding?step=${obStep}`);
    } else {
      navigate('/dashboard');
    }
  };

  const handleFinish = () => {
    if (isOnboarding) {
      navigate(`/onboarding?step=${obStep}&finished=${obType}&category=${obCategory}`);
    } else {
      setView('LIST');
    }
  };

  const handleFilterChange = (key: string, value: string) => {
    setFilters(prev => ({ ...prev, [key]: value }));
  };

  const filteredData = useMemo(() => {
    return ediConnectionData.filter(item => {
      if (activeTab !== 'ALL' && item.type !== activeTab) return false;

      if (globalSearch) {
        const searchLower = globalSearch.toLowerCase();
        const matchesGlobal =
          item.name.toLowerCase().includes(searchLower) ||
          item.email.toLowerCase().includes(searchLower) ||
          item.id.toLowerCase().includes(searchLower);
        if (!matchesGlobal) return false;
      }

      return Object.entries(filters).every(([key, value]) => {
        if (!value) return true;
        const itemValue = String(item[key as keyof typeof item] || '').toLowerCase();
        return itemValue.includes(String(value).toLowerCase());
      });
    });
  }, [activeTab, filters, globalSearch]);

  const renderListView = () => (
    <div className={`space-y-6 animate-in fade-in duration-500 ${isOnboarding ? 'pt-16' : ''}`}>
      <PageHeader
        title={t('edi_connections')}
        breadcrumbs={[
          { label: 'SETTINGS' },
          { label: 'CHANNELS' },
          { label: 'EDI' }
        ]}
        onBack={goBack}
      />

      <div className="flex flex-wrap items-center justify-between gap-4">
        <Button onClick={() => setView('FORM')} className="flex items-center gap-3 bg-[#474D22] text-white px-6 h-10 text-[11px]">
          <Plus size={16} strokeWidth={4} /> {t('new_connection')}
        </Button>
        {isOnboarding && (
          <Button onClick={handleFinish} variant="outline" className="px-8">{t('finish_setup')}</Button>
        )}
      </div>

      <Card className="shadow-sm border-gray-200 dark:border-[#393939] overflow-hidden border-t-4 border-t-brand-medium">
        <div className="px-6 py-4 border-b border-gray-200 dark:border-[#393939] bg-white dark:bg-[#161616] flex items-center justify-between">
          <div className="flex items-center gap-1 bg-[#F5F7FA] dark:bg-[#262626] p-1 rounded-md">
            {tabs.map(tab => (
              <button
                key={tab}
                onClick={() => setActiveTab(tab)}
                className={`h-8 px-4 text-[10px] font-bold uppercase tracking-widest transition-all rounded-sm ${activeTab === tab ? 'bg-white dark:bg-[#161616] text-brand-dark dark:text-white shadow-sm' : 'text-gray-500 hover:text-brand-dark dark:hover:text-white'
                  }`}
              >
                {t(tab === 'ALL' ? 'all_caps' : (tab.toLowerCase().replace(' ', '_') + '_caps') as any)}
              </button>
            ))}
          </div>

          <div className="flex items-center gap-3">
            <div className="relative group">
              <Search size={14} className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400 group-focus-within:text-brand-medium transition-colors" />
              <input
                type="text"
                placeholder={t('search_connections')}
                value={globalSearch}
                onChange={(e) => setGlobalSearch(e.target.value)}
                className="h-9 pl-9 pr-4 bg-[#F5F7FA] dark:bg-[#262626] border border-transparent focus:border-brand-medium focus:bg-white dark:focus:bg-[#1F1F1F] rounded-sm text-xs w-64 outline-none transition-all"
              />
            </div>
            <button className="h-9 w-9 flex items-center justify-center bg-[#F5F7FA] dark:bg-[#262626] hover:bg-brand-medium hover:text-white text-gray-500 dark:text-gray-400 rounded-sm transition-colors">
              <SlidersHorizontal size={14} />
            </button>
            <button className="h-9 w-9 flex items-center justify-center bg-[#F5F7FA] dark:bg-[#262626] hover:text-brand-dark dark:hover:text-white text-gray-500 dark:text-gray-400 rounded-sm transition-colors">
              <RefreshCw size={14} strokeWidth={2.5} />
            </button>
          </div>
        </div>

        <Table>
          <Thead>
            <Tr isHeader>
              <Th className="w-32">
                <div className="flex flex-col gap-1.5 pb-1">
                  <span className="text-[10px] font-bold uppercase text-gray-500">ID</span>
                  <input
                    className="w-full bg-white dark:bg-[#1F1F1F] border border-gray-200 dark:border-gray-700 rounded-sm h-7 text-[10px] px-2 focus:outline-none focus:border-brand-medium transition-colors"
                    placeholder={t('filter') + "..."}
                    onChange={(e) => handleFilterChange('id', e.target.value)}
                  />
                </div>
              </Th>
              <Th>
                <div className="flex flex-col gap-1.5 pb-1">
                  <span className="text-[10px] font-bold uppercase text-gray-500">{t('partner_name')}</span>
                  <input
                    className="w-full bg-white dark:bg-[#1F1F1F] border border-gray-200 dark:border-gray-700 rounded-sm h-7 text-[10px] px-2 focus:outline-none focus:border-brand-medium transition-colors"
                    placeholder={t('filter') + "..."}
                    onChange={(e) => handleFilterChange('name', e.target.value)}
                  />
                </div>
              </Th>
              <Th>
                <div className="flex flex-col gap-1.5 pb-1">
                  <span className="text-[10px] font-bold uppercase text-gray-500">{t('email_gateway')}</span>
                  <input
                    className="w-full bg-white dark:bg-[#1F1F1F] border border-gray-200 dark:border-gray-700 rounded-sm h-7 text-[10px] px-2 focus:outline-none focus:border-brand-medium transition-colors"
                    placeholder={t('filter') + "..."}
                    onChange={(e) => handleFilterChange('email', e.target.value)}
                  />
                </div>
              </Th>
              <Th>
                <div className="flex flex-col gap-1.5 pb-1">
                  <span className="text-[10px] font-bold uppercase text-gray-500">{t('direction')}</span>
                  <select
                    className="w-full bg-white dark:bg-[#1F1F1F] border border-gray-200 dark:border-gray-700 rounded-sm h-7 text-[10px] px-1 focus:outline-none focus:border-brand-medium transition-colors cursor-pointer text-gray-600 dark:text-gray-300"
                    onChange={(e) => handleFilterChange('direction', e.target.value)}
                  >
                    <option value="">{t('all')}</option>
                    <option value="SEND">{t('send_caps')}</option>
                    <option value="RECEIVE">{t('receive_caps')}</option>
                  </select>
                </div>
              </Th>
              <Th className="text-right">
                <div className="flex flex-col gap-1.5 pb-1 items-end">
                  <span className="text-[10px] font-bold uppercase text-gray-500">{t('document_type')}</span>
                  <select
                    className="w-40 bg-white dark:bg-[#1F1F1F] border border-gray-200 dark:border-gray-700 rounded-sm h-7 text-[10px] px-1 focus:outline-none focus:border-brand-medium transition-colors cursor-pointer text-gray-600 dark:text-gray-300"
                    onChange={(e) => handleFilterChange('type', e.target.value)}
                  >
                    <option value="">{t('all')}</option>
                    <option value="INVOICE">{t('invoice_caps')}</option>
                    <option value="ORDER">{t('orders_caps')}</option>
                    <option value="DISPATCHNOTIFICATION">{t('dispatch_caps')}</option>
                  </select>
                </div>
              </Th>
            </Tr>
          </Thead>
          <Tbody>
            {filteredData.length > 0 ? filteredData.map((conn) => (
              <Tr key={conn.id}>
                <Td className="text-gray-500 dark:text-gray-400 font-mono">{conn.id}</Td>
                <Td className="text-[#161616] dark:text-white">{conn.name}</Td>
                <Td className="text-gray-500 dark:text-gray-400">{conn.email}</Td>
                <Td>
                  <div className="flex items-center gap-2">
                    <div className={`p-1 rounded-sm ${conn.direction === 'SEND' ? 'bg-brand-medium text-white' : 'bg-brand-bright text-white'}`}>
                      {conn.direction === 'SEND'
                        ? <ArrowUpRight size={10} strokeWidth={3} />
                        : <ArrowDownLeft size={10} strokeWidth={3} />
                      }
                    </div>
                    <span className="text-[10px] font-medium uppercase tracking-widest text-[#161616] dark:text-white">{t(conn.direction.toLowerCase() as any)}</span>
                  </div>
                </Td>
                <Td className="text-right">
                  <span className="inline-block text-[9px] font-medium uppercase tracking-widest text-brand-dark bg-gray-100 dark:bg-white/10 px-2 py-1 rounded-sm">
                    {conn.type}
                  </span>
                </Td>
              </Tr>
            )) : (
              <Tr>
                <Td colSpan={5} className="text-center py-12 text-xs text-gray-400 font-bold uppercase tracking-widest">{t('no_edi_found')}</Td>
              </Tr>
            )}
          </Tbody>
        </Table>
      </Card>
    </div>
  );

  const renderFormView = () => (
    <div className={`space-y-6 animate-in fade-in zoom-in-95 duration-500 ${isOnboarding ? 'pt-16' : ''}`}>
      <PageHeader
        title={t('setup_connection')}
        breadcrumbs={[
          { label: 'SETTINGS' },
          { label: 'CHANNELS' },
          { label: 'EDI' },
          { label: t('new_connection') }
        ]}
        onBack={goBack}
      />

      <Card className="max-w-4xl mx-auto p-12 bg-white dark:bg-[#161616] border border-gray-200 dark:border-[#393939] shadow-md mt-8">
        <div className="space-y-12">
          <div className="flex flex-col md:flex-row md:items-center justify-between gap-6">
            <label className="text-sm font-bold text-brand-dark dark:text-gray-300">{t('send_receive_prompt')}</label>
            <div className="flex bg-[#f4f4f4] dark:bg-[#262626] border-b border-gray-300 dark:border-gray-600 w-fit">
              <button
                onClick={() => setDirection('SEND')}
                className={`flex items-center gap-3 px-8 h-12 text-[11px] font-bold uppercase tracking-wider transition-all ${direction === 'SEND'
                  ? 'bg-brand-dark text-white'
                  : 'text-gray-500 hover:bg-gray-200 dark:hover:bg-[#353535]'
                  }`}
              >
                <ArrowUpRight size={14} /> {t('send_caps')}
              </button>
              <button
                onClick={() => setDirection('RECEIVE')}
                className={`flex items-center gap-3 px-8 h-12 text-[11px] font-bold uppercase tracking-wider transition-all ${direction === 'RECEIVE'
                  ? 'bg-brand-dark text-white'
                  : 'text-gray-500 hover:bg-gray-200 dark:hover:bg-[#353535]'
                  }`}
              >
                <ArrowDownLeft size={14} /> {t('receive_caps')}
              </button>
            </div>
          </div>

          <div className="flex flex-col md:flex-row md:items-center justify-between gap-6">
            <label className="text-sm font-bold text-brand-dark dark:text-gray-300">{t('select_doc_type')}</label>
            <div className="flex flex-wrap gap-2">
              {['INVOICE', 'ORDER', 'DELIVERY NOTES'].map((type) => (
                <button
                  key={type}
                  onClick={() => setDocType(type as any)}
                  className={`px-6 py-2 border text-[10px] font-bold uppercase tracking-widest transition-all ${docType === type
                    ? 'bg-brand-medium text-white border-brand-medium'
                    : 'bg-transparent text-gray-500 border-gray-300 dark:border-gray-600 hover:border-brand-medium'
                    }`}
                >
                  {t((type.toLowerCase().replace(' ', '_') + '_caps') as any)}
                </button>
              ))}
            </div>
          </div>

          <div className="flex flex-col md:flex-row md:items-center justify-between gap-6">
            <label className="text-sm font-bold text-brand-dark dark:text-gray-300">{t('select_contact')}</label>
            <div className="relative w-full max-w-lg">
              <select className="w-full bg-[#f4f4f4] dark:bg-[#262626] border-b-2 border-gray-300 dark:border-gray-600 h-12 px-4 text-sm font-medium text-brand-dark dark:text-white focus:outline-none focus:border-brand-medium appearance-none cursor-pointer rounded-none">
                <option>{t('select_partner')}</option>
                {ediConnectionData.map(conn => <option key={conn.id}>{conn.name}</option>)}
              </select>
              <ChevronDown size={16} className="absolute right-4 top-1/2 -translate-y-1/2 text-gray-500 pointer-events-none" />
            </div>
          </div>

          <div className="flex flex-col md:flex-row md:items-center justify-between gap-6">
            <label className="text-sm font-bold text-brand-dark dark:text-gray-300">{t('email_gateway_address')}</label>
            <div className="w-full max-w-lg">
              <Input placeholder="e.g., gateway@partner.com" />
            </div>
          </div>

          <div className="flex justify-end pt-8 border-t border-gray-200 dark:border-[#393939] gap-4">
            <Button variant="ghost" onClick={goBack}>{t('cancel')}</Button>
            <Button onClick={handleFinish} className="px-10">{t('establish_connection')}</Button>
          </div>
        </div>
      </Card>
    </div>
  );

  return (
    <div className="p-6 max-w-[1400px] mx-auto min-h-screen">
      {view === 'LIST' ? renderListView() : renderFormView()}
    </div>
  );
};

export default EdiConfiguration;
