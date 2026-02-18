
import React, { useState, useEffect, useMemo } from 'react';
import { useNavigate, useLocation } from 'react-router-dom';
import { PageHeader, Card, Button, Input, Select, Table, Thead, Tbody, Tr, Th, Td, CustomSelect, Toggle } from '../../components/UI';
import {
   User, Globe, Plus, Search, Shield, Check, X, MoreHorizontal, ArrowUpRight,
   Trash2, Activity as ActivityIcon, FileText, Settings, Download, Lock, AlertCircle, TrendingUp, MapPin, Mail
} from '../../components/Icons';
import { useTranslation } from '../../contexts/LanguageContext';
import { usersData, User as UserType } from '../../data/users';
import { activityData, userStats, ActivityType } from '../../data/userActivity';
import { usageData } from '../../data/usage';
import { ChannelType } from '../../types';
import { BrandLogo } from '../../components/BrandLogo';
import { useAdminNavigate } from '../../hooks/useAdminNavigate';

const GeneralSettings: React.FC = () => {
   const { t } = useTranslation();
   const navigate = useAdminNavigate();
   const location = useLocation();

   // Tab State
   const queryParams = new URLSearchParams(location.search);
   const initialTab = queryParams.get('tab') || 'OVERVIEW';
   const [activeTab, setActiveTab] = useState(initialTab);

   const goBack = () => navigate('/dashboard');

   // --- CHANNELS TAB STATE ---
   const [channels, setChannels] = useState({
      inbound: [
         { type: ChannelType.SFTP, status: 'Active', identifier: 'sftp.octosuite.com' },
         { type: ChannelType.API, status: 'Active', identifier: 'api.octosuite.com/v1' },
         { type: ChannelType.EMAIL, status: 'Active', identifier: 'inbound@octosuite.com' }
      ],
      outbound: [
         { type: ChannelType.EBILL, status: 'Active', identifier: '41010000000000000' },
         { type: ChannelType.EMAIL, status: 'Active', identifier: 'invoice@octosuite.com' },
         { type: ChannelType.PRINT, status: 'Inactive', identifier: '' }
      ]
   });

   const toggleChannelStatus = (category: 'inbound' | 'outbound', type: ChannelType) => {
      setChannels(prev => ({
         ...prev,
         [category]: prev[category].map(c =>
            c.type === type ? { ...c, status: c.status === 'Active' ? 'Inactive' : 'Active' } : c
         )
      }));
   };

   // --- USERS TAB STATE ---
   const [userSearchTerm, setUserSearchTerm] = useState('');
   const [isUserEditMode, setIsUserEditMode] = useState(false);
   const [userView, setUserView] = useState<'LIST' | 'FORM'>('LIST');
   const [userFormData, setUserFormData] = useState<Partial<UserType>>({
      name: '',
      email: '',
      role: 'Viewer',
      status: 'Active',
      authorizedChannels: []
   });

   useEffect(() => {
      if (location.state && location.state.editUser) {
         setUserFormData(location.state.editUser);
         setIsUserEditMode(true);
         setUserView('FORM');
         setActiveTab('USERS');
      }
   }, [location]);

   const filteredUsers = useMemo(() => {
      return usersData.filter(user =>
         user.name.toLowerCase().includes(userSearchTerm.toLowerCase()) ||
         user.email.toLowerCase().includes(userSearchTerm.toLowerCase())
      );
   }, [userSearchTerm]);

   const handleUserChannelToggle = (channel: ChannelType) => {
      const current = userFormData.authorizedChannels || [];
      if (current.includes(channel)) {
         setUserFormData({ ...userFormData, authorizedChannels: current.filter(c => c !== channel) });
      } else {
         setUserFormData({ ...userFormData, authorizedChannels: [...current, channel] });
      }
   };

   const handleUserSave = () => {
      console.log(isUserEditMode ? 'Updating user:' : 'Creating user:', userFormData);
      handleUserCancel();
   };

   const handleUserCancel = () => {
      setUserView('LIST');
      setIsUserEditMode(false);
      setUserFormData({
         name: '',
         email: '',
         role: 'Viewer',
         status: 'Active',
         authorizedChannels: []
      });
      // Clear navigation state
      if (location.state?.editUser) {
         navigate(location.pathname + location.search, { replace: true, state: {} });
      }
   };

   // --- ACTIVITY TAB HELPERS ---
   const getActivityIcon = (type: ActivityType) => {
      switch (type) {
         case 'INVOICE': return <FileText size={16} />;
         case 'ORDER': return <FileText size={16} />;
         case 'LOGIN': return <Lock size={16} />;
         case 'SETTINGS': return <Settings size={16} />;
         case 'EXPORT': return <Download size={16} />;
         default: return <ActivityIcon size={16} />;
      }
   };

   const getStatusColor = (status: string) => {
      switch (status) {
         case 'SUCCESS': return 'text-green-600 bg-green-50 dark:bg-green-900/20 dark:text-green-400';
         case 'FAILURE': return 'text-red-600 bg-red-50 dark:bg-red-900/20 dark:text-red-400';
         default: return 'text-gray-600 bg-gray-50 dark:bg-gray-800 dark:text-gray-300';
      }
   };

   // --- RENDER FUNCTIONS ---

   const renderOverview = () => (
      <div className="space-y-8 animate-in fade-in duration-300">

         {/* Organization Details Cards */}
         <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <Card className="p-8 space-y-6">
               <div className="flex items-center gap-4">
                  <div className="w-16 h-16 rounded-full bg-brand-light dark:bg-[#262626] border border-gray-200 dark:border-[#333] flex items-center justify-center text-xl font-bold text-brand-dark dark:text-white shadow-sm">
                     IO
                  </div>
                  <div>
                     <h2 className="text-lg font-bold text-brand-dark dark:text-white">iomarket AG</h2>
                     <p className="text-xs text-gray-500 font-medium">{t('technology_services')}</p>
                  </div>
               </div>

               <div className="space-y-4 pt-4 border-t border-gray-100 dark:border-[#333]">
                  <div className="flex items-center gap-3 text-sm">
                     <Shield size={16} className="text-brand-medium" />
                     <span className="text-gray-600 dark:text-gray-300 font-mono">CHE-109.324.992</span>
                  </div>
                  <div className="flex items-center gap-3 text-sm">
                     <span className="w-4 flex justify-center text-[10px] font-bold text-brand-medium">GLN</span>
                     <span className="text-gray-600 dark:text-gray-300 font-mono">7601000000000</span>
                  </div>
                  <div className="flex items-center gap-3 text-sm">
                     <Globe size={16} className="text-brand-medium" />
                     <a href="https://www.io-market.com" target="_blank" rel="noreferrer" className="text-brand-dark dark:text-white hover:underline">www.io-market.com</a>
                  </div>
               </div>
            </Card>

            <Card className="p-8 space-y-6">
               <h3 className="text-xs font-bold uppercase tracking-widest text-brand-dark dark:text-white mb-4 flex items-center gap-2">
                  <MapPin size={16} /> {t('location_contact')}
               </h3>
               <div className="space-y-1">
                  <p className="text-sm text-gray-700 dark:text-gray-200">Bahnhofstrasse 22</p>
                  <p className="text-sm text-gray-700 dark:text-gray-200">9470 Buchs SG</p>
                  <p className="text-sm text-gray-700 dark:text-gray-200">{t('switzerland')}</p>
               </div>
               <div className="pt-4 mt-4 border-t border-gray-100 dark:border-[#333]">
                  <p className="text-xs font-bold text-gray-400 uppercase mb-1">{t('primary_contact')}</p>
                  <div className="flex items-center gap-2">
                     <Mail size={14} className="text-brand-medium" />
                     <span className="text-sm font-medium text-brand-dark dark:text-white">info@io-market.com</span>
                  </div>
               </div>
            </Card>

            <Card className="p-8 flex flex-col justify-between">
               <div>
                  <h3 className="text-xs font-bold uppercase tracking-widest text-brand-dark dark:text-white mb-6">{t('key_metrics')}</h3>
                  <div className="grid grid-cols-2 gap-4">
                     <div className="p-4 bg-gray-50 dark:bg-[#1A1A1A] rounded-[6px] border border-gray-100 dark:border-[#333]">
                        <p className="text-[10px] text-gray-400 font-bold uppercase">{t('total_invoices')}</p>
                        <p className="text-2xl font-bold text-brand-dark dark:text-white mt-1">{usageData.txe.total.toLocaleString()}</p>
                     </div>
                     <div className="p-4 bg-gray-50 dark:bg-[#1A1A1A] rounded-[6px] border border-gray-100 dark:border-[#333]">
                        <p className="text-[10px] text-gray-400 font-bold uppercase">{t('users')}</p>
                        <p className="text-2xl font-bold text-brand-dark dark:text-white mt-1">{usersData.length}</p>
                     </div>
                  </div>
               </div>
               <div className="mt-6">
                  <div className="text-[10px] font-bold text-gray-400 uppercase mb-2">{t('active_channels')}</div>
                  <div className="flex gap-2">
                     {[ChannelType.EBILL, ChannelType.EMAIL, ChannelType.EDI, ChannelType.PRINT].map(type => (
                        <div key={type} className="w-8 h-8 rounded-full border border-gray-200 dark:border-[#333] flex items-center justify-center bg-white dark:bg-[#262626]" title={type}>
                           <BrandLogo type={type} size={20} />
                        </div>
                     ))}
                  </div>
               </div>
            </Card>
         </div>
      </div>
   );

   const renderChannels = () => (
      <div className="grid grid-cols-1 gap-12 animate-in fade-in duration-300">
         {/* Inbound Section */}
         <div>
            <h4 className="text-xs font-bold uppercase tracking-widest text-gray-500 mb-6 flex items-center gap-2">
               {t('inbound_channels')} <div className="h-px flex-1 bg-gray-200 dark:bg-[#333]"></div>
            </h4>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
               {channels.inbound.map((channel, i) => (
                  <Card key={i} className={`p-6 border-l-4 ${channel.status === 'Active' ? 'border-l-gray-500' : 'border-l-gray-300'}`}>
                     <div className="flex items-center justify-between">
                        <div className="flex items-center gap-4">
                           <BrandLogo type={channel.type} size={40} />
                           <div>
                              <h4 className="font-bold text-brand-dark dark:text-white text-lg">{channel.type}</h4>
                              {channel.identifier && (
                                 <p className="text-[10px] font-mono text-gray-500 dark:text-gray-400 mt-0.5 bg-gray-50 dark:bg-[#262626] px-1.5 py-0.5 rounded border border-gray-100 dark:border-[#333] w-fit">{channel.identifier}</p>
                              )}
                           </div>
                        </div>
                        <Toggle
                           label={channel.status}
                           enabled={channel.status === 'Active'}
                           onChange={() => toggleChannelStatus('inbound', channel.type)}
                        />
                     </div>
                  </Card>
               ))}
            </div>
         </div>

         {/* Outbound Section */}
         <div>
            <h4 className="text-xs font-bold uppercase tracking-widest text-brand-medium mb-6 flex items-center gap-2">
               {t('outbound_channels')} <div className="h-px flex-1 bg-brand-light dark:bg-[#333]"></div>
            </h4>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
               {channels.outbound.map(channel => (
                  <Card key={channel.type} className={`p-6 border-l-4 ${channel.status === 'Active' ? 'border-l-brand-medium' : 'border-l-gray-300'}`}>
                     <div className="flex items-center justify-between">
                        <div className="flex items-center gap-4">
                           <BrandLogo type={channel.type} size={40} />
                           <div>
                              <h4 className="font-bold text-brand-dark dark:text-white text-lg">{channel.type}</h4>
                              {channel.identifier ? (
                                 <p className="text-[10px] font-mono text-gray-500 dark:text-gray-400 mt-0.5 bg-gray-50 dark:bg-[#262626] px-1.5 py-0.5 rounded border border-gray-100 dark:border-[#333] w-fit">{channel.identifier}</p>
                              ) : (
                                 <p className="text-[10px] font-mono text-gray-400 dark:text-gray-500 mt-0.5 italic">{t('no_identifier')}</p>
                              )}
                           </div>
                        </div>
                        <Toggle
                           label={channel.status}
                           enabled={channel.status === 'Active'}
                           onChange={() => toggleChannelStatus('outbound', channel.type)}
                        />
                     </div>
                  </Card>
               ))}
            </div>
         </div>
      </div>
   );

   const renderUserForm = () => (
      <div className="space-y-8 animate-in fade-in duration-300 pt-6">
         <div className="flex items-center gap-4">
            <button onClick={handleUserCancel} className="p-2 hover:bg-gray-100 dark:hover:bg-[#262626] rounded-full transition-colors">
               <X size={20} className="text-gray-500" />
            </button>
            <h3 className="text-lg font-bold text-brand-dark dark:text-white">{isUserEditMode ? t('edit_user') : t('create_user')}</h3>
         </div>

         <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
            <div className="lg:col-span-2 space-y-8">
               <Card className="p-8 space-y-8">
                  <div className="flex items-center gap-3 pb-4 border-b border-gray-100 dark:border-[#333]">
                     <User size={20} className="text-brand-medium" />
                     <h3 className="text-sm font-bold text-brand-dark dark:text-white uppercase tracking-widest">{t('user_details')}</h3>
                  </div>

                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                     <div className="space-y-2">
                        <label className="text-[10px] font-bold uppercase tracking-widest text-gray-500 dark:text-gray-400">{t('full_name')}</label>
                        <Input
                           value={userFormData.name}
                           onChange={(e) => setUserFormData({ ...userFormData, name: e.target.value })}
                           placeholder="e.g. Jane Doe"
                        />
                     </div>
                     <div className="space-y-2">
                        <label className="text-[10px] font-bold uppercase tracking-widest text-gray-500 dark:text-gray-400">{t('email_address')}</label>
                        <Input
                           value={userFormData.email}
                           onChange={(e) => setUserFormData({ ...userFormData, email: e.target.value })}
                           placeholder="user@company.com"
                        />
                     </div>
                     <div className="space-y-2">
                        <label className="text-[10px] font-bold uppercase tracking-widest text-gray-500 dark:text-gray-400">{t('role')}</label>
                        <CustomSelect
                           label=""
                           value={userFormData.role || 'Viewer'}
                           options={['Administrator', 'Accountant', 'Viewer']}
                           onSelect={(val) => setUserFormData({ ...userFormData, role: val as any })}
                        />
                     </div>
                     <div className="space-y-2 flex flex-col justify-end pb-2">
                        <Toggle
                           label={t('account_active')}
                           enabled={userFormData.status === 'Active'}
                           onChange={(enabled) => setUserFormData({ ...userFormData, status: enabled ? 'Active' : 'Inactive' })}
                        />
                     </div>
                  </div>
               </Card>

               <Card className="p-8 space-y-6">
                  <div className="flex items-center gap-3 pb-4 border-b border-gray-100 dark:border-[#333]">
                     <Shield size={20} className="text-brand-medium" />
                     <h3 className="text-sm font-bold text-brand-dark dark:text-white uppercase tracking-widest">{t('channel_permissions')}</h3>
                  </div>

                  <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                     {Object.values(ChannelType).map((channel) => (
                        <button
                           key={channel}
                           onClick={() => handleUserChannelToggle(channel)}
                           className={`flex flex-col items-center justify-center gap-3 p-4 rounded-[6px] border transition-all ${userFormData.authorizedChannels?.includes(channel)
                                 ? 'bg-brand-medium/10 border-brand-medium text-brand-dark dark:text-white'
                                 : 'bg-gray-50 dark:bg-[#1A1A1A] border-gray-200 dark:border-[#333] text-gray-400 hover:border-gray-300 dark:hover:border-gray-600'
                              }`}
                        >
                           <div className={`w-4 h-4 rounded border flex items-center justify-center ${userFormData.authorizedChannels?.includes(channel) ? 'bg-brand-medium border-brand-medium text-white' : 'border-gray-300 dark:border-gray-600'
                              }`}>
                              {userFormData.authorizedChannels?.includes(channel) && <Check size={10} strokeWidth={4} />}
                           </div>
                           <span className="text-xs font-bold uppercase tracking-wider">{channel}</span>
                        </button>
                     ))}
                  </div>
               </Card>
            </div>

            <div className="space-y-6">
               <div className="flex flex-col gap-3">
                  <Button onClick={handleUserSave} className="w-full shadow-lg">
                     {isUserEditMode ? t('update_user') : t('create_user_btn')}
                  </Button>
                  <Button variant="ghost" onClick={handleUserCancel} className="w-full">{t('cancel')}</Button>
               </div>
            </div>
         </div>
      </div>
   );

   const renderUsers = () => {
      if (userView === 'FORM') return renderUserForm();

      return (
         <div className="animate-in fade-in duration-300 space-y-6">
            <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
               <div className="relative group w-full sm:w-80">
                  <Search size={16} className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400 group-focus-within:text-brand-medium transition-colors" />
                  <Input
                     placeholder={t('search_users')}
                     className="pl-10"
                     value={userSearchTerm}
                     onChange={(e) => setUserSearchTerm(e.target.value)}
                  />
               </div>
               <Button onClick={() => { setIsUserEditMode(false); setUserView('FORM'); }} className="flex items-center gap-2 shadow-lg">
                  <Plus size={16} /> {t('add_user')}
               </Button>
            </div>

            <Card className="overflow-hidden border-t-4 border-t-brand-medium p-0">
               <Table>
                  <Thead>
                     <Tr isHeader>
                        <Th>{t('user')}</Th>
                        <Th>{t('role')}</Th>
                        <Th>{t('status')}</Th>
                        <Th>{t('channel_permissions')}</Th>
                        <Th className="text-right">{t('actions')}</Th>
                     </Tr>
                  </Thead>
                  <Tbody>
                     {filteredUsers.map((user) => (
                        <Tr
                           key={user.id}
                           onClick={() => navigate(`/settings/users/${user.id}`)}
                           className="cursor-pointer hover:bg-gray-50 dark:hover:bg-[#1A1A1A] transition-colors"
                        >
                           <Td>
                              <div className="flex items-center gap-3">
                                 <div className="w-9 h-9 rounded-full bg-brand-light dark:bg-[#262626] border border-gray-200 dark:border-[#333] flex items-center justify-center text-xs font-bold text-brand-dark dark:text-white">
                                    {user.avatarInitials}
                                 </div>
                                 <div>
                                    <p className="text-sm font-bold text-brand-dark dark:text-white">{user.name}</p>
                                    <p className="text-[10px] text-gray-500 font-medium">{user.email}</p>
                                 </div>
                              </div>
                           </Td>
                           <Td>
                              <div className="flex items-center gap-1.5">
                                 <Shield size={12} className="text-brand-medium" />
                                 <span className="text-sm font-medium text-gray-700 dark:text-gray-300">{user.role}</span>
                              </div>
                           </Td>
                           <Td>
                              <span className={`px-2 py-0.5 rounded text-[10px] font-black uppercase tracking-widest border ${user.status === 'Active'
                                    ? 'bg-green-50 text-green-700 border-green-200 dark:bg-green-900/20 dark:text-green-400 dark:border-green-900/30'
                                    : 'bg-gray-100 text-gray-500 border-gray-200 dark:bg-[#262626] dark:text-gray-400 dark:border-[#333]'
                                 }`}>
                                 {user.status}
                              </span>
                           </Td>
                           <Td>
                              <div className="flex items-center gap-1">
                                 {user.authorizedChannels.map(ch => (
                                    <span key={ch} className="text-[9px] font-bold uppercase tracking-wider text-gray-500 bg-gray-100 dark:bg-[#262626] px-1.5 py-0.5 rounded">
                                       {ch}
                                    </span>
                                 ))}
                              </div>
                           </Td>
                           <Td className="text-right">
                              <button className="p-2 hover:bg-gray-100 dark:hover:bg-[#262626] rounded-full text-gray-400 hover:text-brand-dark dark:hover:text-white transition-colors">
                                 <MoreHorizontal size={16} />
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

   const renderActivity = () => (
      <div className="animate-in fade-in duration-300 space-y-8">
         {/* KPI Cards */}
         <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <Card className="p-6 flex items-center justify-between">
               <div>
                  <p className="text-[10px] font-bold uppercase tracking-widest text-gray-500 dark:text-gray-400">{t('active_users_24h')}</p>
                  <h3 className="text-3xl font-black text-brand-dark dark:text-white mt-1">{userStats.activeUsersToday}</h3>
               </div>
               <div className="w-12 h-12 bg-blue-50 dark:bg-blue-900/20 rounded-full flex items-center justify-center text-blue-600 dark:text-blue-400">
                  <User size={24} />
               </div>
            </Card>

            <Card className="p-6 flex items-center justify-between">
               <div>
                  <p className="text-[10px] font-bold uppercase tracking-widest text-gray-500 dark:text-gray-400">{t('total_actions_today')}</p>
                  <h3 className="text-3xl font-black text-brand-dark dark:text-white mt-1">{userStats.totalActionsToday}</h3>
               </div>
               <div className="w-12 h-12 bg-green-50 dark:bg-green-900/20 rounded-full flex items-center justify-center text-green-600 dark:text-green-400">
                  <ActivityIcon size={24} />
               </div>
            </Card>

            <Card className="p-6 flex items-center justify-between">
               <div>
                  <p className="text-[10px] font-bold uppercase tracking-widest text-gray-500 dark:text-gray-400">{t('top_contributor')}</p>
                  <h3 className="text-xl font-bold text-brand-dark dark:text-white mt-1">{userStats.mostActiveUser.name}</h3>
                  <span className="text-xs text-gray-400 font-medium">{userStats.mostActiveUser.count} {t('actions').toLowerCase()}</span>
               </div>
               <div className="w-12 h-12 bg-brand-light dark:bg-[#262626] rounded-full flex items-center justify-center text-brand-dark dark:text-white font-bold border border-gray-200 dark:border-[#333]">
                  DK
               </div>
            </Card>
         </div>

         <div className="grid grid-cols-1 xl:grid-cols-3 gap-8">
            <div className="xl:col-span-2 space-y-6">
               <Card className="overflow-hidden border-t-4 border-t-brand-medium p-0">
                  <div className="px-6 py-4 border-b border-gray-200 dark:border-[#333] flex items-center justify-between bg-white dark:bg-[#161616]">
                     <h3 className="text-sm font-bold text-brand-dark dark:text-white uppercase tracking-widest">{t('recent_activity_log')}</h3>
                     <button className="text-[10px] font-bold uppercase text-brand-medium hover:text-brand-dark transition-colors">{t('view_all')}</button>
                  </div>

                  <Table>
                     <Thead>
                        <Tr isHeader>
                           <Th>{t('user')}</Th>
                           <Th>{t('action')}</Th>
                           <Th>{t('target')}</Th>
                           <Th>{t('status')}</Th>
                           <Th className="text-right">{t('time')}</Th>
                        </Tr>
                     </Thead>
                     <Tbody>
                        {activityData.map((act) => (
                           <Tr key={act.id} className="hover:bg-gray-50 dark:hover:bg-[#1A1A1A]">
                              <Td>
                                 <div className="flex items-center gap-3">
                                    <div className="w-8 h-8 rounded-full bg-brand-light dark:bg-[#262626] border border-gray-200 dark:border-[#333] flex items-center justify-center text-[10px] font-bold text-brand-dark dark:text-white">
                                       {act.userAvatar}
                                    </div>
                                    <span className="text-sm font-bold text-[#161616] dark:text-white">{act.userName}</span>
                                 </div>
                              </Td>
                              <Td>
                                 <div className="flex items-center gap-2">
                                    <span className="text-gray-400">{getActivityIcon(act.type)}</span>
                                    <span className="text-sm font-medium text-gray-700 dark:text-gray-300">{act.action}</span>
                                 </div>
                              </Td>
                              <Td className="text-gray-500 dark:text-gray-400 font-mono text-xs">{act.target}</Td>
                              <Td>
                                 <span className={`px-2 py-1 rounded text-[9px] font-bold uppercase tracking-wider flex items-center gap-1 w-fit ${getStatusColor(act.status)}`}>
                                    {act.status === 'SUCCESS' ? <Check size={10} strokeWidth={4} /> : <AlertCircle size={10} strokeWidth={4} />}
                                    {act.status}
                                 </span>
                              </Td>
                              <Td className="text-right text-xs text-gray-400 font-medium">
                                 {act.timestamp}
                              </Td>
                           </Tr>
                        ))}
                     </Tbody>
                  </Table>
               </Card>
            </div>

            <div className="space-y-6">
               <Card className="p-6">
                  <div className="flex items-center gap-2 mb-6">
                     <TrendingUp size={18} className="text-brand-medium" />
                     <h3 className="text-sm font-bold text-brand-dark dark:text-white uppercase tracking-widest">{t('action_distribution')}</h3>
                  </div>

                  <div className="space-y-6">
                     <div>
                        <div className="flex justify-between items-end mb-2">
                           <span className="text-xs font-bold text-gray-500 dark:text-gray-400 uppercase tracking-wider">{t('invoices_sent')}</span>
                           <span className="text-sm font-bold text-brand-dark dark:text-white">65%</span>
                        </div>
                        <div className="h-2 w-full bg-gray-100 dark:bg-[#333] rounded-full overflow-hidden">
                           <div className="h-full bg-brand-medium w-[65%] rounded-full" />
                        </div>
                     </div>
                     <div>
                        <div className="flex justify-between items-end mb-2">
                           <span className="text-xs font-bold text-gray-500 dark:text-gray-400 uppercase tracking-wider">{t('system_config')}</span>
                           <span className="text-sm font-bold text-brand-dark dark:text-white">15%</span>
                        </div>
                        <div className="h-2 w-full bg-gray-100 dark:bg-[#333] rounded-full overflow-hidden">
                           <div className="h-full bg-blue-500 w-[15%] rounded-full" />
                        </div>
                     </div>
                     <div>
                        <div className="flex justify-between items-end mb-2">
                           <span className="text-xs font-bold text-gray-500 dark:text-gray-400 uppercase tracking-wider">{t('logins')}</span>
                           <span className="text-sm font-bold text-brand-dark dark:text-white">20%</span>
                        </div>
                        <div className="h-2 w-full bg-gray-100 dark:bg-[#333] rounded-full overflow-hidden">
                           <div className="h-full bg-purple-500 w-[20%] rounded-full" />
                        </div>
                     </div>
                  </div>
               </Card>
            </div>
         </div>
      </div>
   );

   return (
      <div className="p-6 space-y-8 max-w-[1400px] mx-auto animate-in fade-in duration-500">
         <PageHeader
            title={t('organization_profile')}
            breadcrumbs={[{ label: t('settings') }, { label: t('organization_profile') }]}
            onBack={goBack}
         />

         {/* Tabs */}
         <div className="flex items-center gap-1 bg-[#F5F7FA] dark:bg-[#262626] p-1 rounded-md w-fit mb-6">
            {(['OVERVIEW', 'USERS', 'CHANNELS', 'ACTIVITY'] as const).map(tab => (
               <button
                  key={tab}
                  onClick={() => { setActiveTab(tab); setUserView('LIST'); }}
                  className={`h-8 px-6 text-[10px] font-bold uppercase tracking-widest rounded-sm transition-all ${activeTab === tab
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
            {activeTab === 'USERS' && renderUsers()}
            {activeTab === 'CHANNELS' && renderChannels()}
            {activeTab === 'ACTIVITY' && renderActivity()}
         </div>
      </div>
   );
};

export default GeneralSettings;
