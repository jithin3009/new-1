
import React, { useState } from 'react';
import { PageHeader, Card, Button } from '../../components/UI';
import { ChannelType } from '../../types';
import { BrandLogo } from '../../components/BrandLogo';
import { ListOrdered, ChevronUp, ChevronDown } from '../../components/Icons';
import { useTranslation } from '../../contexts/LanguageContext';
import { useAdminNavigate } from '../../hooks/useAdminNavigate';

const ChannelPriority: React.FC = () => {
   const navigate = useAdminNavigate();
   const { t } = useTranslation();

   // Mock initial state
   const [channels, setChannels] = useState([
      { id: 'ebill', type: ChannelType.EBILL, name: 'eBill Network' },
      { id: 'edi', type: ChannelType.EDI, name: 'EDI Interface' },
      { id: 'email', type: ChannelType.EMAIL, name: 'eMail Gateway' },
      { id: 'print', type: ChannelType.PRINT, name: 'Physical Print' },
   ]);

   const handleMove = (index: number, direction: 'up' | 'down') => {
      const newOrder = [...channels];
      if (direction === 'up' && index > 0) {
         [newOrder[index], newOrder[index - 1]] = [newOrder[index - 1], newOrder[index]];
      } else if (direction === 'down' && index < newOrder.length - 1) {
         [newOrder[index], newOrder[index + 1]] = [newOrder[index + 1], newOrder[index]];
      }
      setChannels(newOrder);
   };

   const handleSave = () => {
      // In a real app, save to backend/context here
      navigate('/dashboard');
   };

   return (
      <div className="p-6 space-y-8 max-w-[1200px] mx-auto animate-in fade-in duration-500">
         <PageHeader
            title={t('channel_priority')}
            breadcrumbs={[{ label: t('settings') }, { label: t('channel_settings') }, { label: t('channel_priority') }]}
            onBack={() => navigate('/dashboard')}
         />

         <Card className="max-w-2xl mx-auto p-0 overflow-hidden border-gray-200 dark:border-[#393939] shadow-lg">
            <div className="p-6 bg-gray-50 dark:bg-[#1A1A1A] border-b border-gray-200 dark:border-[#333] flex items-center justify-between">
               <div className="flex items-center gap-3">
                  <ListOrdered className="text-brand-medium" size={20} />
                  <h3 className="text-sm font-bold text-brand-dark dark:text-white uppercase tracking-widest">{t('processing_order')}</h3>
               </div>
               <p className="text-xs text-gray-500 dark:text-gray-400 font-medium">{t('drag_reorder_info')}</p>
            </div>

            <div className="divide-y divide-gray-100 dark:divide-[#262626] bg-white dark:bg-[#161616]">
               {channels.map((channel, index) => (
                  <div key={channel.id} className="p-6 flex items-center justify-between hover:bg-gray-50 dark:hover:bg-[#1F1F1F] transition-colors group">
                     <div className="flex items-center gap-6">
                        <span className={`w-8 h-8 rounded-full flex items-center justify-center text-xs font-bold shadow-sm transition-colors ${index === 0 ? 'bg-brand-dark text-white' : 'bg-gray-100 dark:bg-white/10 text-gray-500 dark:text-gray-400'}`}>
                           {index + 1}
                        </span>
                        <div className="flex items-center gap-4">
                           <BrandLogo type={channel.type} size={40} />
                           <div>
                              <p className="text-sm font-bold text-[#161616] dark:text-white">{channel.name}</p>
                              <p className="text-[10px] text-gray-400 font-medium uppercase tracking-wider">
                                 {index === 0 ? t('primary_channel_label') : t('fallback_priority_label').replace('{n}', index.toString())}
                              </p>
                           </div>
                        </div>
                     </div>

                     <div className="flex items-center gap-2 opacity-0 group-hover:opacity-100 transition-opacity">
                        <button
                           onClick={() => handleMove(index, 'up')}
                           disabled={index === 0}
                           className={`p-2 rounded-full hover:bg-gray-200 dark:hover:bg-[#333] transition-colors ${index === 0 ? 'text-gray-200 dark:text-gray-700 cursor-not-allowed' : 'text-gray-500 dark:text-gray-400'}`}
                        >
                           <ChevronUp size={20} />
                        </button>
                        <button
                           onClick={() => handleMove(index, 'down')}
                           disabled={index === channels.length - 1}
                           className={`p-2 rounded-full hover:bg-gray-200 dark:hover:bg-[#333] transition-colors ${index === channels.length - 1 ? 'text-gray-200 dark:text-gray-700 cursor-not-allowed' : 'text-gray-500 dark:text-gray-400'}`}
                        >
                           <ChevronDown size={20} />
                        </button>
                     </div>
                  </div>
               ))}
            </div>

            <div className="p-6 bg-gray-50 dark:bg-[#1A1A1A] border-t border-gray-200 dark:border-[#333] flex justify-end gap-4">
               <Button variant="ghost" onClick={() => navigate('/dashboard')}>{t('cancel')}</Button>
               <Button onClick={handleSave} className="px-8 shadow-lg">{t('save_order')}</Button>
            </div>
         </Card>
      </div>
   );
};

export default ChannelPriority;
