

import React from 'react';
import {
  Mail,
  Printer,
  FileText,
  Send,
  Zap,
  Globe,
  Settings,
  LayoutGrid,
  CreditCard,
  Users,
  Box,
  // Added missing icons for PrintConfiguration
  Package,
  MapPin,
  Tag,
  Bell,
  HelpCircle,
  PlayCircle,
  Search,
  ChevronDown,
  ChevronUp,
  Check,
  Plus,
  Minus,
  ExternalLink,
  ArrowUpRight,
  // Fix: Added missing ArrowDownLeft icon for EDI receive actions
  ArrowDownLeft,
  ArrowRight,
  ArrowLeft,
  Menu,
  Grid3x3,
  RefreshCw,
  Monitor,
  ArrowRightLeft,
  Upload,
  ChevronRight,
  ChevronLeft,
  TrendingUp,
  Info,
  Shuffle,
  Shield,
  Calendar,
  X,
  Filter,
  Home,
  Archive,
  Layers,
  User,
  LogOut,
  SunMoon,
  Sun,
  Moon,
  AlertCircle,
  Camera,
  Eye,
  EyeOff,
  Bold,
  Italic,
  Underline,
  List,
  ListOrdered,
  AlignLeft,
  AlignCenter,
  AlignRight,
  Link,
  Image as ImageIcon,
  Trash2,
  Download,
  Share2,
  Lock,
  SlidersHorizontal,
  Key,
  Server,
  Activity,
  CircleDollarSign,
  DollarSign,
  Wallet,
  Banknote,
  // Added Building icon for Onboarding.tsx
  Building,
  // Added MoreHorizontal for UserManagement
  MoreHorizontal,
  // Added Save icon
  Save
} from 'lucide-react';
import { ChannelType } from '../types';
import ediLogo from '../assets/edi.png';
import ebillLogo from '../assets/ebill.png';

export const ChannelIcon: React.FC<{ type: ChannelType; className?: string }> = ({ type, className }) => {
  switch (type) {
    case ChannelType.EMAIL:
      return <Mail className={`${className}`} style={{ color: '#57B5AB' }} />; // brand-bright
    case ChannelType.EDI:
      return <img src={ediLogo} alt="EDI" className={className} style={{ width: '1em', height: '1em', objectFit: 'contain' }} />;
    case ChannelType.EBILL:
      return <img src={ebillLogo} alt="eBill" className={className} style={{ width: '1em', height: '1em', objectFit: 'contain' }} />;
    case ChannelType.PRINT:
      return <Printer className={`${className}`} style={{ color: '#57B5AB' }} />; // brand-bright (variant)
    case ChannelType.EPOST:
      return <Send className={`${className}`} style={{ color: '#717C26' }} />; // brand-medium (variant)
    default:
      return <Box className={className} />;
  }
};

export const BanknoteArrowUp: React.FC<{ size?: number | string; className?: string; strokeWidth?: number }> = ({ size = 24, className, strokeWidth = 1.5 }) => (
  <svg
    xmlns="http://www.w3.org/2000/svg"
    width={size}
    height={size}
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth={strokeWidth}
    strokeLinecap="round"
    strokeLinejoin="round"
    className={`lucide lucide-banknote-arrow-up-icon lucide-banknote-arrow-up ${className || ''}`}
  >
    <path d="M12 18H4a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h16a2 2 0 0 1 2 2v5" />
    <path d="M18 12h.01" />
    <path d="M19 22v-6" />
    <path d="m22 19-3-3-3 3" />
    <path d="M6 12h.01" />
    <circle cx="12" cy="12" r="2" />
  </svg>
);

export const BanknoteArrowDown: React.FC<{ size?: number | string; className?: string; strokeWidth?: number }> = ({ size = 24, className, strokeWidth = 1.5 }) => (
  <svg
    xmlns="http://www.w3.org/2000/svg"
    width={size}
    height={size}
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth={strokeWidth}
    strokeLinecap="round"
    strokeLinejoin="round"
    className={`lucide lucide-banknote-arrow-down-icon lucide-banknote-arrow-down ${className || ''}`}
  >
    <path d="M12 18H4a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h16a2 2 0 0 1 2 2v5" />
    <path d="m16 19 3 3 3-3" />
    <path d="M18 12h.01" />
    <path d="M19 16v6" />
    <path d="M6 12h.01" />
    <circle cx="12" cy="12" r="2" />
  </svg>
);

export const LayoutDashboard: React.FC<{ size?: number | string; className?: string; strokeWidth?: number }> = ({ size = 24, className, strokeWidth = 1.5 }) => (
  <svg
    xmlns="http://www.w3.org/2000/svg"
    width={size}
    height={size}
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth={strokeWidth}
    strokeLinecap="round"
    strokeLinejoin="round"
    className={`lucide lucide-layout-dashboard-icon lucide-layout-dashboard ${className || ''}`}
  >
    <rect width="7" height="9" x="3" y="3" rx="1" />
    <rect width="7" height="5" x="14" y="3" rx="1" />
    <rect width="7" height="9" x="14" y="12" rx="1" />
    <rect width="7" height="5" x="3" y="16" rx="1" />
  </svg>
);

// Re-export Lucide icons for general use
export {
  Mail, Printer, FileText, Send, Zap, Globe, Settings, LayoutGrid,
  CreditCard, Users, Box,
  // Added missing icons to export list
  Package, MapPin, Tag,
  Bell, HelpCircle, PlayCircle, Search,
  ChevronDown, ChevronUp, Check, Plus, Minus, ExternalLink, ArrowUpRight,
  // Fix: Added missing ArrowDownLeft icon to export list
  ArrowDownLeft,
  ArrowRight,
  ArrowLeft,
  Menu, Grid3x3, RefreshCw, Monitor, ArrowRightLeft, Upload,
  ChevronRight, ChevronLeft,
  TrendingUp,
  Info,
  Shuffle,
  Shield,
  Calendar,
  X,
  Filter,
  Home,
  Archive,
  Layers,
  User,
  LogOut,
  SunMoon,
  Sun,
  Moon,
  AlertCircle,
  Camera,
  Eye,
  EyeOff,
  Bold,
  Italic,
  Underline,
  List,
  ListOrdered,
  AlignLeft,
  AlignCenter,
  AlignRight,
  Link,
  ImageIcon,
  Trash2,
  Download,
  Share2,
  Lock,
  SlidersHorizontal,
  Key,
  Server,
  Activity,
  CircleDollarSign,
  DollarSign,
  Wallet,
  Banknote,
  // Added Building icon to export list
  Building,
  MoreHorizontal,
  Save
};