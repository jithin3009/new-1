
import React, { useState, useEffect } from 'react';
import { useLocation, useNavigate } from 'react-router-dom';
import {
  LayoutDashboard, FileText, Building, Settings, CreditCard,
  Users, Activity, ChevronDown, ChevronUp, ArrowLeft, User
} from './Icons';
import { BrandLogo } from './BrandLogo';
import { useTranslation } from '../contexts/LanguageContext';
import { TRANSITIONS } from '../constants/theme';
import { useAdminNavigate } from '../hooks/useAdminNavigate';
import footerImage from '../assets/powered_by.png';
import collapseFooterImage from '../assets/collapse.png';

interface SidebarProps {
  collapsed: boolean;
  setCollapsed: (v: boolean) => void;
}

const Sidebar: React.FC<SidebarProps> = ({ collapsed, setCollapsed }) => {
  const location = useLocation();
  const navigate = useAdminNavigate();
  const { t } = useTranslation();
  const isSettingsMode = location.pathname.includes('/settings');

  const isActive = (path: string) => location.pathname.includes(path);

  return (
    <>
      <div className={`flex flex-col h-screen bg-white dark:bg-[#0A0A0A] border-r border-gray-200 dark:border-[#262626] text-[#161616] dark:text-gray-200 ${TRANSITIONS} ${collapsed ? 'w-[3.5rem]' : 'w-[17rem]'} flex-shrink-0 z-20 overflow-hidden`}>

        {/* Brand Header */}
        <div className={`h-12 flex items-center bg-white dark:bg-[#0A0A0A] border-b border-gray-200 dark:border-[#262626] ${collapsed ? 'justify-center' : 'px-5'}`}>
          {!collapsed ? (
            <div className="flex items-center gap-3">
              <BrandLogo type="main" size={20} />
              <span className="text-xs font-bold tracking-widest text-[#161616] dark:text-white uppercase">OctoSuite</span>
            </div>
          ) : (
            <BrandLogo type="main" size={24} />
          )}
        </div>

        <nav className="flex-1 overflow-y-auto custom-scrollbar overflow-x-hidden py-4">

          {isSettingsMode && (
            <button
              onClick={() => navigate('/dashboard')}
              className={`w-full flex items-center h-10 text-gray-600 dark:text-gray-400 hover:bg-gray-100 dark:hover:bg-[#1A1A1A] hover:text-[#161616] dark:hover:text-white transition-colors mb-4 ${collapsed ? 'justify-center' : 'px-5'}`}
            >
              <ArrowLeft size={16} className={collapsed ? '' : 'mr-3'} />
              {!collapsed && <span className="text-[10px] font-bold uppercase tracking-widest">{t('back')}</span>}
            </button>
          )}

          <div className="space-y-0.5">
            {!isSettingsMode ? (
              <>
                <button
                  onClick={() => navigate('/dashboard')}
                  className={`w-full flex items-center h-10 ${TRANSITIONS} ${collapsed ? 'justify-center px-0' : 'justify-between pl-5 pr-4'} ${isActive('/dashboard')
                      ? 'bg-gray-100 dark:bg-[#161616] font-bold text-[#161616] dark:text-white border-l-[3px] border-[#474D22]'
                      : 'border-l-[3px] border-transparent text-gray-600 dark:text-gray-400 hover:bg-gray-50 dark:hover:bg-[#1A1A1A] hover:text-[#161616] dark:hover:text-white'
                    }`}
                >
                  <div className="flex items-center">
                    <LayoutDashboard size={20} strokeWidth={2} className={`${collapsed ? '' : 'mr-3'} ${isActive('/dashboard') ? 'text-[#474D22] dark:text-white' : ''}`} />
                    {!collapsed && <span className="text-sm font-medium">{t('dashboard')}</span>}
                  </div>
                </button>

                <button
                  onClick={() => navigate('/debtors/invoice')}
                  className={`w-full flex items-center h-10 ${TRANSITIONS} ${collapsed ? 'justify-center px-0' : 'justify-between pl-5 pr-4'} ${isActive('/debtors/invoice')
                      ? 'bg-gray-100 dark:bg-[#161616] font-bold text-[#161616] dark:text-white border-l-[3px] border-[#474D22]'
                      : 'border-l-[3px] border-transparent text-gray-600 dark:text-gray-400 hover:bg-gray-50 dark:hover:bg-[#1A1A1A] hover:text-[#161616] dark:hover:text-white'
                    }`}
                >
                  <div className="flex items-center">
                    <FileText size={20} strokeWidth={2} className={`${collapsed ? '' : 'mr-3'} ${isActive('/debtors/invoice') ? 'text-[#474D22] dark:text-white' : ''}`} />
                    {!collapsed && <span className="text-sm font-medium">{t('invoice')}</span>}
                  </div>
                </button>

                <button
                  onClick={() => navigate('/companies')}
                  className={`w-full flex items-center h-10 ${TRANSITIONS} ${collapsed ? 'justify-center px-0' : 'justify-between pl-5 pr-4'} ${location.pathname.includes('/companies')
                      ? 'bg-gray-100 dark:bg-[#161616] font-bold text-[#161616] dark:text-white border-l-[3px] border-[#474D22]'
                      : 'border-l-[3px] border-transparent text-gray-600 dark:text-gray-400 hover:bg-gray-50 dark:hover:bg-[#1A1A1A] hover:text-[#161616] dark:hover:text-white'
                    }`}
                >
                  <div className="flex items-center">
                    <Building size={20} strokeWidth={2} className={`${collapsed ? '' : 'mr-3'} ${location.pathname.includes('/companies') ? 'text-[#474D22] dark:text-white' : ''}`} />
                    {!collapsed && <span className="text-sm font-medium">{t('companies')}</span>}
                  </div>
                </button>
              </>
            ) : (
              <div>
                <button
                  onClick={() => navigate('/settings/profile')}
                  className={`w-full flex items-center h-10 ${TRANSITIONS} ${collapsed ? 'justify-center px-0' : 'justify-between pl-5 pr-4'} ${isActive('/settings/profile')
                      ? 'bg-gray-100 dark:bg-[#161616] font-bold text-[#161616] dark:text-white border-l-[3px] border-[#474D22]'
                      : 'border-l-[3px] border-transparent text-gray-600 dark:text-gray-400 hover:bg-gray-50 dark:hover:bg-[#1A1A1A] hover:text-[#161616] dark:hover:text-white'
                    }`}
                >
                  <div className="flex items-center">
                    <User size={16} className={`mr-3 ${isActive('/settings/profile') ? 'text-[#474D22] dark:text-white' : ''}`} />
                    {!collapsed && <span className="text-sm font-medium">{t('my_profile')}</span>}
                  </div>
                </button>

                <button
                  onClick={() => navigate('/settings/organization')}
                  className={`w-full flex items-center h-10 ${TRANSITIONS} ${collapsed ? 'justify-center px-0' : 'justify-between pl-5 pr-4'} ${isActive('/settings/organization')
                      ? 'bg-gray-100 dark:bg-[#161616] font-bold text-[#161616] dark:text-white border-l-[3px] border-[#474D22]'
                      : 'border-l-[3px] border-transparent text-gray-600 dark:text-gray-400 hover:bg-gray-50 dark:hover:bg-[#1A1A1A] hover:text-[#161616] dark:hover:text-white'
                    }`}
                >
                  <div className="flex items-center">
                    <Building size={16} className={`mr-3 ${isActive('/settings/organization') ? 'text-[#474D22] dark:text-white' : ''}`} />
                    {!collapsed && <span className="text-sm font-medium">{t('organization_profile')}</span>}
                  </div>
                </button>

                <button
                  onClick={() => navigate('/settings/plans')}
                  className={`w-full flex items-center h-10 ${TRANSITIONS} ${collapsed ? 'justify-center px-0' : 'justify-between pl-5 pr-4'} ${isActive('/settings/plans')
                      ? 'bg-gray-100 dark:bg-[#161616] font-bold text-[#161616] dark:text-white border-l-[3px] border-[#474D22]'
                      : 'border-l-[3px] border-transparent text-gray-600 dark:text-gray-400 hover:bg-gray-50 dark:hover:bg-[#1A1A1A] hover:text-[#161616] dark:hover:text-white'
                    }`}
                >
                  <div className="flex items-center">
                    <CreditCard size={16} className={`mr-3 ${isActive('/settings/plans') ? 'text-[#474D22] dark:text-white' : ''}`} />
                    {!collapsed && <span className="text-sm font-medium">{t('plan_billing')}</span>}
                  </div>
                </button>
              </div>
            )}
          </div>
        </nav>

        {/* Footer / Version */}
        <div className={`h-12 border-t border-gray-200 dark:border-[#262626] bg-white dark:bg-[#0A0A0A] flex items-center justify-center px-4`}>
          <span className="text-[10px] text-gray-500 dark:text-gray-500 font-bold uppercase tracking-widest whitespace-nowrap text-center">
            {collapsed ? (
            <img src={collapseFooterImage} alt="Powered by iomarket" className="h-6 w-auto object-contain opacity-80" />
          ) : (
            <img src={footerImage} alt="Powered by iomarket" className="h-8 w-auto object-contain opacity-80 hover:opacity-100 transition-opacity hover:grayscale-0" />
          )}
          </span>
        </div>
      </div>
    </>
  );
};

export default Sidebar;
