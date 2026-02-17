
import React, { useState, useMemo, useEffect } from 'react';
import { useNavigate, useLocation } from 'react-router-dom';
import { Period } from '../types';
import { 
  Check, 
  TrendingUp, 
  Activity,
  X
} from '../components/Icons';
import FlowDiagram from '../components/FlowDiagram';
import { Card, Button, PageHeader, Table, Thead, Tbody, Tr, Th, Td } from '../components/UI';
import { useTranslation } from '../contexts/LanguageContext';

import { transactionData } from '../data/transactions';
import { usageData } from '../data/usage';
import { topologyData } from '../data/topology';
import { companiesData } from '../data/companies';
import { useAdminNavigate } from '../hooks/useAdminNavigate';

type ChartPeriod = 'Week' | 'Month' | 'Year';

const mockChartData: Record<ChartPeriod, { label: string; sent: number }[]> = {
  Week: [
    { label: 'Mon', sent: 1240 },
    { label: 'Tue', sent: 1560 },
    { label: 'Wed', sent: 1890 },
    { label: 'Thu', sent: 1450 },
    { label: 'Fri', sent: 2100 },
    { label: 'Sat', sent: 890 },
    { label: 'Sun', sent: 450 },
  ],
  Month: [
    { label: '01', sent: 1240 }, { label: '03', sent: 1560 }, { label: '05', sent: 1890 },
    { label: '07', sent: 1450 }, { label: '09', sent: 2100 }, { label: '11', sent: 1780 },
    { label: '13', sent: 2400 }, { label: '15', sent: 2650 }, { label: '17', sent: 2200 },
    { label: '19', sent: 1950 }, { label: '21', sent: 2800 }, { label: '23', sent: 3100 },
    { label: '25', sent: 2900 }, { label: '27', sent: 2400 }, { label: '29', sent: 2100 },
  ],
  Year: [
    { label: 'Jan', sent: 15000 },
    { label: 'Feb', sent: 18000 },
    { label: 'Mar', sent: 16500 },
    { label: 'Apr', sent: 21000 },
    { label: 'May', sent: 24000 },
    { label: 'Jun', sent: 28500 },
    { label: 'Jul', sent: 26000 },
    { label: 'Aug', sent: 31000 },
    { label: 'Sep', sent: 34500 },
    { label: 'Oct', sent: 38000 },
    { label: 'Nov', sent: 42000 },
    { label: 'Dec', sent: 45000 },
  ]
};

const TransactionVolumeChart: React.FC = () => {
  const [period, setPeriod] = useState<ChartPeriod>('Month');
  const { t } = useTranslation();
  const data = mockChartData[period];
  const maxVal = Math.max(...data.map(d => d.sent));

  return (
    <div className="p-8 h-full flex flex-col justify-between">
      <div className="flex items-center justify-between mb-8">
        <div className="space-y-1">
           <div className="flex items-center gap-3">
              <h3 className="text-lg font-bold text-brand-dark dark:text-white uppercase tracking-tight">{t('transaction_volume')}</h3>
           </div>
           <p className="text-xs text-gray-500 dark:text-gray-400 font-medium">{t('processing_volume_desc')}</p>
        </div>
        <div className="flex items-center gap-6">
           <div className="flex bg-gray-100 dark:bg-white/5 p-1 rounded-lg">
              {(['Week', 'Month', 'Year'] as ChartPeriod[]).map((p) => (
                <button
                  key={p}
                  onClick={() => setPeriod(p)}
                  className={`px-3 py-1 text-[10px] font-bold uppercase tracking-widest rounded-md transition-all ${
                    period === p 
                      ? 'bg-white dark:bg-[#262626] text-brand-dark dark:text-white shadow-sm' 
                      : 'text-gray-500 dark:text-gray-400 hover:text-brand-dark dark:hover:text-white'
                  }`}
                >
                  {t(p.toLowerCase() as any)}
                </button>
              ))}
           </div>
           <div className="flex items-center gap-2">
              <div className="w-3 h-3 bg-[#474D22] rounded-sm"></div>
              <span className="text-[10px] font-bold uppercase tracking-widest text-gray-500 dark:text-gray-400">{t('sent')}</span>
           </div>
        </div>
      </div>
      
      <div className="w-full h-64 flex items-end justify-between gap-2">
        {data.map((item, i) => {
          const sentHeight = (item.sent / maxVal) * 100;
          
          return (
            <div key={i} className="flex flex-col items-center gap-3 flex-1 h-full justify-end group cursor-crosshair">
               <div className="w-full max-w-[32px] flex flex-col justify-end h-full gap-1">
                  <div 
                    className="w-full bg-[#474D22] rounded-[2px] transition-all duration-500 relative hover:opacity-90"
                    style={{ height: `${sentHeight}%` }}
                  >
                     <div className="absolute -top-8 left-1/2 -translate-x-1/2 bg-[#161616] text-white px-2 py-1 rounded text-[10px] font-bold opacity-0 group-hover:opacity-100 transition-opacity whitespace-nowrap z-10 shadow-lg pointer-events-none">
                       {item.sent.toLocaleString()}
                     </div>
                  </div>
               </div>
               <span className="text-[9px] font-bold text-gray-400 uppercase tracking-wider">{item.label}</span>
            </div>
          )
        })}
      </div>
    </div>
  );
};

const Dashboard: React.FC = () => {
  const navigate = useAdminNavigate();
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

  const usagePercent = (usageData.txe.used / usageData.txe.total) * 100;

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
        {/* Main Gateway Visualization Card - Replaced with Transaction Graph */}
        <div className="xl:col-span-9 flex flex-col">
          <Card overflowHidden className="flex flex-col flex-grow bg-white dark:bg-[#161616] p-0 border-t-4 border-t-[#474D22] min-h-[400px]">
             <TransactionVolumeChart />
          </Card>
        </div>

        {/* Right Column: TXE Usage */}
        <div className="xl:col-span-3">
          <Card overflowHidden className="p-8 h-full flex flex-col justify-between bg-white dark:bg-[#161616] border border-gray-200 dark:border-[#393939]">
            <div>
              <div className="flex justify-between items-center mb-10">
                 <h3 className="text-lg font-bold tracking-wider text-[#161616] dark:text-white uppercase">{t('txe_usage')}</h3>
                 <div className="p-2 bg-gray-100 dark:bg-white/10 rounded-full">
                    <TrendingUp size={20} className="text-[#474D22] dark:text-white" />
                 </div>
              </div>
              <div className="space-y-6">
                 <div>
                    <div className="flex justify-between items-end mb-3">
                       <span className="text-[10px] font-bold uppercase tracking-widest text-gray-500 dark:text-gray-400">Total Transactions</span>
                       <div className="text-2xl font-light text-[#161616] dark:text-white">
                         {usageData.txe.used.toLocaleString()} 
                       </div>
                    </div>
                    <div className="h-1.5 w-full bg-gray-200 dark:bg-[#393939] rounded-full overflow-hidden">
                       <div className="h-full bg-[#474D22]" style={{ width: `${usagePercent}%` }} />
                    </div>
                 </div>
              </div>
            </div>
            <div className="flex flex-col gap-3 mt-8">
               <Button variant="outline" className="w-full border-gray-300 dark:border-gray-600 text-brand-dark dark:text-white hover:bg-gray-50 dark:hover:bg-white/10 rounded-[6px]">{t('details')}</Button>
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
