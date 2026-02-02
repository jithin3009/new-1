
import React, { useState } from 'react';
import { useLocation } from 'react-router-dom';
import { PageHeader, Card, Button, Input } from '../../components/UI';
import { Info, User, Eye, EyeOff, Key, Monitor, Plus, ArrowLeft, X } from '../../components/Icons';
import { useTranslation } from '../../contexts/LanguageContext';
import { useAdminNavigate } from '../../hooks/useAdminNavigate';

const SftpConfiguration: React.FC = () => {
   const { t } = useTranslation();
   const navigate = useAdminNavigate();
   const location = useLocation();

   const queryParams = new URLSearchParams(location.search);
   const isOnboarding = queryParams.get('onboarding') === 'true';
   const obStep = queryParams.get('step');
   const obType = queryParams.get('type');
   const obCategory = queryParams.get('category');

   // State
   const [isActive, setIsActive] = useState(true);
   const [senderEmails, setSenderEmails] = useState([{ id: 1, value: '' }]);

   const [sftpUser, setSftpUser] = useState('sftp_41420-0000411462-84');
   const [sftpPass, setSftpPass] = useState('');
   const [sftpKey, setSftpKey] = useState('');
   const [showSftpPass, setShowSftpPass] = useState(false);
   const [showError, setShowError] = useState(false);

   const goBack = () => {
      if (isOnboarding) {
         navigate(`/onboarding?step=${obStep}`);
      } else {
         navigate('/dashboard');
      }
   };

   const addEmailRow = () => {
      setSenderEmails([...senderEmails, { id: Date.now(), value: '' }]);
   };

   const removeEmailRow = (id: number) => {
      if (senderEmails.length > 1) {
         setSenderEmails(senderEmails.filter(row => row.id !== id));
      }
   };

   const updateEmailRow = (id: number, val: string) => {
      setSenderEmails(senderEmails.map(row => row.id === id ? { ...row, value: val } : row));
   };

   const handleSubmit = () => {
      // Validate at least one email is present
      if (senderEmails.some(e => !e.value.trim())) {
         setShowError(true);
         return;
      }

      if (isOnboarding) {
         navigate(`/onboarding?step=${obStep}&finished=${obType}&category=${obCategory}`);
      } else {
         navigate('/dashboard');
      }
   }

   return (
      <div className={`p-6 max-w-[1200px] mx-auto min-h-screen space-y-6 animate-in fade-in duration-500 ${isOnboarding ? 'pt-16' : ''}`}>
         <PageHeader
            title={t('channel_configuration')}
            breadcrumbs={[{ label: t('settings') }, { label: 'Inbound' }, { label: 'SFTP' }]}
            onBack={goBack}
         />

         <Card className="p-0 overflow-hidden border-gray-200 dark:border-[#393939]">
            <div className="p-8 space-y-10 bg-white dark:bg-[#161616]">
               {/* Top Section */}
               <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                  <div className="space-y-1.5">
                     <label className="text-[10px] font-black uppercase tracking-widest text-gray-400 dark:text-brand-bright/40 ml-1">Communication *</label>
                     <div className="relative">
                        <div className="w-full bg-gray-50 dark:bg-black/20 border border-gray-200 dark:border-white/10 rounded-[2px] h-10 px-3 text-sm font-medium flex items-center text-brand-dark dark:text-white cursor-not-allowed opacity-80">
                           SFTP
                        </div>
                        <div className="absolute right-3 top-1/2 -translate-y-1/2 pointer-events-none text-gray-400">
                           <Monitor size={16} />
                        </div>
                     </div>
                  </div>

                  <div className="space-y-1.5">
                     <label className="text-[10px] font-black uppercase tracking-widest text-gray-400 dark:text-brand-bright/40 ml-1">Status *</label>
                     <div className="h-10 flex items-center px-4 bg-white dark:bg-black/20 border border-gray-200 dark:border-white/10 justify-between rounded-[2px]">
                        <span className="text-sm font-medium text-brand-dark dark:text-white">{isActive ? t('active') : t('inactive')}</span>
                        <button
                           onClick={() => setIsActive(!isActive)}
                           className={`w-8 h-4 rounded-full relative transition-colors ${isActive ? 'bg-brand-medium' : 'bg-gray-300 dark:bg-gray-600'}`}
                        >
                           <div className={`absolute top-0.5 w-3 h-3 rounded-full bg-white transition-transform ${isActive ? 'left-[18px]' : 'left-0.5'}`} />
                        </button>
                     </div>
                  </div>

                  <div className="flex flex-col justify-end items-end space-y-2">
                     <span className="text-[10px] text-gray-400 font-medium">Do you need a different way to communicate?</span>
                     <Button variant="outline" size="sm" className="rounded-full px-6">Contact Us</Button>
                  </div>
               </div>

               {/* Credentials Section */}
               <div className="pt-8 border-t border-gray-100 dark:border-white/5 space-y-8">
                  <h3 className="text-[11px] font-black uppercase tracking-[0.2em] text-brand-dark dark:text-brand-bright">SFTP User Credentials</h3>

                  <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                     <div className="space-y-1.5">
                        <label className="text-[10px] font-black uppercase tracking-widest text-gray-400 dark:text-brand-bright/40 ml-1">User Name</label>
                        <div className="relative">
                           <Input
                              type="text"
                              value={sftpUser}
                              onChange={(e) => setSftpUser(e.target.value)}
                              className="pr-10"
                           />
                           <div className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-400">
                              <User size={16} />
                           </div>
                        </div>
                     </div>

                     <div className="space-y-1.5">
                        <label className="text-[10px] font-black uppercase tracking-widest text-gray-400 dark:text-brand-bright/40 ml-1">Password *</label>
                        <div className="relative">
                           <Input
                              type="text"
                              value={sftpPass}
                              placeholder="Password"
                              onChange={(e) => setSftpPass(e.target.value)}
                              className="pr-10"
                           />
                           <button
                              onClick={() => setShowSftpPass(!showSftpPass)}
                              className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-400 hover:text-brand-medium transition-colors"
                           >
                              {showSftpPass ? <EyeOff size={16} /> : <Eye size={16} />}
                           </button>
                        </div>
                     </div>

                     <div className="space-y-1.5">
                        <label className="text-[10px] font-black uppercase tracking-widest text-gray-400 dark:text-brand-bright/40 ml-1">Public Key *</label>
                        <div className="relative">
                           <Input
                              type="text"
                              value={sftpKey}
                              placeholder="Public Key"
                              onChange={(e) => setSftpKey(e.target.value)}
                              className="pr-10"
                           />
                           <div className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-400">
                              <Key size={16} />
                           </div>
                        </div>
                     </div>
                  </div>
               </div>

               {/* Sender Email & Info */}
               <div className="pt-8 border-t border-gray-100 dark:border-white/5 grid grid-cols-1 lg:grid-cols-2 gap-12 items-start">
                  <div className="space-y-4">
                     {senderEmails.map((emailRow, index) => (
                        <div key={emailRow.id} className="space-y-1.5 animate-in slide-in-from-top-2 duration-300">
                           <label className="text-[10px] font-black uppercase tracking-widest text-gray-400 dark:text-brand-bright/40 ml-1">Sender-Email *</label>
                           <div className="flex gap-2">
                              <div className={`flex-1 relative ${showError && !emailRow.value ? 'ring-1 ring-red-500 rounded-[2px]' : ''}`}>
                                 <Input
                                    type="email"
                                    value={emailRow.value}
                                    onChange={(e) => updateEmailRow(emailRow.id, e.target.value)}
                                    placeholder="Sender-Email"
                                 />
                              </div>

                              <div className="flex items-center gap-2">
                                 <button
                                    onClick={addEmailRow}
                                    className="w-11 h-11 bg-[#474D22] hover:bg-[#5a612e] text-white flex items-center justify-center transition-all rounded-[6px] shadow-sm active:scale-95"
                                    title="Add Row"
                                 >
                                    <Plus size={18} />
                                 </button>
                                 {senderEmails.length > 1 && (
                                    <button
                                       onClick={() => removeEmailRow(emailRow.id)}
                                       className="w-11 h-11 bg-white dark:bg-[#262626] hover:bg-red-50 dark:hover:bg-red-950/30 text-gray-400 hover:text-red-600 flex items-center justify-center transition-all rounded-[6px] border border-gray-200 dark:border-[#393939] hover:border-red-200 dark:hover:border-red-900 shadow-sm active:scale-95"
                                       title="Remove Row"
                                    >
                                       <X size={18} />
                                    </button>
                                 )}
                              </div>
                           </div>
                           {showError && !emailRow.value && index === 0 && <p className="text-red-500 text-[10px] font-bold mt-1">These details are required</p>}
                        </div>
                     ))}
                  </div>

                  <div className="bg-gray-50 dark:bg-black/20 border border-gray-200 dark:border-white/10 rounded-[2px] p-6 flex flex-col justify-center">
                     <div className="flex gap-3 mb-2">
                        <Info size={16} className="text-brand-medium shrink-0 mt-0.5" />
                        <p className="text-xs text-gray-500 dark:text-gray-400 leading-relaxed">
                           To send the documents as a sender, the following data must be stored in the system:
                        </p>
                     </div>
                     <ul className="list-disc pl-10 space-y-1">
                        <li className="text-xs text-gray-600 dark:text-gray-300">
                           Structured data (e.g. SAPiDoc, ZUGFeRD etc.) to: <br />
                           <span className="text-brand-medium font-bold">edigateway@io-market.com</span>
                        </li>
                     </ul>
                  </div>
               </div>
            </div>

            <div className="px-8 py-6 border-t border-gray-200 dark:border-[#393939] flex justify-end gap-4 bg-[#f4f4f4] dark:bg-[#262626]">
               <Button
                  variant="ghost"
                  onClick={goBack}
                  className="px-10 border border-gray-300 dark:border-gray-600 bg-white dark:bg-[#161616] hover:bg-gray-50 dark:hover:bg-[#1A1A1A]"
               >
                  {t('cancel')}
               </Button>
               <Button onClick={handleSubmit} className="px-10">
                  {t('save_changes')}
               </Button>
            </div>
         </Card>
      </div>
   );
};

export default SftpConfiguration;
