
import React, { useState, useMemo } from 'react';
import { PageHeader, Card, Table, Thead, Tbody, Tr, Th, Td, Input, Button } from '../components/UI';
import { Search, Building, MoreHorizontal, Filter, Plus, ArrowUpRight, FileText, Zap, Mail, Printer } from '../components/Icons';
import { companiesData } from '../data/companies';
import { ChannelType } from '../types';
import { BrandLogo } from '../components/BrandLogo';
import { useAdminNavigate } from '../hooks/useAdminNavigate';
import { useTranslation } from '../contexts/LanguageContext';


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
          return locationStr.toLowerCase().includes(value.toLowerCase());
        }

        const itemValue = String(company[key as keyof typeof company] || '').toLowerCase();
        return itemValue.includes(value.toLowerCase());
      });
    });
  }, [searchTerm, filterStatus, filters]);

  const getChannelIcon = (type: ChannelType) => {
    switch (type) {
      case ChannelType.EBILL: return <FileText size={13} className="text-white" strokeWidth={2} />;
      case ChannelType.EDI: return <Zap size={13} className="text-white" strokeWidth={2} />;
      case ChannelType.EMAIL: return <Mail size={13} className="text-white" strokeWidth={2} />;
      case ChannelType.PRINT: return <Printer size={13} className="text-white" strokeWidth={2} />;
      default: return null;
    }
  };

  return (
    <div className="p-6 space-y-6 max-w-[1800px] mx-auto animate-in fade-in duration-500">
      <PageHeader
        title={t('companies')}
        breadcrumbs={[{ label: 'Main' }, { label: 'Companies' }]}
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
                className={`h-8 px-4 text-[10px] font-bold uppercase tracking-widest transition-all rounded-sm ${filterStatus === status
                    ? 'bg-white dark:bg-[#161616] text-brand-dark dark:text-white shadow-sm'
                    : 'text-gray-500 hover:text-brand-dark dark:hover:text-white'
                  }`}
              >
                {t(status)}
              </button>
            ))}
          </div>

          <div className="relative group w-64">
            <Search size={14} className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400 group-focus-within:text-brand-medium transition-colors" />
            <input
              type="text"
              placeholder={t('search_companies')+"..."}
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
                    placeholder={t('filter')+"..."}
                    onChange={(e) => handleFilterChange('name', e.target.value)}
                  />
                </div>
              </Th>
              <Th>
                <div className="flex flex-col gap-1.5 pb-1">
                  <span className="text-[10px] font-bold uppercase text-gray-500">{t('sector')}</span>
                  <input
                    className="w-full bg-white dark:bg-[#1F1F1F] border border-gray-200 dark:border-gray-700 rounded-sm h-7 text-[10px] px-2 focus:outline-none focus:border-brand-medium transition-colors"
                    placeholder={t('filter')+"..."}
                    onChange={(e) => handleFilterChange('sector', e.target.value)}
                  />
                </div>
              </Th>
              <Th>
                <div className="flex flex-col gap-1.5 pb-1">
                  <span className="text-[10px] font-bold uppercase text-gray-500">{t('uid_enterprise_id')}</span>
                  <input
                    className="w-full bg-white dark:bg-[#1F1F1F] border border-gray-200 dark:border-gray-700 rounded-sm h-7 text-[10px] px-2 focus:outline-none focus:border-brand-medium transition-colors"
                    placeholder={t('filter')+"..."}
                    onChange={(e) => handleFilterChange('uid', e.target.value)}
                  />
                </div>
              </Th>
              <Th>
                <div className="flex flex-col gap-1.5 pb-1">
                  <span className="text-[10px] font-bold uppercase text-gray-500">{t('location')}</span>
                  <input
                    className="w-full bg-white dark:bg-[#1F1F1F] border border-gray-200 dark:border-gray-700 rounded-sm h-7 text-[10px] px-2 focus:outline-none focus:border-brand-medium transition-colors"
                    placeholder="City or Country..."
                    onChange={(e) => handleFilterChange('location', e.target.value)}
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
                    <option value="Active">{t('active')}</option>
                    <option value="Inactive">{t('inactive')}</option>
                    <option value="Onboarding">{t('onboarding')}</option>
                  </select>
                </div>
              </Th>
              <Th>{t('channels')}</Th>
              <Th className="text-right align-bottom pb-3">{t('action')}</Th>
            </Tr>
          </Thead>
          <Tbody>
            {filteredCompanies.length > 0 ? filteredCompanies.map((company) => (
              <Tr
                key={company.id}
                onClick={() => navigate(`/companies/${company.id}`)}
                className="cursor-pointer hover:bg-gray-50 dark:hover:bg-[#1A1A1A] transition-colors"
              >
                <Td>
                  <div className="flex items-center gap-3">
                    <div className="w-10 h-10 rounded-full bg-brand-light dark:bg-[#262626] border border-gray-200 dark:border-[#333] flex items-center justify-center text-xs font-bold text-brand-dark dark:text-white shrink-0">
                      {company.logo}
                    </div>
                    <div>
                      <p className="text-sm font-bold text-brand-dark dark:text-white">{company.name}</p>
                      <p className="text-[10px] text-gray-500 font-medium">{company.contactEmail}</p>
                    </div>
                  </div>
                </Td>
                <Td className="text-gray-600 dark:text-gray-300 font-medium text-xs">{company.sector}</Td>
                <Td className="text-gray-500 dark:text-gray-400 font-mono text-xs">{company.uid}</Td>
                <Td className="text-gray-600 dark:text-gray-300 text-xs">{company.city}, {company.country}</Td>
                <Td>
                  <span className={`px-2 py-0.5 rounded text-[10px] font-black uppercase tracking-widest border ${company.status === 'Active'
                      ? 'bg-green-50 text-green-700 border-green-200 dark:bg-green-900/20 dark:text-green-400 dark:border-green-900/30'
                      : company.status === 'Onboarding'
                        ? 'bg-blue-50 text-blue-700 border-blue-200 dark:bg-blue-900/20 dark:text-blue-400 dark:border-blue-900/30'
                        : 'bg-gray-100 text-gray-500 border-gray-200 dark:bg-[#262626] dark:text-gray-400 dark:border-[#333]'
                    }`}>
                    {company.status}
                  </span>
                </Td>
                <Td>
                  <div className="flex items-center gap-1">
                    {company.channels.filter(c => c.status === 'Active').map((c, i) => (
                      <div
                        key={i}
                        className="w-6 h-6 rounded-[2px] bg-[#474D22] flex items-center justify-center shadow-sm"
                        title={c.type}
                      >
                        {getChannelIcon(c.type)}
                      </div>
                    ))}
                    {company.channels.filter(c => c.status === 'Active').length === 0 && (
                      <span className="text-[10px] text-gray-400 italic"> {t('no_active_channels')}</span>
                    )}
                  </div>
                </Td>
                <Td className="text-right">
                  <button className="p-2 hover:bg-gray-100 dark:hover:bg-[#262626] rounded-full text-gray-400 hover:text-brand-dark dark:hover:text-white transition-colors">
                    <ArrowUpRight size={16} />
                  </button>
                </Td>
              </Tr>
            )) : (
              <Tr>
                <Td colSpan={7} className="text-center py-12 text-gray-400 font-bold uppercase tracking-widest text-xs">{t('no_companies_found')}</Td>
              </Tr>
            )}
          </Tbody>
        </Table>
      </Card>
    </div>
  );
};

export default Companies;
