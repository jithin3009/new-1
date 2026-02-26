
import React, { useState, useEffect, useMemo } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { PageHeader, Card, Table, Thead, Tbody, Tr, Th, Td, Button, Input, Toggle } from '../components/UI';
import { 
  Building, MapPin, Mail, Globe, Shield, Check, AlertCircle, FileText, 
  Users, Zap, Printer, ArrowUpRight, Send, Plus, Trash2, X, Save, 
  RefreshCw
} from '../components/Icons';
import { companiesData, companyUsersData } from '../data/companies';
import { invoiceData } from '../data/invoices';
import { usersData } from '../data/users';
import { BrandLogo } from '../components/BrandLogo';
import { ChannelType } from '../types';
import { DocumentPreview } from '../components/DocumentPreview';
import { useTranslation } from '../contexts/LanguageContext';
import { useAdminNavigate } from '../hooks/useAdminNavigate';

const CompanyDetail: React.FC = () => {
  const { id } = useParams<{ id: string }>();
  const navigate = useAdminNavigate();
  const { t } = useTranslation();
  const [activeTab, setActiveTab] = useState<'OVERVIEW' | 'INVOICES' | 'USERS' | 'CHANNELS'>('OVERVIEW');
  const [selectedInvoice, setSelectedInvoice] = useState<any>(null);
  const [isAutoChannel, setIsAutoChannel] = useState(true);
  // Local state for company data to allow toggling
  const [company, setCompany] = useState(companiesData.find(c => c.id === id));

  // Sync state when navigation changes
  useEffect(() => {
    setCompany(companiesData.find(c => c.id === id));
  }, [id]);
  
  // State for Users List to handle Add/Delete updates locally
  const [usersList, setUsersList] = useState<any[]>([]);
  const [isAddingUser, setIsAddingUser] = useState(false);
  const [newUser, setNewUser] = useState({ name: '', email: '', role: 'Viewer' });
  
  // Filters
  const [userFilters, setUserFilters] = useState({ name: '', email: '', role: 'All' });
  const [invoiceFilters, setInvoiceFilters] = useState<Record<string, string>>({});

  // Initialize users list when company loads or changes
  useEffect(() => {
    if (company) {
      setUsersList(companyUsersData.filter(u => u.companyId === company.id));
    }
  }, [company?.id]);

  const toggleChannelStatus = (direction: 'inbound' | 'outbound', type: ChannelType) => {
    if (!company) return;
    
    const updatedCompany = { ...company };
    
    if (direction === 'inbound' && updatedCompany.inboundChannels) {
        updatedCompany.inboundChannels = updatedCompany.inboundChannels.map(c => 
            c.type === type 
                ? { ...c, status: c.status === 'Active' ? 'Inactive' : 'Active' } 
                : c
        );
    } else if (direction === 'outbound') {
        updatedCompany.channels = updatedCompany.channels.map(c => 
            c.type === type 
                ? { ...c, status: c.status === 'Active' ? 'Inactive' : 'Active' } 
                : c
        );
    }
    setCompany(updatedCompany);
  };

  const toggleCompanyAutomation = () => {
    if (!company) return;
    setCompany({ ...company, automateProcess: !company.automateProcess });
  };

  const toggleChannelFallback = () => {
    if (!company) return;
    setCompany({ ...company, automatedChannelFallback: !company.automatedChannelFallback });
  };

  // Filtered Users Logic
  const filteredUsers = useMemo(() => {
    return usersList.filter(user => {
      const matchesName = user.name.toLowerCase().includes(userFilters.name.toLowerCase());
      const matchesEmail = user.email.toLowerCase().includes(userFilters.email.toLowerCase());
      const matchesRole = userFilters.role === 'All' || user.role === userFilters.role;
      return matchesName && matchesEmail && matchesRole;
    });
  }, [usersList, userFilters]);

  // Filtered Invoices Logic
  const companyInvoices = useMemo(() => {
    if (!company) return [];
    // First filter by company
    const baseInvoices = invoiceData.filter(inv => inv.customer.toLowerCase().includes(company.name.toLowerCase()) || company.name.toLowerCase().includes(inv.customer.toLowerCase()));
    
    // Then apply column filters
    return baseInvoices.filter(item => {
        return Object.entries(invoiceFilters).every(([key, value]) => {
            if (!value) return true;
            
            // Special handling for assignedTo to filter by user name
            if (key === 'assignedTo') {
                const user = usersData.find(u => u.id === item.assignedTo);
                const userName = user ? user.name.toLowerCase() : '';
                return userName.includes(String(value).toLowerCase());
            }

            const itemValue = String(item[key as keyof typeof item] || '').toLowerCase();
            return itemValue.includes((value as string).toLowerCase());
        });
    });
  }, [company, invoiceFilters]);

  const handleInvoiceFilterChange = (key: string, value: string) => {
    setInvoiceFilters(prev => ({ ...prev, [key]: value }));
  };

  const getUserDetails = (userId: string) => {
    return usersData.find(u => u.id === userId);
  };

  const handleConfigureChannel = (type: ChannelType, direction: 'inbound' | 'outbound') => {
    let path = '';
    
    if (direction === 'inbound') {
        if (type === ChannelType.EMAIL) path = '/settings/inbound/email';
        else if (type === ChannelType.SFTP) path = '/settings/inbound/sftp';
        else if (type === ChannelType.API) path = '/settings/inbound/api';
    } else {
        const outboundMap: Record<string, string> = {
            [ChannelType.EBILL]: '/settings/channels/ebill',
            [ChannelType.EMAIL]: '/settings/channels/email',
            [ChannelType.PRINT]: '/settings/channels/print',
        };
        path = outboundMap[type];
    }
    
    if (path) {
        navigate(`${path}?companyId=${company?.id}`);
    }
  };

  if (!company) {
    return <div className="p-10">{t('company_not_found')}</div>;
  }
  
  // Handlers for User Management
  const handleAddUser = () => {
    if (!newUser.name || !newUser.email) return;
    
    const u = {
      id: `new_${Date.now()}`,
      companyId: company.id,
      name: newUser.name,
      email: newUser.email,
      role: newUser.role,
      lastLogin: '-',
      avatarInitials: newUser.name.split(' ').map(n => n[0]).join('').toUpperCase()
    };
    
    setUsersList([...usersList, u]);
    setIsAddingUser(false);
    setNewUser({ name: '', email: '', role: 'Viewer' });
  };

  const handleDeleteUser = (userId: string) => {
    if (window.confirm(t('confirm_remove_user'))) {
      setUsersList(usersList.filter(u => u.id !== userId));
    }
  };

  const formatSwissCurrency = (val: number) => {
    return new Intl.NumberFormat('de-CH', { minimumFractionDigits: 2, maximumFractionDigits: 2 }).format(val) + ' CHF';
  };

  if (selectedInvoice) {
    return <DocumentPreview type="INVOICE" document={selectedInvoice} onBack={() => setSelectedInvoice(null)} />;
  }

  const renderOverview = () => (
    <div className="grid grid-cols-1 md:grid-cols-3 gap-8 animate-in fade-in duration-300">
       <Card className="p-8 space-y-6">
          <div className="flex items-center gap-4">
             <div className="w-16 h-16 rounded-full bg-brand-light dark:bg-[#262626] border border-gray-200 dark:border-[#333] flex items-center justify-center text-xl font-bold text-brand-dark dark:text-white shadow-sm">
                {company.logo}
             </div>
             <div>
                <h2 className="text-lg font-bold text-brand-dark dark:text-white">{company.name}</h2>
                <p className="text-xs text-gray-500 font-medium">{company.sector}</p>
             </div>
          </div>
          
          <div className="space-y-4 pt-4 border-t border-gray-100 dark:border-[#333]">
             <div className="flex items-center gap-3 text-sm">
                <Shield size={16} className="text-brand-medium" />
                <span className="text-gray-600 dark:text-gray-300 font-mono">{company.uid}</span>
             </div>
             {company.gln && (
                <div className="flex items-center gap-3 text-sm">
                    <span className="w-4 flex justify-center text-[10px] font-bold text-brand-medium">GLN</span>
                    <span className="text-gray-600 dark:text-gray-300 font-mono">{company.gln}</span>
                </div>
             )}
             <div className="flex items-center gap-3 text-sm">
                <Globe size={16} className="text-brand-medium" />
                <a href={`https://${company.website}`} target="_blank" rel="noreferrer" className="text-brand-dark dark:text-white hover:underline">{company.website || '-'}</a>
             </div>
          </div>
       </Card>

       <Card className="p-8 space-y-6">
          <h3 className="text-xs font-bold uppercase tracking-widest text-brand-dark dark:text-white mb-4 flex items-center gap-2">
             <MapPin size={16} /> {t('location_contact')}
          </h3>
          <div className="space-y-1">
             <p className="text-sm text-gray-700 dark:text-gray-200">{company.address}</p>
             <p className="text-sm text-gray-700 dark:text-gray-200">{company.zip} {company.city}</p>
             <p className="text-sm text-gray-700 dark:text-gray-200">{company.country}</p>
          </div>
          <div className="pt-4 mt-4 border-t border-gray-100 dark:border-[#333]">
             <p className="text-xs font-bold text-gray-400 uppercase mb-1">{t('primary_contact')}</p>
             <div className="flex items-center gap-2">
                <Mail size={14} className="text-brand-medium" />
                <span className="text-sm font-medium text-brand-dark dark:text-white">{company.contactEmail}</span>
             </div>
          </div>
       </Card>

       <Card className="p-8 flex flex-col justify-between">
          <div>
             <h3 className="text-xs font-bold uppercase tracking-widest text-brand-dark dark:text-white mb-6">{t('key_metrics')}</h3>
             <div className="grid grid-cols-2 gap-4">
                <div className="p-4 bg-gray-50 dark:bg-[#1A1A1A] rounded-[6px] border border-gray-100 dark:border-[#333]">
                   <p className="text-[10px] text-gray-400 font-bold uppercase">{t('total_invoices')}</p>
                   <p className="text-2xl font-bold text-brand-dark dark:text-white mt-1">{companyInvoices.length}</p>
                </div>
                <div className="p-4 bg-gray-50 dark:bg-[#1A1A1A] rounded-[6px] border border-gray-100 dark:border-[#333]">
                   <p className="text-[10px] text-gray-400 font-bold uppercase">{t('users')}</p>
                   {/* Use usersList.length to reflect live updates */}
                   <p className="text-2xl font-bold text-brand-dark dark:text-white mt-1">{usersList.length}</p>
                </div>
             </div>
          </div>
          <div className="mt-6">
             <div className="text-[10px] font-bold text-gray-400 uppercase mb-2">{t('active_channels')}</div>
             <div className="flex gap-2">
                {company.channels.filter(c => c.status === 'Active' && c.type !== ChannelType.EDI).map(c => (
                   <div key={c.type} className="w-8 h-8 rounded-full border border-gray-200 dark:border-[#333] flex items-center justify-center bg-white dark:bg-[#262626]" title={c.type}>
                      <BrandLogo type={c.type} size={20} />
                   </div>
                ))}
             </div>
          </div>
       </Card>
    </div>
  );

  const renderInvoices = () => (
    <Card className="overflow-hidden border-t-4 border-t-brand-medium p-0 animate-in fade-in duration-300">
       <Table>
          <Thead>
             <Tr isHeader>
                <Th>
                    <div className="flex flex-col gap-1.5 pb-1">
                        <span className="text-[10px] font-bold uppercase text-gray-500">{t('doc_number')}</span>
                        <input 
                            className="w-full bg-white dark:bg-[#1F1F1F] border border-gray-200 dark:border-gray-700 rounded-sm h-7 text-[10px] px-2 focus:outline-none focus:border-brand-medium transition-colors"
                            placeholder={t('filter_placeholder')}
                            onChange={(e) => handleInvoiceFilterChange('number', e.target.value)}
                        />
                    </div>
                </Th>
                <Th>
                    <div className="flex flex-col gap-1.5 pb-1">
                        <span className="text-[10px] font-bold uppercase text-gray-500">{t('company')}</span>
                        <input 
                            className="w-full bg-white dark:bg-[#1F1F1F] border border-gray-200 dark:border-gray-700 rounded-sm h-7 text-[10px] px-2 focus:outline-none focus:border-brand-medium transition-colors"
                            placeholder={t('filter_placeholder')}
                            onChange={(e) => handleInvoiceFilterChange('customer', e.target.value)}
                        />
                    </div>
                </Th>
                {/* Assignee Column - Replaced 'Customer' label */}
                <Th>
                    <div className="flex flex-col gap-1.5 pb-1">
                        <span className="text-[10px] font-bold uppercase text-gray-500">{t('assignee')}</span>
                        <input 
                            className="w-full bg-white dark:bg-[#1F1F1F] border border-gray-200 dark:border-gray-700 rounded-sm h-7 text-[10px] px-2 focus:outline-none focus:border-brand-medium transition-colors"
                            placeholder={t('filter_placeholder')}
                            onChange={(e) => handleInvoiceFilterChange('assignedTo', e.target.value)}
                        />
                    </div>
                </Th>
                <Th>
                    <div className="flex flex-col gap-1.5 pb-1">
                        <span className="text-[10px] font-bold uppercase text-gray-500">{t('date')}</span>
                        <input 
                            className="w-full bg-white dark:bg-[#1F1F1F] border border-gray-200 dark:border-gray-700 rounded-sm h-7 text-[10px] px-2 focus:outline-none focus:border-brand-medium transition-colors"
                            placeholder="DD.MM.YYYY"
                            onChange={(e) => handleInvoiceFilterChange('date', e.target.value)}
                        />
                    </div>
                </Th>
                <Th>
                    <div className="flex flex-col gap-1.5 pb-1">
                        <span className="text-[10px] font-bold uppercase text-gray-500">{t('amount')}</span>
                        <input 
                            className="w-full bg-white dark:bg-[#1F1F1F] border border-gray-200 dark:border-gray-700 rounded-sm h-7 text-[10px] px-2 focus:outline-none focus:border-brand-medium transition-colors"
                            placeholder={t('filter_placeholder')}
                            onChange={(e) => handleInvoiceFilterChange('net', e.target.value)}
                        />
                    </div>
                </Th>
                <Th>
                    <div className="flex flex-col gap-1.5 pb-1">
                        <span className="text-[10px] font-bold uppercase text-gray-500">{t('channel')}</span>
                        <select 
                            className="w-full bg-white dark:bg-[#1F1F1F] border border-gray-200 dark:border-gray-700 rounded-sm h-7 text-[10px] px-1 focus:outline-none focus:border-brand-medium transition-colors cursor-pointer text-gray-600 dark:text-gray-300"
                            onChange={(e) => handleInvoiceFilterChange('channel', e.target.value)}
                        >
                            <option value="">{t('all')}</option>
                            {Object.values(ChannelType).filter(c => c !== ChannelType.EDI).map(c => (
                                <option key={c} value={c}>{c}</option>
                            ))}
                        </select>
                    </div>
                </Th>
                <Th>
                    <div className="flex flex-col gap-1.5 pb-1">
                        <span className="text-[10px] font-bold uppercase text-gray-500">{t('status')}</span>
                        <select 
                            className="w-full bg-white dark:bg-[#1F1F1F] border border-gray-200 dark:border-gray-700 rounded-sm h-7 text-[10px] px-1 focus:outline-none focus:border-brand-medium transition-colors cursor-pointer text-gray-600 dark:text-gray-300"
                            onChange={(e) => handleInvoiceFilterChange('status', e.target.value)}
                        >
                            <option value="">{t('all')}</option>
                            <option value="completed">{t('status_completed')}</option>
                            <option value="failed">{t('status_failed')}</option>
                            <option value="draft">{t('status_draft')}</option>
                            <option value="rejected">{t('status_rejected')}</option>
                        </select>
                    </div>
                </Th>
                <Th className="text-right align-bottom pb-3">{t('actions')}</Th>
             </Tr>
          </Thead>
          <Tbody>
             {companyInvoices.length > 0 ? companyInvoices.map(inv => {
                const assignedUser = inv.assignedTo ? getUserDetails(inv.assignedTo) : null;
                return (
                <Tr 
                  key={inv.id} 
                  onClick={() => setSelectedInvoice(inv)}
                  className="cursor-pointer hover:bg-gray-50 dark:hover:bg-[#1A1A1A] transition-colors"
                >
                   <Td className="font-bold text-brand-dark dark:text-white">{inv.number}</Td>
                   
                   {/* Customer Column */}
                   <Td className="text-sm font-medium text-[#161616] dark:text-white">
                      {inv.customer}
                   </Td>

                   {/* Assignee Column showing assigned User */}
                   <Td>
                      {assignedUser ? (
                        <span className="text-sm font-medium text-[#161616] dark:text-white">{assignedUser.name}</span>
                      ) : (
                        <span className="text-sm text-gray-400 italic">{t('unassigned')}</span>
                      )}
                   </Td>

                   <Td className="text-gray-500 dark:text-gray-400 text-xs">{inv.date}</Td>
                   <Td className="font-medium">{formatSwissCurrency(inv.net)}</Td>
                   <Td>
                      <div className="flex items-center gap-2">
                         <BrandLogo type={inv.channel} size={18} />
                         <span className="text-[9px] font-bold uppercase text-gray-500">{inv.channel}</span>
                      </div>
                   </Td>
                   <Td>
                      {inv.status === 'completed' ? (
                         <span className="text-green-600 text-[10px] font-bold uppercase flex items-center gap-1"><Check size={10} strokeWidth={4} /> {t('sent')}</span>
                      ) : (inv.status === 'failed' || inv.status === 'rejected') ? (
                         <span className="text-red-600 text-[10px] font-bold uppercase flex items-center gap-1"><AlertCircle size={10} strokeWidth={4} /> {t('failed')}</span>
                      ) : (
                         <span className="text-gray-400 text-[10px] font-bold uppercase">{t('draft')}</span>
                      )}
                   </Td>
                   <Td className="text-right">
                      <button 
                        className="text-brand-medium hover:text-brand-dark transition-colors"
                        onClick={(e) => {
                           e.stopPropagation();
                           setSelectedInvoice(inv);
                        }}
                      >
                         <ArrowUpRight size={16} />
                      </button>
                   </Td>
                </Tr>
             )}) : (
                <Tr>
                   <Td colSpan={8} className="text-center py-12 text-gray-400 font-bold uppercase tracking-widest text-xs">{t('no_invoices_found')}</Td>
                </Tr>
             )}
          </Tbody>
       </Table>
    </Card>
  );

  const renderUsers = () => (
    <Card className="overflow-hidden p-0 animate-in fade-in duration-300 border-t-4 border-t-brand-medium">
       <div className="px-6 py-4 border-b border-gray-200 dark:border-[#393939] bg-white dark:bg-[#161616] flex justify-between items-center">
          <h3 className="font-bold text-brand-dark dark:text-white text-sm uppercase tracking-widest">{t('associated_users')}</h3>
          <Button size="sm" onClick={() => setIsAddingUser(true)} className="gap-2" disabled={isAddingUser}>
             <Plus size={14} /> {t('add_user')}
          </Button>
       </div>
       <Table>
          <Thead>
             <Tr isHeader>
                <Th>
                  <div className="flex flex-col gap-1.5 pb-1">
                    <span className="text-[10px] font-bold uppercase text-gray-500">{t('user')}</span>
                    <input 
                      className="w-full bg-white dark:bg-[#1F1F1F] border border-gray-200 dark:border-gray-700 rounded-sm h-7 text-[10px] px-2 focus:outline-none focus:border-brand-medium transition-colors"
                      placeholder={t('filter_placeholder')}
                      value={userFilters.name}
                      onChange={(e) => setUserFilters({...userFilters, name: e.target.value})}
                    />
                  </div>
                </Th>
                <Th>
                  <div className="flex flex-col gap-1.5 pb-1">
                    <span className="text-[10px] font-bold uppercase text-gray-500">{t('email_address')}</span>
                    <input 
                      className="w-full bg-white dark:bg-[#1F1F1F] border border-gray-200 dark:border-gray-700 rounded-sm h-7 text-[10px] px-2 focus:outline-none focus:border-brand-medium transition-colors"
                      placeholder={t('filter_placeholder')}
                      value={userFilters.email}
                      onChange={(e) => setUserFilters({...userFilters, email: e.target.value})}
                    />
                  </div>
                </Th>
                <Th>
                  <div className="flex flex-col gap-1.5 pb-1">
                    <span className="text-[10px] font-bold uppercase text-gray-500">{t('role')}</span>
                    <select 
                      className="w-full bg-white dark:bg-[#1F1F1F] border border-gray-200 dark:border-gray-700 rounded-sm h-7 text-[10px] px-1 focus:outline-none focus:border-brand-medium transition-colors cursor-pointer text-gray-600 dark:text-gray-300"
                      value={userFilters.role}
                      onChange={(e) => setUserFilters({...userFilters, role: e.target.value})}
                    >
                      <option value="All">{t('all')}</option>
                      <option value="Admin">{t('role_admin')}</option>
                      <option value="Accountant">{t('role_accountant')}</option>
                      <option value="Viewer">{t('role_viewer')}</option>
                    </select>
                  </div>
                </Th>
                <Th>
                  <span className="text-[10px] font-bold uppercase text-gray-500">{t('last_login')}</span>
                </Th>
                <Th className="text-right">{t('actions')}</Th>
             </Tr>
          </Thead>
          <Tbody>
             {isAddingUser && (
                <Tr className="bg-gray-50 dark:bg-[#1A1A1A]">
                   <Td>
                      <Input 
                        placeholder={t('full_name')}
                        value={newUser.name}
                        onChange={(e) => setNewUser({...newUser, name: e.target.value})}
                        className="h-8 text-xs bg-white dark:bg-black"
                      />
                   </Td>
                   <Td>
                      <Input 
                        placeholder={t('email_address')}
                        value={newUser.email}
                        onChange={(e) => setNewUser({...newUser, email: e.target.value})}
                        className="h-8 text-xs bg-white dark:bg-black"
                      />
                   </Td>
                   <Td>
                      <select 
                        value={newUser.role}
                        onChange={(e) => setNewUser({...newUser, role: e.target.value})}
                        className="h-8 w-full bg-white dark:bg-black border border-gray-200 dark:border-[#333] rounded-[6px] text-xs px-2 outline-none focus:border-brand-medium"
                      >
                         <option value="Admin">{t('role_admin')}</option>
                         <option value="Accountant">{t('role_accountant')}</option>
                         <option value="Viewer">{t('role_viewer')}</option>
                      </select>
                   </Td>
                   <Td><span className="text-xs text-gray-400 italic">{t('pending_ellipsis')}</span></Td>
                   <Td className="text-right">
                      <div className="flex items-center justify-end gap-2">
                         <button onClick={handleAddUser} className="p-1.5 bg-brand-medium text-white rounded hover:bg-brand-dark transition-colors">
                            <Check size={14} />
                         </button>
                         <button onClick={() => setIsAddingUser(false)} className="p-1.5 bg-gray-200 text-gray-500 rounded hover:bg-gray-300 dark:bg-[#333] dark:text-gray-400 dark:hover:bg-[#444] transition-colors">
                            <X size={14} />
                         </button>
                      </div>
                   </Td>
                </Tr>
             )}

             {filteredUsers.length > 0 ? filteredUsers.map(user => (
                <Tr key={user.id}>
                   <Td>
                      <div className="flex items-center gap-3">
                         <div className="w-8 h-8 rounded-full bg-brand-light dark:bg-[#262626] flex items-center justify-center text-xs font-bold text-brand-dark dark:text-white">
                            {user.name ? user.name.split(' ').map((n: string) => n[0]).join('') : 'U'}
                         </div>
                         <span className="font-bold text-brand-dark dark:text-white">{user.name}</span>
                      </div>
                   </Td>
                   <Td className="text-gray-500 dark:text-gray-400">{user.email}</Td>
                   <Td>
                      <span className="px-2 py-0.5 bg-gray-100 dark:bg-[#262626] rounded text-[10px] font-bold uppercase tracking-widest text-gray-600 dark:text-gray-300">
                         {user.role}
                      </span>
                   </Td>
                   <Td className="text-gray-500 dark:text-gray-400 text-xs font-mono">{user.lastLogin}</Td>
                   <Td className="text-right">
                      <div className="flex items-center justify-end gap-2">
                         <button 
                           onClick={() => navigate(`/settings/users/${user.id}`)}
                           className="text-brand-medium hover:text-brand-dark transition-colors"
                           title="View Details"
                         >
                            <ArrowUpRight size={16} />
                         </button>
                         <button 
                           onClick={() => handleDeleteUser(user.id)}
                           className="text-gray-400 hover:text-red-600 transition-colors"
                           title="Delete User"
                         >
                            <Trash2 size={16} />
                         </button>
                      </div>
                   </Td>
                </Tr>
             )) : (
                !isAddingUser && (
                   <Tr>
                      <Td colSpan={5} className="text-center py-12 text-gray-400 font-bold uppercase tracking-widest text-xs">{t('no_users_found')}</Td>
                   </Tr>
                )
             )}
          </Tbody>
       </Table>
    </Card>
  );

  const renderChannels = () => (
    <div className="grid grid-cols-1 gap-12 animate-in fade-in duration-300">
       {/* Inbound Section */}
       {company.inboundChannels && company.inboundChannels.length > 0 && (
         <div>
            <h4 className="text-xs font-bold uppercase tracking-widest text-gray-500 mb-6 flex items-center gap-2">
               {t('inbound_channels')} <div className="h-px flex-1 bg-gray-200 dark:bg-[#333]"></div>
            </h4>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                {company.inboundChannels.map((channel, i) => (
                    <Card key={i} className={`p-6 border-l-4 ${channel.status === 'Active' ? 'border-l-gray-500' : channel.status === 'Pending' ? 'border-l-yellow-500' : 'border-l-gray-300'}`}>
                        <div className="flex items-start justify-between">
                            <div className="flex items-center gap-4">
                                <BrandLogo type={channel.type} size={40} />
                                <div>
                                    <h4 className="font-bold text-brand-dark dark:text-white text-lg">{channel.type}</h4>
                                    <p className={`text-[10px] font-black uppercase tracking-widest ${
                                        channel.status === 'Active' ? 'text-gray-600 dark:text-gray-400' : channel.status === 'Pending' ? 'text-yellow-600' : 'text-gray-400'
                                    }`}>
                                        {channel.status}
                                    </p>
                                </div>
                            </div>
                            <Toggle 
                                label="" 
                                enabled={channel.status === 'Active'} 
                                onChange={() => toggleChannelStatus('inbound', channel.type)} 
                            />
                        </div>
                        
                        {channel.identifier && (
                            <div className="mt-6 pt-4 border-t border-gray-100 dark:border-[#333]">
                                <p className="text-[10px] font-bold text-gray-400 uppercase tracking-widest mb-1">{t('identifier')}</p>
                                <p className="text-sm font-mono text-gray-700 dark:text-gray-300 bg-gray-50 dark:bg-[#1A1A1A] p-2 rounded border border-gray-200 dark:border-[#333]">
                                    {channel.identifier}
                                </p>
                            </div>
                        )}
                        
                        <div className="mt-6 flex justify-end">
                            <Button 
                                variant="outline" 
                                size="sm" 
                                className="text-[10px] h-8"
                                onClick={() => handleConfigureChannel(channel.type, 'inbound')}
                            >
                                {t('configure')}
                            </Button>
                        </div>
                    </Card>
                ))}
            </div>
         </div>
       )}

       {/* Outbound Section */}
       <div>
          <h4 className="text-xs font-bold uppercase tracking-widest text-brand-medium mb-6 flex items-center gap-2">
             {t('outbound_channels')} <div className="h-px flex-1 bg-brand-light dark:bg-[#333]"></div>
          </h4>
          
          {/* Global Automation Toggle */}
          <Card className="p-6 mb-6 border-l-4 border-l-brand-dark">
             <div className="flex items-center justify-between">
                <div className="flex items-center gap-4">
                   <div className="w-10 h-10 rounded-full bg-brand-light dark:bg-[#262626] flex items-center justify-center text-brand-dark dark:text-white">
                      <Zap size={20} />
                   </div>
                   <div>
                      <h4 className="font-bold text-brand-dark dark:text-white text-sm uppercase tracking-wider">{t('automate_process')}</h4>
                      <p className="text-xs text-gray-500 dark:text-gray-400 mt-0.5">{t('automate_process_desc')}</p>
                   </div>
                </div>
                <Toggle 
                   label={company.automateProcess ? t('active') : t('inactive')}
                   enabled={!!company.automateProcess} 
                   onChange={toggleCompanyAutomation} 
                />
             </div>
          </Card>

          {/* Automated Channel Fallback Toggle */}
          <Card className="p-6 mb-6 border-l-4 border-l-brand-dark bg-white dark:bg-[#1A1A1A] border-gray-200 dark:border-gray-800">
             <div className="flex items-center justify-between">
                <div className="flex items-center gap-4">
                   <div className="w-10 h-10 rounded-full bg-[#4ade80]/10 dark:bg-[#4ade80]/20 flex items-center justify-center text-[#16a34a] dark:text-[#4ade80]">
                      <RefreshCw size={20} />
                   </div>
                   <div>
                      <h4 className="font-bold text-brand-dark dark:text-white text-sm uppercase tracking-wider">{t('automated_channel_fallback')}</h4>
                      <p className="text-xs text-gray-500 dark:text-gray-400 mt-0.5 max-w-xl">
                        {t('auto_channel_fallback_desc')}
                      </p>
                   </div>
                </div>
                <Toggle 
                   label={company.automatedChannelFallback ? 'ACTIVE' : 'INACTIVE'}
                   enabled={!!company.automatedChannelFallback} 
                   onChange={toggleChannelFallback} 
                   labelClassName="!text-[#16a34a] dark:!text-[#4ade80] font-bold tracking-widest text-xs"
                />
             </div>
          </Card>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {company.channels.filter(c => c.type !== ChannelType.EDI).map(channel => (
                <Card key={channel.type} className={`p-6 border-l-4 ${channel.status === 'Active' ? 'border-l-brand-medium' : channel.status === 'Pending' ? 'border-l-yellow-500' : 'border-l-gray-300'}`}>
                    <div className="flex items-start justify-between">
                        <div className="flex items-center gap-4">
                        <BrandLogo type={channel.type} size={40} />
                        <div>
                            <h4 className="font-bold text-brand-dark dark:text-white text-lg">{channel.type}</h4>
                            <p className={`text-[10px] font-black uppercase tracking-widest ${
                                channel.status === 'Active' ? 'text-brand-medium' : channel.status === 'Pending' ? 'text-yellow-600' : 'text-gray-400'
                            }`}>
                                {channel.status}
                            </p>
                        </div>
                        </div>
                        <Toggle 
                            label="" 
                            enabled={channel.status === 'Active'} 
                            onChange={() => toggleChannelStatus('outbound', channel.type)} 
                        />
                    </div>
                    
                    {channel.identifier && (
                        <div className="mt-6 pt-4 border-t border-gray-100 dark:border-[#333]">
                        <p className="text-[10px] font-bold text-gray-400 uppercase tracking-widest mb-1">{t('identifier')}</p>
                        <p className="text-sm font-mono text-gray-700 dark:text-gray-300 bg-gray-50 dark:bg-[#1A1A1A] p-2 rounded border border-gray-200 dark:border-[#333]">
                            {channel.identifier}
                        </p>
                        </div>
                    )}
                    
                    <div className="mt-6 flex justify-end">
                        <Button 
                            variant="outline" 
                            size="sm" 
                            className="text-[10px] h-8"
                            onClick={() => handleConfigureChannel(channel.type, 'outbound')}
                        >
                            {t('configure')}
                        </Button>
                    </div>
                </Card>
            ))}
          </div>
       </div>
    </div>
  );

  return (
    <div className="p-6 space-y-8 max-w-[1400px] mx-auto animate-in fade-in duration-500">
      <PageHeader 
        title={company.name}
        breadcrumbs={[{ label: t('main') }, { label: t('companies') }, { label: company.name }]}
        onBack={() => navigate(-1)}
        actions={
           <span className={`px-3 py-1 rounded text-[10px] font-black uppercase tracking-widest border ${
              company.status === 'Active' 
              ? 'bg-green-50 text-green-700 border-green-200 dark:bg-green-900/20 dark:text-green-400' 
              : 'bg-gray-100 text-gray-500 border-gray-200'
           }`}>
              {company.status}
           </span>
        }
      />

      <div className="flex items-center gap-1 bg-[#F5F7FA] dark:bg-[#262626] p-1 rounded-md w-fit mb-6">
         {(['OVERVIEW', 'INVOICES', 'USERS', 'CHANNELS'] as const).map(tab => (
            <button
               key={tab}
               onClick={() => setActiveTab(tab)}
               className={`h-8 px-6 text-[10px] font-bold uppercase tracking-widest rounded-sm transition-all ${
                  activeTab === tab 
                  ? 'bg-white dark:bg-[#161616] text-brand-dark dark:text-white shadow-sm' 
                  : 'text-gray-500 hover:text-brand-dark dark:hover:text-white'
               }`}
            >
               {t(tab.toLowerCase() as any)}
            </button>
         ))}
      </div>

      <div>
         {activeTab === 'OVERVIEW' && renderOverview()}
         {activeTab === 'INVOICES' && renderInvoices()}
         {activeTab === 'USERS' && renderUsers()}
         {activeTab === 'CHANNELS' && renderChannels()}
      </div>
    </div>
  );
};

export default CompanyDetail;
