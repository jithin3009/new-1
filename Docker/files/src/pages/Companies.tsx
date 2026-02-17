
import React, { useState, useMemo } from 'react';
import { useNavigate } from 'react-router-dom';
import { PageHeader, Card, Table, Thead, Tbody, Tr, Th, Td, Input, Button } from '../components/UI';
import { Search, Building, MoreHorizontal, Filter, Plus, ArrowUpRight, FileText, Zap, Mail, Printer, Archive, Server } from '../components/Icons';
import { companiesData } from '../data/companies';
import { ChannelType } from '../types';
import { BrandLogo } from '../components/BrandLogo';
import { useTranslation } from '../contexts/LanguageContext';
import { useAdminNavigate } from '../hooks/useAdminNavigate';

const Companies: React.FC = () => {
  const navigate = useAdminNavigate();
  const { t } = useTranslation();
  const [searchTerm, setSearchTerm] = useState('');
  const [filterStatus, setFilterStatus] = useState('All');
  
  // Column Filters
  const [filters, setFilters] = useState<Record<string, string>>({});

  const handleFilterChange = (key: string, value: string) => {
    setFilters(prev => ({ ...prev, [key]: value }));
  };

  const filteredCompanies = useMemo(() => {
    return companiesData.filter(company => {
      // Global Search
      const matchesSearch = company.name.toLowerCase().includes(searchTerm.toLowerCase()) || 
                            company.uid.toLowerCase().includes(searchTerm.toLowerCase());
      
      // Top Tab Status Filter
      const matchesStatus = filterStatus === 'All' || company.status === filterStatus;
      
      if (!matchesSearch || !matchesStatus) return false;

      // Column Filters
      return Object.entries(filters).every(([key, value]) => {
        if (!value) return true;
        
        // Special handling for composed or specific fields
        if (key === 'location') {
            const locationStr = `${company.city} ${company.country}`;
            return locationStr.toLowerCase().includes((value as string).toLowerCase());
        }
        
        const itemValue = String(company[key as keyof typeof company] || '').toLowerCase();
        return itemValue.includes((value as string).toLowerCase());
      });
    });
  }, [searchTerm, filterStatus, filters]);

  const getChannelIcon = (type: ChannelType) => {
    switch (type) {
      case ChannelType.EBILL: return <FileText size={13} className="text-white" strokeWidth={2} />;
      case ChannelType.EDI: return <Zap size={13} className="text-white" strokeWidth={2} />;
      case ChannelType.EMAIL: return <Mail size={13} className="text-white" strokeWidth={2} />;
      case ChannelType.PRINT: return <Printer size={13} className="text-white" strokeWidth={2} />;
      case ChannelType.SFTP: return <Archive size={13} className="text-white" strokeWidth={2} />;
      case ChannelType.API: return <Server size={13} className="text-white" strokeWidth={2} />;
      default: return null;
    }
  };

  return (
    <div className="p-6 space-y-6 max-w-[1800px] mx-auto animate-in fade-in duration-500">
      <PageHeader 
        title={t('companies')} 
        breadcrumbs={[{ label: t('main') }, { label: t('companies') }]}
        actions={
            <Button className="flex items-center gap-2 shadow-lg">
                <Plus size={16} /> {t('new_company')}
            </Button>
        }
      />

      <Card className="overflow-hidden border-t-4 border-t-brand-medium p-0">
        <div className="px-6 py-4 border-b border-gray-200 dark:border-[#393939] bg-white dark:bg-[#161616] flex flex-wrap items-center justify-between gap-4">
           
           {/* Filters with Common Tab Style */}
           <div className="flex items-center gap-1 bg-[#F5F7FA] dark:bg-[#262626] p-1 rounded-md">
              {['All', 'Active', 'Inactive', 'Onboarding'].map(status => (
                  <button 
                    key={status}
                    onClick={() => setFilterStatus(status)}
                    className={`h-8 px-4 text-[10px] font-bold uppercase tracking-widest transition-all rounded-sm ${
                        filterStatus === status 
                        ? 'bg-white dark:bg-[#161616] text-brand-dark dark:text-white shadow-sm' 
                        : 'text-gray-500 hover:text-brand-dark dark:hover:text-white'
                    }`}
                  >
                      {status === 'All' ? t('all') : t(status.toLowerCase() as any)}
                  </button>
              ))}
           </div>

           <div className="relative group w-64">
              <Search size={14} className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400 group-focus-within:text-brand-medium transition-colors" />
              <input 
                type="text" 
                placeholder={t('search_companies')} 
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="h-9 pl-9 pr-4 bg-[#F5F7FA] dark:bg-[#262626] border border-transparent focus:border-brand-medium focus:bg-white dark:focus:bg-[#1F1F1F] rounded-sm text-xs w-full outline-none transition-all"
              />
           </div>
        </div>

        <Table>
          <Thead>
            <Tr isHeader>
              <Th>
                <div className="flex flex-col gap-1.5 pb-1">
                  <span className="text-[10px] font-bold uppercase text-gray-500">{t('company_name')}</span>
                  <input 
                    className="w-full bg-white dark:bg-[#1F1F1F] border border-gray-200 dark:border-gray-700 rounded-sm h-7 text-[10px] px-2 focus:outline-none focus:border-brand-medium transition-colors"
                    placeholder={t('filter_placeholder')}
                    onChange={(e) => handleFilterChange('name', e.target.value)}
                  />
                </div>
              </Th>
              <Th>
                <div className="flex flex-col gap-1.5 pb-1">
                  <span className="text-[10px] font-bold uppercase text-gray-500">{t('sector')}</span>
                  <input 
                    className="w-full bg-white dark:bg-[#1F1F1F] border border-gray-200 dark:border-gray-700 rounded-sm h-7 text-[10px] px-2 focus:outline-none focus:border-brand-medium transition-colors"
                    placeholder={t('filter_placeholder')}
                    onChange={(e) => handleFilterChange('sector', e.target.value)}
                  />
                </div>
              </Th>
              <Th>
                <div className="flex flex-col gap-1.5 pb-1">
                  <span className="text-[10px] font-bold uppercase text-gray-500">{t('location')}</span>
                  <input 
                    className="w-full bg-white dark:bg-[#1F1F1F] border border-gray-200 dark:border-gray-700 rounded-sm h-7 text-[10px] px-2 focus:outline-none focus:border-brand-medium transition-colors"
                    placeholder={t('filter_placeholder')}
                    onChange={(e) => handleFilterChange('location', e.target.value)}
                  />
                </div>
              </Th>
              <Th>
                <span className="text-[10px] font-bold uppercase text-gray-500">{t('channels_in_out')}</span>
              </Th>
              <Th>
                <span className="text-[10px] font-bold uppercase text-gray-500">{t('status')}</span>
              </Th>
              <Th className="text-right align-bottom pb-3">{t('actions')}</Th>
            </Tr>
          </Thead>
          <Tbody>
            {filteredCompanies.map((company) => (
              <Tr 
                key={company.id} 
                onClick={() => navigate(`/companies/${company.id}`)}
                className="cursor-pointer hover:bg-gray-50 dark:hover:bg-[#1A1A1A] transition-colors"
              >
                <Td>
                  <div className="flex items-center gap-3">
                    <div className="w-9 h-9 rounded-full bg-brand-light dark:bg-[#262626] border border-gray-200 dark:border-[#333] flex items-center justify-center text-xs font-bold text-brand-dark dark:text-white">
                      {company.logo}
                    </div>
                    <div>
                      <p className="text-sm font-bold text-brand-dark dark:text-white">{company.name}</p>
                      <p className="text-[10px] text-gray-500 font-medium font-mono">{company.uid}</p>
                    </div>
                  </div>
                </Td>
                <Td className="text-sm text-gray-600 dark:text-gray-300">{company.sector}</Td>
                <Td className="text-sm text-gray-600 dark:text-gray-300">{company.city}, {company.country}</Td>
                <Td>
                  <div className="flex items-center gap-2">
                    {/* Inbound Channels */}
                    <div className="flex gap-1">
                        {company.inboundChannels?.filter(c => c.status === 'Active').map((c, i) => (
                            <div key={i} className="w-6 h-6 rounded-full bg-gray-400 flex items-center justify-center" title={`In: ${c.type}`}>
                                {getChannelIcon(c.type)}
                            </div>
                        ))}
                    </div>
                    <div className="h-4 w-px bg-gray-300 dark:bg-gray-700"></div>
                    {/* Outbound Channels */}
                    <div className="flex gap-1">
                        {company.channels.filter(c => c.status === 'Active').map((c, i) => (
                            <div key={i} className="w-6 h-6 rounded-full bg-brand-medium flex items-center justify-center" title={`Out: ${c.type}`}>
                                {getChannelIcon(c.type)}
                            </div>
                        ))}
                    </div>
                  </div>
                </Td>
                <Td>
                  <span className={`px-2 py-0.5 rounded text-[10px] font-black uppercase tracking-widest border ${
                    company.status === 'Active' 
                      ? 'bg-green-50 text-green-700 border-green-200 dark:bg-green-900/20 dark:text-green-400 dark:border-green-900/30' 
                      : company.status === 'Onboarding'
                      ? 'bg-blue-50 text-blue-700 border-blue-200 dark:bg-blue-900/20 dark:text-blue-400 dark:border-blue-900/30'
                      : 'bg-gray-100 text-gray-500 border-gray-200 dark:bg-[#262626] dark:text-gray-400 dark:border-[#333]'
                  }`}>
                    {company.status}
                  </span>
                </Td>
                <Td className="text-right">
                  <button className="text-brand-medium hover:text-brand-dark transition-colors">
                    <ArrowUpRight size={16} />
                  </button>
                </Td>
              </Tr>
            ))}
          </Tbody>
        </Table>
      </Card>
    </div>
  );
};

export default Companies;
