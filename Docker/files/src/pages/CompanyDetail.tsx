
import React, { useState } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { PageHeader, Card, Table, Thead, Tbody, Tr, Th, Td, Button } from '../components/UI';
import { 
  Building, MapPin, Mail, Globe, Shield, Check, AlertCircle, FileText, 
  Users, Zap, Printer, ArrowUpRight, Send 
} from '../components/Icons';
import { companiesData, companyUsersData } from '../data/companies';
import { invoiceData } from '../data/invoices';
import { BrandLogo } from '../components/BrandLogo';
import { ChannelType } from '../types';

const CompanyDetail: React.FC = () => {
  const { id } = useParams<{ id: string }>();
  const navigate = useNavigate();
  const [activeTab, setActiveTab] = useState<'OVERVIEW' | 'INVOICES' | 'USERS' | 'CHANNELS'>('OVERVIEW');

  const company = companiesData.find(c => c.id === id);
  
  if (!company) {
    return <div className="p-10">Company not found</div>;
  }

  const companyInvoices = invoiceData.filter(inv => inv.customer.toLowerCase().includes(company.name.toLowerCase()) || company.name.toLowerCase().includes(inv.customer.toLowerCase()));
  const companyUsers = companyUsersData.filter(u => u.companyId === company.id);

  const formatSwissCurrency = (val: number) => {
    return new Intl.NumberFormat('de-CH', { minimumFractionDigits: 2, maximumFractionDigits: 2 }).format(val) + ' CHF';
  };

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
             <MapPin size={16} /> Location & Contact
          </h3>
          <div className="space-y-1">
             <p className="text-sm text-gray-700 dark:text-gray-200">{company.address}</p>
             <p className="text-sm text-gray-700 dark:text-gray-200">{company.zip} {company.city}</p>
             <p className="text-sm text-gray-700 dark:text-gray-200">{company.country}</p>
          </div>
          <div className="pt-4 mt-4 border-t border-gray-100 dark:border-[#333]">
             <p className="text-xs font-bold text-gray-400 uppercase mb-1">Primary Contact</p>
             <div className="flex items-center gap-2">
                <Mail size={14} className="text-brand-medium" />
                <span className="text-sm font-medium text-brand-dark dark:text-white">{company.contactEmail}</span>
             </div>
          </div>
       </Card>

       <Card className="p-8 flex flex-col justify-between">
          <div>
             <h3 className="text-xs font-bold uppercase tracking-widest text-brand-dark dark:text-white mb-6">Key Metrics</h3>
             <div className="grid grid-cols-2 gap-4">
                <div className="p-4 bg-gray-50 dark:bg-[#1A1A1A] rounded-[6px] border border-gray-100 dark:border-[#333]">
                   <p className="text-[10px] text-gray-400 font-bold uppercase">Total Invoices</p>
                   <p className="text-2xl font-bold text-brand-dark dark:text-white mt-1">{companyInvoices.length}</p>
                </div>
                <div className="p-4 bg-gray-50 dark:bg-[#1A1A1A] rounded-[6px] border border-gray-100 dark:border-[#333]">
                   <p className="text-[10px] text-gray-400 font-bold uppercase">Users</p>
                   <p className="text-2xl font-bold text-brand-dark dark:text-white mt-1">{companyUsers.length}</p>
                </div>
             </div>
          </div>
          <div className="mt-6">
             <div className="text-[10px] font-bold text-gray-400 uppercase mb-2">Active Channels</div>
             <div className="flex gap-2">
                {company.channels.filter(c => c.status === 'Active').map(c => (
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
                <Th>Invoice #</Th>
                <Th>Date</Th>
                <Th>Amount</Th>
                <Th>Channel</Th>
                <Th>Status</Th>
                <Th className="text-right">Action</Th>
             </Tr>
          </Thead>
          <Tbody>
             {companyInvoices.length > 0 ? companyInvoices.map(inv => (
                <Tr key={inv.id}>
                   <Td className="font-bold text-brand-dark dark:text-white">{inv.number}</Td>
                   <Td className="text-gray-500 dark:text-gray-400 text-xs">{inv.date}</Td>
                   <Td className="font-medium">{formatSwissCurrency(inv.net)}</Td>
                   <Td>
                      <div className="flex items-center gap-2">
                         <BrandLogo type={inv.channel} size={18} />
                         <span className="text-[10px] font-bold uppercase text-gray-500">{inv.channel}</span>
                      </div>
                   </Td>
                   <Td>
                      {inv.status === 'completed' ? (
                         <span className="text-green-600 text-[10px] font-bold uppercase flex items-center gap-1"><Check size={10} strokeWidth={4} /> Sent</span>
                      ) : (inv.status === 'failed' || inv.status === 'rejected') ? (
                         <span className="text-red-600 text-[10px] font-bold uppercase flex items-center gap-1"><AlertCircle size={10} strokeWidth={4} /> Failed</span>
                      ) : (
                         <span className="text-gray-400 text-[10px] font-bold uppercase">Draft</span>
                      )}
                   </Td>
                   <Td className="text-right">
                      <button className="text-brand-medium hover:text-brand-dark transition-colors">
                         <ArrowUpRight size={16} />
                      </button>
                   </Td>
                </Tr>
             )) : (
                <Tr>
                   <Td colSpan={6} className="text-center py-12 text-gray-400 font-bold uppercase tracking-widest text-xs">No invoices found for this company</Td>
                </Tr>
             )}
          </Tbody>
       </Table>
    </Card>
  );

  const renderUsers = () => (
    <Card className="overflow-hidden p-0 animate-in fade-in duration-300">
       <Table>
          <Thead>
             <Tr isHeader>
                <Th>Name</Th>
                <Th>Email</Th>
                <Th>Role</Th>
                <Th>Last Login</Th>
                <Th className="text-right">Action</Th>
             </Tr>
          </Thead>
          <Tbody>
             {companyUsers.length > 0 ? companyUsers.map(user => (
                <Tr key={user.id}>
                   <Td>
                      <div className="flex items-center gap-3">
                         <div className="w-8 h-8 rounded-full bg-brand-light dark:bg-[#262626] flex items-center justify-center text-xs font-bold text-brand-dark dark:text-white">
                            {user.name.split(' ').map(n => n[0]).join('')}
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
                      <button className="text-brand-medium hover:text-brand-dark transition-colors">
                         <ArrowUpRight size={16} />
                      </button>
                   </Td>
                </Tr>
             )) : (
                <Tr>
                   <Td colSpan={5} className="text-center py-12 text-gray-400 font-bold uppercase tracking-widest text-xs">No users associated</Td>
                </Tr>
             )}
          </Tbody>
       </Table>
    </Card>
  );

  const renderChannels = () => (
    <div className="grid grid-cols-1 md:grid-cols-2 gap-6 animate-in fade-in duration-300">
       {company.channels.map(channel => (
          <Card key={channel.type} className={`p-6 border-l-4 ${channel.status === 'Active' ? 'border-l-green-500' : channel.status === 'Pending' ? 'border-l-yellow-500' : 'border-l-gray-300'}`}>
             <div className="flex items-start justify-between">
                <div className="flex items-center gap-4">
                   <BrandLogo type={channel.type} size={40} />
                   <div>
                      <h4 className="font-bold text-brand-dark dark:text-white text-lg">{channel.type}</h4>
                      <p className={`text-[10px] font-black uppercase tracking-widest ${
                         channel.status === 'Active' ? 'text-green-600' : channel.status === 'Pending' ? 'text-yellow-600' : 'text-gray-400'
                      }`}>
                         {channel.status}
                      </p>
                   </div>
                </div>
                {channel.status === 'Active' && <div className="w-8 h-8 rounded-full bg-green-50 dark:bg-green-900/20 flex items-center justify-center text-green-600"><Check size={16} strokeWidth={3} /></div>}
             </div>
             
             {channel.identifier && (
                <div className="mt-6 pt-4 border-t border-gray-100 dark:border-[#333]">
                   <p className="text-[10px] font-bold text-gray-400 uppercase tracking-widest mb-1">Identifier / Address</p>
                   <p className="text-sm font-mono text-gray-700 dark:text-gray-300 bg-gray-50 dark:bg-[#1A1A1A] p-2 rounded border border-gray-200 dark:border-[#333]">
                      {channel.identifier}
                   </p>
                </div>
             )}
             
             <div className="mt-6 flex justify-end">
                <Button variant="outline" size="sm" className="text-[10px] h-8">Configure</Button>
             </div>
          </Card>
       ))}
    </div>
  );

  return (
    <div className="p-6 space-y-8 max-w-[1400px] mx-auto animate-in fade-in duration-500">
      <PageHeader 
        title={company.name}
        breadcrumbs={[{ label: 'Main' }, { label: 'Companies' }, { label: company.name }]}
        onBack={() => navigate('/companies')}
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
                  ? 'bg-brand-dark text-white shadow-sm' 
                  : 'text-gray-500 hover:text-brand-dark dark:hover:text-white'
               }`}
            >
               {tab}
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
