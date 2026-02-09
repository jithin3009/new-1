
import React, { useState, useEffect } from 'react';
import { useLocation } from 'react-router-dom';
import { PageHeader, Card, Button, Table, Thead, Tbody, Tr, Th, Td, Input, CustomSelect, Toggle } from '../../components/UI';
import { Plus, Search, User, MoreHorizontal, Shield, Mail, Filter, ArrowLeft, Check, X } from '../../components/Icons';
import { usersData, User as UserType } from '../../data/users';
import { useTranslation } from '../../contexts/LanguageContext';
import { ChannelType } from '../../types';
import { useAdminNavigate } from '../../hooks/useAdminNavigate';

const UserManagement: React.FC = () => {
   const navigate = useAdminNavigate();
   const location = useLocation();
   const { t } = useTranslation();
   const [view, setView] = useState<'LIST' | 'FORM'>('LIST');
   const [searchTerm, setSearchTerm] = useState('');
   const [isEditMode, setIsEditMode] = useState(false);

   // Form State
   const [formData, setFormData] = useState<Partial<UserType>>({
      name: '',
      email: '',
      role: 'Viewer',
      status: 'Active',
      authorizedChannels: []
   });

   // Check for edit mode passed via navigation state
   useEffect(() => {
      if (location.state && location.state.editUser) {
         setFormData(location.state.editUser);
         setIsEditMode(true);
         setView('FORM');
         // Clear state to prevent reopening form on refresh is handled by router usually, 
         // but strictly we might want to replace history. For now, this suffices.
      }
   }, [location]);

   const filteredUsers = usersData.filter(user =>
      user.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
      user.email.toLowerCase().includes(searchTerm.toLowerCase())
   );

   const handleChannelToggle = (channel: ChannelType) => {
      const current = formData.authorizedChannels || [];
      if (current.includes(channel)) {
         setFormData({ ...formData, authorizedChannels: current.filter(c => c !== channel) });
      } else {
         setFormData({ ...formData, authorizedChannels: [...current, channel] });
      }
   };

   const handleSave = () => {
      // In a real app, save to backend
      console.log(isEditMode ? 'Updating user:' : 'Creating user:', formData);

      // Reset and go back
      setView('LIST');
      setFormData({
         name: '',
         email: '',
         role: 'Viewer',
         status: 'Active',
         authorizedChannels: []
      });
      setIsEditMode(false);

      // If we were in edit mode triggered by location state, clear it from history to avoid loops
      if (location.state?.editUser) {
         navigate(location.pathname, { replace: true, state: {} });
      }
   };

   const handleCancel = () => {
      setView('LIST');
      setIsEditMode(false);
      setFormData({
         name: '',
         email: '',
         role: 'Viewer',
         status: 'Active',
         authorizedChannels: []
      });
      if (location.state?.editUser) {
         navigate(location.pathname, { replace: true, state: {} });
      }
   };

   const renderForm = () => (
      <div className="space-y-8 animate-in fade-in duration-300 pt-6">
         <PageHeader
            title={isEditMode ? t('edit_user') : t('create_new_user')}
            breadcrumbs={[{ label: t('settings') }, { label: t('associated_users') }, { label: isEditMode ? t('edit_profile') : t('new_company') }]}
            onBack={handleCancel}
         />

         <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
            <div className="lg:col-span-2 space-y-8">
               <Card className="p-8 space-y-8">
                  <div className="flex items-center gap-3 pb-4 border-b border-gray-100 dark:border-[#333]">
                     <User size={20} className="text-brand-medium" />
                     <h3 className="text-sm font-bold text-brand-dark dark:text-white uppercase tracking-widest">{t('user_details_title')}</h3>
                  </div>

                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                     <div className="space-y-2">
                        <label className="text-[10px] font-bold uppercase tracking-widest text-gray-500 dark:text-gray-400">{t('full_name')}</label>
                        <Input
                           value={formData.name}
                           onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                           placeholder={t('jane_doe')}
                        />
                     </div>
                     <div className="space-y-2">
                        <label className="text-[10px] font-bold uppercase tracking-widest text-gray-500 dark:text-gray-400">{t('email_address')}</label>
                        <Input
                           value={formData.email}
                           onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                           placeholder={t('user_email_placeholder')}
                        />
                     </div>
                     <div className="space-y-2">
                        <label className="text-[10px] font-bold uppercase tracking-widest text-gray-500 dark:text-gray-400">{t('role')}</label>
                        <CustomSelect
                           label=""
                           value={formData.role || 'Viewer'}
                           options={['Administrator', 'Accountant', 'Viewer']}
                           onSelect={(val) => setFormData({ ...formData, role: val as any })}
                        />
                     </div>
                     <div className="space-y-2 flex flex-col justify-end pb-2">
                        <Toggle
                           label={t('account_active')}
                           enabled={formData.status === 'Active'}
                           onChange={(enabled) => setFormData({ ...formData, status: enabled ? 'Active' : 'Inactive' })}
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
                           onClick={() => handleChannelToggle(channel)}
                           className={`flex flex-col items-center justify-center gap-3 p-4 rounded-[6px] border transition-all ${formData.authorizedChannels?.includes(channel)
                              ? 'bg-brand-medium/10 border-brand-medium text-brand-dark dark:text-white'
                              : 'bg-gray-50 dark:bg-[#1A1A1A] border-gray-200 dark:border-[#333] text-gray-400 hover:border-gray-300 dark:hover:border-gray-600'
                              }`}
                        >
                           <div className={`w-4 h-4 rounded border flex items-center justify-center ${formData.authorizedChannels?.includes(channel) ? 'bg-brand-medium border-brand-medium text-white' : 'border-gray-300 dark:border-gray-600'
                              }`}>
                              {formData.authorizedChannels?.includes(channel) && <Check size={10} strokeWidth={4} />}
                           </div>
                           <span className="text-xs font-bold uppercase tracking-wider">{channel}</span>
                        </button>
                     ))}
                  </div>
               </Card>
            </div>

            <div className="space-y-6">
               <Card className="p-6 bg-brand-light/30 dark:bg-white/5 border-none">
                  <h4 className="text-xs font-bold uppercase tracking-widest text-brand-dark dark:text-white mb-4">{t('summary')}</h4>
                  <div className="space-y-4 text-sm">
                     <div className="flex justify-between">
                        <span className="text-gray-500">{t('name_label')}</span>
                        <span className="font-medium text-brand-dark dark:text-white">{formData.name || '-'}</span>
                     </div>
                     <div className="flex justify-between">
                        <span className="text-gray-500">{t('role_label')}</span>
                        <span className="font-medium text-brand-dark dark:text-white">{t(formData.role?.toLowerCase() as any)}</span>
                     </div>
                     <div className="flex justify-between">
                        <span className="text-gray-500">{t('status_label')}</span>
                        <span className={`font-bold ${formData.status === 'Active' ? 'text-green-600' : 'text-gray-400'}`}>{t(formData.status === 'Active' ? 'active_tab' : 'inactive_tab')}</span>
                     </div>
                     <div className="pt-4 border-t border-gray-200 dark:border-gray-700">
                        <span className="text-gray-500 block mb-2">{t('access_label')}</span>
                        <div className="flex flex-wrap gap-1">
                           {formData.authorizedChannels?.length ? formData.authorizedChannels.map(c => (
                              <span key={c} className="text-[10px] bg-white dark:bg-black px-2 py-1 rounded border border-gray-200 dark:border-gray-700">{c}</span>
                           )) : <span className="text-gray-400 italic">{t('none_selected')}</span>}
                        </div>
                     </div>
                  </div>
               </Card>

               <div className="flex flex-col gap-3">
                  <Button onClick={handleSave} className="w-full shadow-lg">
                     {isEditMode ? t('update_user_btn') : t('create_user_btn')}
                  </Button>
                  <Button variant="ghost" onClick={handleCancel} className="w-full">{t('cancel')}</Button>
               </div>
            </div>
         </div>
      </div>
   );

   if (view === 'FORM') {
      return <div className="p-6 max-w-[1400px] mx-auto">{renderForm()}</div>;
   }

   return (
      <div className="p-6 space-y-8 max-w-[1400px] mx-auto animate-in fade-in duration-500">
         <PageHeader
            title={t('user_management')}
            breadcrumbs={[{ label: t('settings') }, { label: t('associated_users') }]}
            onBack={() => navigate('/dashboard')}
         />

         <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
            <div className="relative group w-full sm:w-80">
               <Search size={16} className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400 group-focus-within:text-brand-medium transition-colors" />
               <Input
                  placeholder={t('search_users')}
                  className="pl-10"
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
               />
            </div>
            <Button onClick={() => { setIsEditMode(false); setView('FORM'); }} className="flex items-center gap-2 shadow-lg">
               <Plus size={16} /> {t('add_user')}
            </Button>
         </div>

         <Card className="overflow-hidden border-t-4 border-t-brand-medium p-0">
            <Table>
               <Thead>
                  <Tr isHeader>
                     <Th>{t('personal_information')}</Th>
                     <Th>{t('role')}</Th>
                     <Th>{t('status')}</Th>
                     <Th>{t('active_channels')}</Th>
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
                              <span className="text-sm font-medium text-gray-700 dark:text-gray-300">{t(user.role.toLowerCase() as any)}</span>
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

export default UserManagement;
