
import React, { useState } from 'react';
import { useNavigate, useLocation } from 'react-router-dom';
import { Card, Button, PageHeader, Input, Select } from '../../components/UI';
import { Info, ArrowLeft, Check, Camera, Plus, ImageIcon } from '../../components/Icons';
import { useTranslation } from '../../contexts/LanguageContext';
import { useAdminNavigate } from '../../hooks/useAdminNavigate';

type TabType = 'DETAILS' | 'BRANDING';
type LangType = 'GERMAN' | 'FRENCH' | 'ITALIAN' | 'ENGLISH';

const EBillConfiguration: React.FC = () => {
  const navigate = useAdminNavigate();
  const location = useLocation();
  const { t } = useTranslation();
  
  const queryParams = new URLSearchParams(location.search);
  const isOnboarding = queryParams.get('onboarding') === 'true';
  const obStep = queryParams.get('step');
  const obType = queryParams.get('type');
  const obCategory = queryParams.get('category');

  const [activeTab, setActiveTab] = useState<TabType>('DETAILS');
  const [activeLang, setActiveLang] = useState<LangType>('ENGLISH');

  // Form State
  const [formData, setFormData] = useState({
    legalName: 'BX-IOM-01 AG',
    enterpriseId: 'CHE-123.456.789',
    language: 'English',
    sector: 'Miscellaneous',
    iban: '',
    iid: '00000',
    currency: 'CHF',
    displayNameEn: 'BX-IOM-01 AG'
  });

  const goBack = () => {
    if (isOnboarding) {
        navigate(`/onboarding?step=${obStep}`);
    } else {
        navigate('/dashboard');
    }
  };

  const handleFinish = () => {
    if (isOnboarding) {
        navigate(`/onboarding?step=${obStep}&finished=${obType}&category=${obCategory}`);
    } else {
        navigate('/dashboard');
    }
  };

  const renderBillerDetails = () => (
    <div className="space-y-10 animate-in fade-in duration-300">
      {/* Requirements Box */}
      <div className="flex items-start gap-4 p-6 bg-white dark:bg-[#1A1A1A] border-l-4 border-brand-medium">
         <div className="w-6 h-6 rounded-full border border-gray-300 flex items-center justify-center shrink-0 mt-0.5">
            <Info size={14} className="text-gray-400" />
         </div>
         <div className="space-y-1">
            <h4 className="text-[10px] font-black uppercase tracking-widest text-brand-dark dark:text-white">Requirements</h4>
            <p className="text-[11px] text-gray-500 leading-relaxed font-medium">
               Images must be in JPEG/PNG format, max 1024x1024px and under 100 KB.
            </p>
         </div>
      </div>

      <div className="space-y-8">
        <h3 className="text-[11px] font-black uppercase tracking-[0.2em] text-brand-dark dark:text-brand-bright">Biller Details</h3>
        <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
           <div className="space-y-2">
              <label className="text-[10px] font-bold uppercase tracking-widest text-gray-400">Legal Name *</label>
              <Input value={formData.legalName} onChange={(e) => setFormData({...formData, legalName: e.target.value})} />
           </div>
           <div className="space-y-2">
              <label className="text-[10px] font-bold uppercase tracking-widest text-gray-400">Enterprise ID</label>
              <Input value={formData.enterpriseId} onChange={(e) => setFormData({...formData, enterpriseId: e.target.value})} />
           </div>
           <div className="space-y-2">
              <label className="text-[10px] font-bold uppercase tracking-widest text-gray-400">Default Language *</label>
              <Select value={formData.language} onChange={(e) => setFormData({...formData, language: e.target.value})}>
                 <option>English</option>
                 <option>German</option>
                 <option>French</option>
                 <option>Italian</option>
              </Select>
           </div>
           <div className="space-y-2">
              <label className="text-[10px] font-bold uppercase tracking-widest text-gray-400">Sector *</label>
              <Select value={formData.sector} onChange={(e) => setFormData({...formData, sector: e.target.value})}>
                 <option>Miscellaneous</option>
                 <option>Manufacturing</option>
                 <option>Logistics</option>
                 <option>Financial</option>
              </Select>
           </div>
        </div>
      </div>

      <div className="space-y-8 pb-4">
        <h3 className="text-[11px] font-black uppercase tracking-[0.2em] text-brand-dark dark:text-brand-bright">Financial Interface</h3>
        <div className="grid grid-cols-1 md:grid-cols-4 gap-6 items-end">
           <div className="space-y-2">
              <label className="text-[10px] font-bold uppercase tracking-widest text-gray-400">IBAN *</label>
              <Input placeholder="CH..." value={formData.iban} onChange={(e) => setFormData({...formData, iban: e.target.value})} />
           </div>
           <div className="space-y-2">
              <label className="text-[10px] font-bold uppercase tracking-widest text-gray-400">IID / Clearing</label>
              <Input value={formData.iid} onChange={(e) => setFormData({...formData, iid: e.target.value})} />
           </div>
           <div className="space-y-2">
              <label className="text-[10px] font-bold uppercase tracking-widest text-gray-400">Currency</label>
              <Input value={formData.currency} readOnly className="bg-gray-50/50 cursor-not-allowed opacity-60" />
           </div>
           <div className="pb-0.5">
              <button className="w-10 h-10 bg-brand-dark text-white rounded flex items-center justify-center hover:bg-brand-medium transition-colors">
                 <Plus size={20} />
              </button>
           </div>
        </div>
      </div>
    </div>
  );

  const renderBranding = () => (
    <div className="space-y-12 animate-in slide-in-from-right-2 duration-300">
      {/* Sub tabs for languages */}
      <div className="flex border-b border-gray-100 dark:border-white/5">
         {(['GERMAN', 'FRENCH', 'ITALIAN', 'ENGLISH'] as LangType[]).map(lang => (
           <button
             key={lang}
             onClick={() => setActiveLang(lang)}
             className={`px-8 py-3 text-[10px] font-black uppercase tracking-widest transition-all ${
               activeLang === lang 
               ? 'bg-brand-dark text-white' 
               : 'text-gray-400 hover:text-brand-dark dark:hover:text-white'
             }`}
           >
             {lang}
           </button>
         ))}
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-12">
         {/* Logo Box */}
         <div className="md:col-span-1">
            <div className="aspect-square border-2 border-dashed border-gray-200 dark:border-gray-800 flex flex-col items-center justify-center gap-4 text-center p-8 hover:border-brand-medium transition-colors cursor-pointer group">
               <div className="w-12 h-12 flex items-center justify-center text-gray-400 group-hover:text-brand-medium transition-colors">
                  <Camera size={32} strokeWidth={1.5} />
               </div>
               <div>
                  <p className="text-[10px] font-black uppercase tracking-widest text-gray-400">Company Logo</p>
                  <p className="text-[9px] text-gray-400 font-bold uppercase mt-1">PNG/JPG</p>
               </div>
            </div>
         </div>

         {/* Form Fields */}
         <div className="md:col-span-2 space-y-8">
            <div className="space-y-2">
               <label className="text-[10px] font-bold uppercase tracking-widest text-gray-400">Display Name ({activeLang}) *</label>
               <Input 
                 value={activeLang === 'ENGLISH' ? formData.displayNameEn : ''} 
                 placeholder={activeLang === 'ENGLISH' ? '' : `Enter ${activeLang.toLowerCase()} name`}
                 onChange={(e) => activeLang === 'ENGLISH' && setFormData({...formData, displayNameEn: e.target.value})}
               />
               <p className="text-[10px] text-gray-400 font-medium italic mt-2">
                 This name will be visible to end-customers in their eBill portal.
               </p>
            </div>
         </div>
      </div>
    </div>
  );

  return (
    <div className={`p-10 max-w-[1200px] mx-auto min-h-screen space-y-10 animate-in fade-in duration-500 ${isOnboarding ? 'pt-24' : ''}`}>
      <PageHeader 
        title="eBill configuration"
        breadcrumbs={[{ label: 'SETTINGS' }, { label: 'CHANNELS' }, { label: 'EBILL' }]}
        onBack={goBack}
      />

      <Card className="p-0 overflow-hidden shadow-sm border-gray-200 dark:border-white/10">
        {/* Top Tab Bar */}
        <div className="flex border-b border-gray-100 dark:border-white/5 bg-[#f4f4f4] dark:bg-[#1A1A1A]">
           <button 
             onClick={() => setActiveTab('DETAILS')}
             className={`flex-1 py-4 text-[10px] font-black uppercase tracking-[0.25em] transition-all border-t-2 ${
               activeTab === 'DETAILS' 
               ? 'bg-white dark:bg-[#111111] text-brand-dark dark:text-white border-brand-medium' 
               : 'text-gray-400 border-transparent hover:text-brand-dark dark:hover:text-white hover:bg-white/50 dark:hover:bg-white/5'
             }`}
           >
             Biller Details
           </button>
           <button 
             onClick={() => setActiveTab('BRANDING')}
             className={`flex-1 py-4 text-[10px] font-black uppercase tracking-[0.25em] transition-all border-t-2 ${
               activeTab === 'BRANDING' 
               ? 'bg-white dark:bg-[#111111] text-brand-dark dark:text-white border-brand-medium' 
               : 'text-gray-400 border-transparent hover:text-brand-dark dark:hover:text-white hover:bg-white/50 dark:hover:bg-white/5'
             }`}
           >
             Branding
           </button>
        </div>

        {/* Content Area */}
        <div className="p-10 min-h-[500px] bg-white dark:bg-[#111111]">
           {activeTab === 'DETAILS' ? renderBillerDetails() : renderBranding()}
        </div>

        {/* Footer Actions */}
        <div className="px-10 py-6 border-t border-gray-100 dark:border-white/5 flex justify-end gap-3 bg-gray-50/50 dark:bg-[#1A1A1A]">
           {activeTab === 'DETAILS' ? (
             <>
                <Button variant="ghost" onClick={goBack} className="px-10 bg-white dark:bg-[#262626] border border-gray-200 dark:border-gray-800">
                  Cancel
                </Button>
                <Button onClick={() => setActiveTab('BRANDING')} className="px-14 shadow-lg !bg-brand-dark hover:!bg-brand-medium">
                  Save Next
                </Button>
             </>
           ) : (
             <>
                <Button variant="ghost" onClick={() => setActiveTab('DETAILS')} className="px-10 bg-white dark:bg-[#262626] border border-gray-200 dark:border-gray-800">
                  Back
                </Button>
                <Button onClick={handleFinish} className="px-14 shadow-lg !bg-brand-dark hover:!bg-brand-medium">
                  Update
                </Button>
             </>
           )}
        </div>
      </Card>
    </div>
  );
};

export default EBillConfiguration;
