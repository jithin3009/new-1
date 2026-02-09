
import React, { useState, useEffect } from 'react';
import { useLocation } from 'react-router-dom';
import {
  LayoutGrid, ChevronDown, ChevronUp, ArrowRightLeft,
  ArrowLeft, Settings, Globe, CreditCard, Check, ArrowDownLeft, ArrowUpRight,
  ListOrdered, X, Banknote, BanknoteArrowUp, BanknoteArrowDown, LayoutDashboard, FileText,
  Users, Activity, Building
} from './Icons';
import { BrandLogo } from './BrandLogo';
import { topologyData } from '../data/topology';
import { ChannelType } from '../types';
import { useTranslation } from '../contexts/LanguageContext';
import { TRANSITIONS } from '../constants/theme';
import { Card, Button } from './UI';
import { useAdminNavigate } from '../hooks/useAdminNavigate';
import footerImage from '../assets/iomarket_gat2b.png';

interface SidebarProps {
  collapsed: boolean;
  setCollapsed: (v: boolean) => void;
}

const Sidebar: React.FC<SidebarProps> = ({ collapsed, setCollapsed }) => {
  const location = useLocation();
  const navigate = useAdminNavigate();
  const { t } = useTranslation();
  const isSettingsMode = location.pathname.includes('/settings');

  const [expandedMenus, setExpandedMenus] = useState<Record<string, boolean>>({
    'Channels': location.pathname.includes('/channels'),
    'Inbound': location.pathname.includes('/inbound'),
    'Users': location.pathname.includes('/users')
  });

  const [channelOrder] = useState([
    { name: 'eBill', type: ChannelType.EBILL },
    { name: 'EDI', type: ChannelType.EDI },
    { name: 'eMail', type: ChannelType.EMAIL },
    { name: 'Print', type: ChannelType.PRINT },
  ]);

  useEffect(() => {
    if (location.pathname.includes('/channels')) setExpandedMenus(p => ({ ...p, Channels: true }));
    if (location.pathname.includes('/inbound')) setExpandedMenus(p => ({ ...p, Inbound: true }));
    if (location.pathname.includes('/users')) setExpandedMenus(p => ({ ...p, Users: true }));
  }, [location.pathname]);

  const toggleSubmenu = (name: string) => {
    if (collapsed) {
      setCollapsed(false);
      setExpandedMenus(prev => ({ ...prev, [name]: true }));
    } else {
      setExpandedMenus(prev => ({ ...prev, [name]: !prev[name] }));
    }
  };

  const isActive = (path: string) => location.pathname.includes(path);

  const getChannelStatusIcon = (type: string) => {
    const status = topologyData.connectivity.find(c => c.type === type);
    if (!status) {
      return <Settings size={14} className="text-gray-400 group-hover:text-[#474D22] transition-colors" />;
    }
    return (
      <Check
        size={14}
        strokeWidth={3}
        className={status.isActive ? "text-[#474D22]" : "text-gray-400"}
      />
    );
  };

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
                  onClick={() => navigate('/settings/general')}
                  className={`w-full flex items-center h-10 ${TRANSITIONS} ${collapsed ? 'justify-center px-0' : 'justify-between pl-5 pr-4'} ${isActive('/settings/general')
                    ? 'bg-gray-100 dark:bg-[#161616] font-bold text-[#161616] dark:text-white border-l-[3px] border-[#474D22]'
                    : 'border-l-[3px] border-transparent text-gray-600 dark:text-gray-400 hover:bg-gray-50 dark:hover:bg-[#1A1A1A] hover:text-[#161616] dark:hover:text-white'
                    }`}
                >
                  <div className="flex items-center">
                    <Settings size={16} className={`mr-3 ${isActive('/settings/general') ? 'text-[#474D22] dark:text-white' : ''}`} />
                    {!collapsed && <span className="text-sm font-medium">{t('general_settings')}</span>}
                  </div>
                </button>

                <div>
                  <button
                    onClick={() => toggleSubmenu('Channels')}
                    className={`w-full flex items-center h-10 ${TRANSITIONS} ${collapsed ? 'justify-center px-0' : 'justify-between pl-5 pr-4'} ${location.pathname.includes('/channels')
                      ? 'bg-gray-100 dark:bg-[#161616] font-bold text-[#161616] dark:text-white border-l-[3px] border-[#474D22]'
                      : 'border-l-[3px] border-transparent text-gray-600 dark:text-gray-400 hover:bg-gray-50 dark:hover:bg-[#1A1A1A] hover:text-[#161616] dark:hover:text-white'
                      }`}
                  >
                    <div className="flex items-center">
                      <ArrowUpRight size={16} className={`mr-3 ${location.pathname.includes('/channels') ? 'text-[#474D22] dark:text-white' : ''}`} />
                      {!collapsed && <span className="text-sm font-medium">{t('channel_settings')}</span>}
                    </div>
                    {!collapsed && (expandedMenus['Channels'] ? <ChevronUp size={14} /> : <ChevronDown size={14} />)}
                  </button>

                  {!collapsed && expandedMenus['Channels'] && (
                    <div className="bg-white dark:bg-[#0F0F0F] py-1">
                      {channelOrder.map((chan) => (
                        <div
                          key={chan.name}
                          onClick={() => navigate(`/settings/channels/${chan.name.toLowerCase()}`)}
                          className={`w-full flex items-center justify-between h-9 pl-14 pr-4 text-[13px] font-medium cursor-pointer transition-colors group ${isActive(`/settings/channels/${chan.name.toLowerCase()}`)
                            ? 'text-[#474D22] dark:text-white font-bold bg-gray-50 dark:bg-[#1A1A1A]'
                            : 'text-gray-600 dark:text-gray-400 hover:text-[#161616] dark:hover:text-white hover:bg-gray-50 dark:hover:bg-[#1A1A1A]'
                            }`}
                        >
                          <span>{chan.name}</span>
                          {getChannelStatusIcon(chan.type)}
                        </div>
                      ))}

                      {/* Change Priority Button (Now links to page) */}
                      <button
                        onClick={() => navigate('/settings/channels/priority')}
                        className={`w-full flex items-center h-9 pl-14 pr-4 text-[13px] font-medium transition-colors mt-1 border-t border-gray-100 dark:border-white/5 ${isActive('/settings/channels/priority')
                          ? 'text-brand-dark dark:text-white font-bold bg-brand-secondary dark:bg-[#1A1A1A]'
                          : 'text-brand-medium hover:text-brand-dark dark:text-brand-bright dark:hover:text-white bg-brand-light/40 dark:bg-white/5 hover:bg-brand-light dark:hover:bg-white/10'
                          }`}
                      >
                        <ListOrdered size={14} className="mr-2 opacity-80" />
                        <span>{t('channel_priority')}</span>
                      </button>
                    </div>
                  )}
                </div>

                <div>
                  <button
                    onClick={() => toggleSubmenu('Inbound')}
                    className={`w-full flex items-center h-10 ${TRANSITIONS} ${collapsed ? 'justify-center px-0' : 'justify-between pl-5 pr-4'} ${location.pathname.includes('/inbound')
                      ? 'bg-gray-100 dark:bg-[#161616] font-bold text-[#161616] dark:text-white border-l-[3px] border-[#474D22]'
                      : 'border-l-[3px] border-transparent text-gray-600 dark:text-gray-400 hover:bg-gray-50 dark:hover:bg-[#1A1A1A] hover:text-[#161616] dark:hover:text-white'
                      }`}
                  >
                    <div className="flex items-center">
                      <ArrowDownLeft size={16} className={`mr-3 ${location.pathname.includes('/inbound') ? 'text-[#474D22] dark:text-white' : ''}`} />
                      {!collapsed && <span className="text-sm font-medium">Inbound Channels</span>}
                    </div>
                    {!collapsed && (expandedMenus['Inbound'] ? <ChevronUp size={14} /> : <ChevronDown size={14} />)}
                  </button>

                  {!collapsed && expandedMenus['Inbound'] && (
                    <div className="bg-white dark:bg-[#0F0F0F] py-1">
                      {[
                        { name: 'SFTP', path: 'sftp' },
                        { name: 'eMail', path: 'email' },
                        { name: 'API', path: 'api' }
                      ].map((chan) => (
                        <div
                          key={chan.name}
                          onClick={() => navigate(`/settings/inbound/${chan.path}`)}
                          className={`w-full flex items-center justify-between h-9 pl-14 pr-4 text-[13px] font-medium cursor-pointer transition-colors group ${isActive(`/settings/inbound/${chan.path}`)
                            ? 'text-[#474D22] dark:text-white font-bold bg-gray-50 dark:bg-[#1A1A1A]'
                            : 'text-gray-600 dark:text-gray-400 hover:text-[#161616] dark:hover:text-white hover:bg-gray-50 dark:hover:bg-[#1A1A1A]'
                            }`}
                        >
                          <span>{chan.name}</span>
                        </div>
                      ))}
                    </div>
                  )}
                </div>

                {/* Users Collapsible Menu - Moved to Settings */}
                <div>
                  <button
                    onClick={() => toggleSubmenu('Users')}
                    className={`w-full flex items-center h-10 ${TRANSITIONS} ${collapsed ? 'justify-center px-0' : 'justify-between pl-5 pr-4'} ${location.pathname.includes('/users')
                      ? 'bg-gray-100 dark:bg-[#161616] font-bold text-[#161616] dark:text-white border-l-[3px] border-[#474D22]'
                      : 'border-l-[3px] border-transparent text-gray-600 dark:text-gray-400 hover:bg-gray-50 dark:hover:bg-[#1A1A1A] hover:text-[#161616] dark:hover:text-white'
                      }`}
                  >
                    <div className="flex items-center">
                      <Users size={16} className={`${collapsed ? '' : 'mr-3'} ${location.pathname.includes('/users') ? 'text-[#474D22] dark:text-white' : ''}`} />
                      {!collapsed && <span className="text-sm font-medium">Users</span>}
                    </div>
                    {!collapsed && (expandedMenus['Users'] ? <ChevronUp size={14} /> : <ChevronDown size={14} />)}
                  </button>

                  {!collapsed && expandedMenus['Users'] && (
                    <div className="bg-white dark:bg-[#0F0F0F] py-1">
                      <div
                        onClick={() => navigate('/settings/users')}
                        className={`w-full flex items-center h-9 pl-14 pr-4 text-[13px] font-medium cursor-pointer transition-colors group ${isActive('/settings/users')
                          ? 'text-[#474D22] dark:text-white font-bold bg-gray-50 dark:bg-[#1A1A1A]'
                          : 'text-gray-600 dark:text-gray-400 hover:text-[#161616] dark:hover:text-white hover:bg-gray-50 dark:hover:bg-[#1A1A1A]'
                          }`}
                      >
                        <Users size={14} className="mr-2 opacity-80" />
                        <span>Management</span>
                      </div>
                      <div
                        onClick={() => navigate('/settings/users/activity')}
                        className={`w-full flex items-center h-9 pl-14 pr-4 text-[13px] font-medium cursor-pointer transition-colors group ${isActive('/settings/users/activity')
                          ? 'text-[#474D22] dark:text-white font-bold bg-gray-50 dark:bg-[#1A1A1A]'
                          : 'text-gray-600 dark:text-gray-400 hover:text-[#161616] dark:hover:text-white hover:bg-gray-50 dark:hover:bg-[#1A1A1A]'
                          }`}
                      >
                        <Activity size={14} className="mr-2 opacity-80" />
                        <span>Activity</span>
                      </div>
                    </div>
                  )}
                </div>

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
          {/* <span className="text-[10px] text-gray-500 dark:text-gray-500 font-bold uppercase tracking-widest whitespace-nowrap text-center">
            {collapsed ? 'iomarket' : 'Powered by iomarket'}
          </span> */}
          <img
          className="calc_img"
          src={footerImage}
          style={{ height: 30 }}
          alt="logo"
        />
        </div>
      </div>
    </>
  );
};

export default Sidebar;
