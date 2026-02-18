
import React from 'react';
import { ChannelType } from '../types';
import { FileText, Mail, Printer, Zap } from 'lucide-react';

interface BrandLogoProps {
  type?: ChannelType | 'main' | string;
  size?: number;
  className?: string;
}

export const BrandLogo: React.FC<BrandLogoProps> = ({ type = 'main', size = 40, className = '' }) => {
  if (type === 'main') {
    return (
      <svg 
        width={size} 
        height={size} 
        viewBox="0 0 40 40" 
        fill="none" 
        xmlns="http://www.w3.org/2000/svg" 
        className={className}
      >
        <path d="M20 0C8.954 0 0 8.954 0 20s8.954 20 20 20 20-8.954 20-20S31.046 0 20 0zm0 36c-8.837 0-16-7.163-16-16S11.163 4 20 4s16 7.163 16 16-7.163 16-16 16z" fill="#474D22"/>
        <path d="M20 10c-5.523 0-10 4.477-10 10s4.477 10 10 10 10-4.477 10-10-4.477-10-10-10zm0 16c-3.314 0-6-2.686-6-6s2.686-6 6-6 6 2.686 6 6-2.686 6-6 6z" fill="#474D22"/>
        <path d="M20 16c-2.209 0-4 1.791-4 4s1.791 4 4 4 4-1.791 4-4-1.791-4-4-4z" fill="#474D22"/>
      </svg>
    );
  }

  switch (type) {
    case ChannelType.EMAIL:
      return <Mail size={size} strokeWidth={1.5} className={`text-[#2D5A27] ${className}`} />;
    case ChannelType.EBILL:
      return <FileText size={size} strokeWidth={1.5} className={`text-[#474D22] ${className}`} />;
    case ChannelType.PRINT:
      return <Printer size={size} strokeWidth={1.5} className={`text-[#6A7328] ${className}`} />;
    default:
      return <Zap size={size} strokeWidth={1.5} className={`text-gray-300 ${className}`} />;
  }
};
