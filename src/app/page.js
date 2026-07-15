'use client';

import React, { useState, useEffect, useRef } from 'react';
import { 
  Users, UserCheck, FileText, Building2, Briefcase, Calendar, 
  DollarSign, TrendingUp, Clock, Activity, Plus, Search, 
  ArrowRight, Lock, Settings, AlertTriangle, UploadCloud, 
  CheckCircle2, XCircle, ExternalLink, FileSpreadsheet, UserPlus, 
  ChevronRight, Info, Shield, PieChart, Filter, Loader2, RefreshCw,
  Edit, Trash2, Check, FileCheck, Landmark, BookOpen, Gift, Award, 
  Share2, Play, Pause, PhoneCall, CheckSquare, MessageSquare, 
  ChevronDown, HelpCircle, User, Sparkles, LogOut
} from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';
import Logo from '@/components/Logo';

const DefaultAvatar = ({ name, size = "h-8 w-8" }) => {
  if (!name) return <div className={`${size} rounded-full bg-gradient-to-tr from-[#0A1F5C] to-[#1E73FF] flex items-center justify-center text-white font-bold text-xs`}>LOJ</div>;
  const initials = name.split(' ').map(n => n[0]).join('').toUpperCase().substring(0, 2);
  const gradients = [
    'from-[#0A1F5C] to-[#1E73FF]',
    'from-indigo-500 to-cyan-400',
    'from-emerald-500 to-teal-400',
    'from-amber-500 to-orange-400',
    'from-purple-600 to-pink-500'
  ];
  const idx = name.split('').reduce((acc, char) => acc + char.charCodeAt(0), 0);
  const grad = gradients[idx % gradients.length];
  return (
    <div className={`${size} rounded-full bg-gradient-to-tr ${grad} flex items-center justify-center text-white font-extrabold text-[10px] tracking-wider shadow-sm flex-shrink-0`}>
      {initials}
    </div>
  );
};

const HiringTrendChart = () => {
  const data = [
    { label: 'Jan', value: 8 },
    { label: 'Feb', value: 14 },
    { label: 'Mar', value: 21 },
    { label: 'Apr', value: 16 },
    { label: 'May', value: 29 },
    { label: 'Jun', value: 34 }
  ];
  return (
    <div className="bg-white p-5 rounded-3xl border border-gray-100 shadow-sm space-y-3">
      <div className="flex justify-between items-center">
        <span className="text-[10px] text-gray-400 font-bold uppercase tracking-wider">Hiring Velocity (Placements Trend)</span>
        <span className="text-[10px] font-bold text-emerald-600 bg-emerald-50 px-2 py-0.5 rounded-lg">+18% vs H1</span>
      </div>
      <div className="flex items-end gap-2 h-24 pt-4 border-b border-gray-100">
        {data.map((d, idx) => (
          <div key={idx} className="flex-1 flex flex-col items-center group relative cursor-pointer">
            <div className="absolute bottom-full mb-1 bg-[#0A1F5C] text-white text-[9px] font-bold px-1.5 py-0.5 rounded opacity-0 group-hover:opacity-100 transition-opacity whitespace-nowrap z-10">
              {d.value} Placements
            </div>
            <div 
              className="w-full bg-[#1E73FF] rounded-t-lg group-hover:bg-[#0A1F5C] transition-all duration-300"
              style={{ height: `${(d.value / 40) * 100}%` }}
            />
            <span className="text-[9px] text-gray-400 mt-2 font-bold">{d.label}</span>
          </div>
        ))}
      </div>
    </div>
  );
};

const SourcePieChart = () => {
  return (
    <div className="bg-white p-5 rounded-3xl border border-gray-100 shadow-sm space-y-3">
      <span className="text-[10px] text-gray-400 font-bold uppercase tracking-wider block">Ingestion Source Splits</span>
      <div className="flex items-center gap-4">
        <div className="relative h-16 w-16 flex-shrink-0 flex items-center justify-center bg-gray-50 rounded-full border border-gray-100">
          <span className="text-[10px] font-extrabold text-[#0A1F5C]">31 Pl.</span>
        </div>
        <div className="space-y-1 text-[10px] font-semibold text-gray-500 flex-1">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-1.5"><span className="h-2 w-2 rounded-full bg-[#1E73FF]" /> Partners</div>
            <span className="font-bold text-[#0A1F5C]">60%</span>
          </div>
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-1.5"><span className="h-2 w-2 rounded-full bg-[#0A1F5C]" /> LinkedIn</div>
            <span className="font-bold text-[#0A1F5C]">25%</span>
          </div>
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-1.5"><span className="h-2 w-2 rounded-full bg-amber-500" /> Directs</div>
            <span className="font-bold text-[#0A1F5C]">15%</span>
          </div>
        </div>
      </div>
    </div>
  );
};

const ConversionFunnel = () => {
  const steps = [
    { name: 'Sourced', value: 120, pct: '100%', width: 'w-full', color: 'bg-[#1E73FF]/90' },
    { name: 'Screened', value: 86, pct: '72%', width: 'w-[72%]', color: 'bg-[#1E73FF]/80' },
    { name: 'Interviewed', value: 45, pct: '38%', width: 'w-[38%]', color: 'bg-[#1E73FF]/70' },
    { name: 'Offered', value: 14, pct: '12%', width: 'w-[12%]', color: 'bg-amber-500' },
    { name: 'Joined', value: 11, pct: '9%', width: 'w-[9%]', color: 'bg-emerald-500' }
  ];
  return (
    <div className="bg-white p-5 rounded-3xl border border-gray-100 shadow-sm space-y-3">
      <span className="text-[10px] text-gray-400 font-bold uppercase tracking-wider block">Offer Conversion Funnel</span>
      <div className="space-y-1.5">
        {steps.map((s, idx) => (
          <div key={idx} className="space-y-1">
            <div className="flex justify-between text-[9px] font-bold text-gray-500">
              <span>{s.name} ({s.value})</span>
              <span>{s.pct}</span>
            </div>
            <div className="h-4 bg-gray-50 rounded-lg overflow-hidden border border-gray-100">
              <div className={`h-full ${s.color} ${s.width} transition-all duration-500`} />
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

const PipelineAgingHeatmap = () => {
  const sectors = ['IT Services', 'Healthcare', 'Insurance', 'Retail/Sales'];
  const stages = ['Sourced', 'Client Sub', 'Interviews', 'Offer'];
  const grid = [
    [1.2, 3.4, 4.5, 2.1],
    [0.8, 2.1, 3.8, 1.2],
    [2.3, 4.1, 5.2, 3.0],
    [1.1, 1.8, 2.5, 1.4]
  ];
  return (
    <div className="bg-white p-5 rounded-3xl border border-gray-100 shadow-sm space-y-3">
      <span className="text-[10px] text-gray-400 font-bold uppercase tracking-wider block">Pipeline Aging Heatmap (days)</span>
      <div className="grid grid-cols-5 gap-1 text-[8px] font-bold text-gray-400">
        <span />
        {stages.map((st, i) => <span key={i} className="text-center" style={{ contentVisibility: 'auto' }}>{st}</span>)}
        {sectors.map((sec, rowIdx) => (
          <React.Fragment key={rowIdx}>
            <span className="truncate text-left">{sec}</span>
            {grid[rowIdx].map((val, colIdx) => {
              const bg = val > 4 ? 'bg-[#0A1F5C] text-white' : val > 3 ? 'bg-[#1E73FF] text-white' : val > 2 ? 'bg-[#1E73FF]/50 text-gray-800' : 'bg-[#1E73FF]/20 text-gray-800';
              return (
                <div key={colIdx} className={`p-1.5 rounded text-center font-bold ${bg}`} title={`${sec} - ${stages[colIdx]}: ${val} days aging`}>
                  {val}d
                </div>
              );
            })}
          </React.Fragment>
        ))}
      </div>
    </div>
  );
};

const RecruiterPerformanceBarChart = () => {
  const performance = [
    { name: 'Neha Gupta', value: 85, hires: 9, target: 10 },
    { name: 'Rohan Joshi', value: 70, hires: 7, target: 10 },
    { name: 'Snehal Sawant', value: 90, hires: 9, target: 10 },
    { name: 'Preeti Sen', value: 50, hires: 5, target: 10 }
  ];
  return (
    <div className="bg-white p-5 rounded-3xl border border-gray-100 shadow-sm space-y-3">
      <span className="text-[10px] text-gray-400 font-bold uppercase tracking-wider block">Recruiter Target Achievements</span>
      <div className="space-y-2">
        {performance.map((p, idx) => (
          <div key={idx} className="space-y-1 text-[10px]">
            <div className="flex justify-between font-bold text-gray-500">
              <span>{p.name}</span>
              <span>{p.hires}/{p.target} Placements ({p.value}%)</span>
            </div>
            <div className="h-2 bg-gray-50 border border-gray-100 rounded-full overflow-hidden">
              <div className="h-full bg-[#1E73FF] rounded-full" style={{ width: `${p.value}%` }} />
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default function RecruitOpsSaaS() {
  // Authentication & Demo Hydration State
  const [currentUser, setCurrentUser] = useState(null);
  const [allUsers, setAllUsers] = useState([]);
  const [authLoading, setAuthLoading] = useState(true);
  const [hydrating, setHydrating] = useState(false);
  
  // Decoupled Experience States
  const [activeTab, setActiveTab] = useState('Dashboard');
  const [dataLoading, setDataLoading] = useState(false);
  
  // Database Collections State
  const [candidates, setCandidates] = useState([]);
  const [clients, setClients] = useState([]);
  const [jobOrders, setJobOrders] = useState([]);
  const [tasks, setTasks] = useState([]);
  const [configs, setConfigs] = useState([]);
  const [payouts, setPayouts] = useState([]);
  const [auditLogs, setAuditLogs] = useState([]);
  
  // Search & Filter & Command Palette States
  const [candidateSearch, setCandidateSearch] = useState('');
  const [globalSearchQuery, setGlobalSearchQuery] = useState('');
  const [jobsFilter, setJobsFilter] = useState('All');
  const [showCommandPalette, setShowCommandPalette] = useState(false);
  const [commandPaletteQuery, setCommandPaletteQuery] = useState('');
  
  // Detail views & Modals
  const [selectedCandidate, setSelectedCandidate] = useState(null);
  const [selectedClient, setSelectedClient] = useState(null);
  const [showAddCandidate, setShowAddCandidate] = useState(false);
  const [showAddClient, setShowAddClient] = useState(false);
  const [showAddJob, setShowAddJob] = useState(false);
  
  // Sourcing Partner Specific State
  const [partnerProfile, setPartnerProfile] = useState({
    fathersName: '', DOB: '', gender: 'Male', bloodGroup: 'O+', languages: 'English, Hindi', 
    address: '', accountHolder: '', accountNumber: '', ifsc: '', upiId: '', pan: '', gst: '', 
    aadhaar: '', passport: '', driverLicense: ''
  });
  const [onboardingSaved, setOnboardingSaved] = useState(false);
  const [ndaAccepted, setNdaAccepted] = useState(false);
  const [cocAccepted, setCocAccepted] = useState(false);
  const [resumeText, setResumeText] = useState('');
  const [parserLoading, setParserLoading] = useState(false);
  const [parserError, setParserError] = useState('');
  const [duplicateWarning, setDuplicateWarning] = useState(null);
  
  // Recruiter Portal Staging & Audio Player Mock State
  const [resumeFormattingQueue, setResumeFormattingQueue] = useState([]);
  const [playingAudioId, setPlayingAudioId] = useState(null);
  const [callNotes, setCallNotes] = useState('');
  const [callsCount, setCallsCount] = useState(42);
  
  // Finance Bank Reconciliation Tool
  const [reconciliationFile, setReconciliationFile] = useState(null);
  const [reconciling, setReconciling] = useState(false);
  const [unmatchedTransactions, setUnmatchedTransactions] = useState([]);
  const [reconReport, setReconReport] = useState(null);
  
  // Super Admin Permissions Config State
  const [selectedProvisionedUser, setSelectedProvisionedUser] = useState(null);
  const [staffForm, setStaffForm] = useState({ name: '', email: '', role: 'Recruiter (Internal Staff)', department: 'Recruitment Operations' });
  const [showProvisionModal, setShowProvisionModal] = useState(false);
  
  // Super Admin Redesign State Extensions
  const [adminSubTab, setAdminSubTab] = useState('Mission Control');
  const [selectedStaff, setSelectedStaff] = useState(null);
  const [selectedPartner, setSelectedPartner] = useState(null);
  const [selectedJob, setSelectedJob] = useState(null);
  const [selectedPayout, setSelectedPayout] = useState(null);
  const [showAddStaffModal, setShowAddStaffModal] = useState(false);
  const [showAddPartnerModal, setShowAddPartnerModal] = useState(false);
  const [showAddPayoutModal, setShowAddPayoutModal] = useState(false);
  
  // Custom mock data for simulated events / cases
  const [replacementCases, setReplacementCases] = useState([
    { id: 'LOJ-REP-2026-001', company: 'Acme Software', candidateName: 'Megha Nair', exitedCandidateId: 'LOJ-CAND-2026-89413', replacementDeadline: new Date(Date.now() + 15 * 24 * 60 * 60 * 1000).toISOString().split('T')[0], reason: 'Voluntary Resignation', refundPercent: 100, status: 'Active', assignedRecruiter: 'Neha Gupta' }
  ]);
  const [simulatedAlerts, setSimulatedAlerts] = useState([
    { id: 'alert-1', message: 'Candidate Ananya Hegde stuck in "Screening Pending" for 15+ days', type: 'warning' },
    { id: 'alert-2', message: 'Agreement for Acme Software is expiring in 14 days', type: 'info' },
    { id: 'alert-3', message: 'Pending invoice for Global Insurance Corp is 30 days overdue', type: 'danger' }
  ]);

  // Privacy Mode State (Enterprise SaaS Redesign)
  const [privacyMode, setPrivacyMode] = useState(false);

  // Sync privacy mode with localStorage
  useEffect(() => {
    if (typeof window !== 'undefined') {
      const stored = localStorage.getItem('loj_privacy_mode');
      if (stored) setPrivacyMode(stored === 'true');
    }
  }, []);

  const togglePrivacyMode = () => {
    const nextVal = !privacyMode;
    setPrivacyMode(nextVal);
    localStorage.setItem('loj_privacy_mode', String(nextVal));
  };

  const renderPrivacyText = (text, type = 'text') => {
    if (privacyMode) {
      if (type === 'name') return <span className="filter blur-[5.5px] select-none cursor-help bg-gray-100/40 px-1 py-0.5 rounded text-[10px] font-medium" title="Privacy Mode Enabled: Name Hidden">Jane Doe</span>;
      if (type === 'email') return <span className="filter blur-[5.5px] select-none cursor-help bg-gray-100/40 px-1 py-0.5 rounded text-[10px] font-medium" title="Privacy Mode Enabled: Email Hidden">hidden@landofjobs.com</span>;
      if (type === 'mobile') return <span className="filter blur-[5.5px] select-none cursor-help bg-gray-100/40 px-1 py-0.5 rounded text-[10px] font-medium" title="Privacy Mode Enabled: Phone Hidden">+91 99880 XXXXX</span>;
      if (type === 'financial') return <span className="filter blur-[5.5px] select-none cursor-help bg-gray-100/40 px-1 py-0.5 rounded text-[10px] font-medium" title="Privacy Mode Enabled: Salary/Financial Hidden">₹ XX,XX,XXX</span>;
      if (type === 'company') return <span className="filter blur-[5.5px] select-none cursor-help bg-gray-100/40 px-1 py-0.5 rounded text-[10px] font-medium" title="Privacy Mode Enabled: Company Name Hidden">Acme Corp</span>;
      if (type === 'doc') return <span className="filter blur-[5.5px] select-none cursor-help bg-gray-100/40 px-1 py-0.5 rounded text-[10px] font-medium animate-pulse" title="Privacy Mode Enabled: Document ID Hidden">LOJ-ID-XXXX-XXXX</span>;
      return <span className="filter blur-[5.5px] select-none cursor-help bg-gray-100/40 px-1 py-0.5 rounded text-[10px] font-medium" title="Privacy Mode Enabled: Sensitive Details Masked">Sensitive Data Hidden</span>;
    }
    return text;
  };

  // References for keyboard shortcuts
  const commandPaletteRef = useRef(null);

  // 1. Check/Get active session
  const checkSession = async () => {
    try {
      const res = await fetch('/api/auth');
      const data = await res.json();
      if (data.user) {
        setCurrentUser(data.user);
        // Load partner profile state if they are Sourcing Partner
        if (data.user.role === 'Freelancer') {
          setPartnerProfile(prev => ({
            ...prev,
            ...data.user.profileVault,
            ...data.user.bankDetails,
            ...data.user.verificationVault
          }));
          setNdaAccepted(data.user.agreementStatus === 'Accepted');
          setCocAccepted(data.user.agreementStatus === 'Accepted');
        }
      }
      
      const usersRes = await fetch('/api/users');
      const usersData = await usersRes.json();
      setAllUsers(usersData.users || []);
    } catch (e) {
      console.error("Session lookup failed", e);
    } finally {
      setAuthLoading(false);
    }
  };

  // 2. Fetch system data according to active profile
  const fetchSystemData = async () => {
    if (!currentUser) return;
    setDataLoading(true);
    try {
      if (currentUser.role !== 'Freelancer' && currentUser.role !== 'Finance') {
        const cRes = await fetch('/api/candidates');
        if (cRes.ok) {
          const data = await cRes.json();
          setCandidates(data.candidates || []);
          // Hydrate recruiter sandbox resume formatting queue (stage "Submitted" & "Screening Pending")
          setResumeFormattingQueue(data.candidates.filter(c => c.status === 'Submitted'));
        }
      } else if (currentUser.role === 'Freelancer') {
        // Freelancer sees only their submissions
        const cRes = await fetch('/api/candidates');
        if (cRes.ok) {
          const data = await cRes.json();
          setCandidates(data.candidates || []);
        }
      }

      if (currentUser.role !== 'Freelancer') {
        const clRes = await fetch('/api/clients');
        if (clRes.ok) {
          const data = await clRes.json();
          setClients(data.clients || []);
        }
      }

      const jobsRes = await fetch('/api/jobs');
      if (jobsRes.ok) {
        const data = await jobsRes.json();
        setJobOrders(data.jobOrders || []);
      }

      const tasksRes = await fetch('/api/tasks');
      if (tasksRes.ok) {
        const data = await tasksRes.json();
        setTasks(data.tasks || []);
      }

      const commsRes = await fetch('/api/commissions');
      if (commsRes.ok) {
        const data = await commsRes.json();
        setPayouts(data.payouts || []);
        setConfigs(data.configs || []);
      }

      if (currentUser.role === 'Super Admin' || currentUser.role === 'Admin') {
        const logsRes = await fetch('/api/logs');
        if (logsRes.ok) {
          const data = await logsRes.json();
          setAuditLogs(data.logs || []);
        }
      }
    } catch (e) {
      console.error("System data hydrate failed", e);
    } finally {
      setDataLoading(false);
    }
  };

  // Init
  useEffect(() => {
    checkSession();
  }, []);

  // Sync data on role load
  useEffect(() => {
    if (currentUser) {
      fetchSystemData();
      
      // Auto routing according to profile role preset
      if (currentUser.role === 'Freelancer') {
        setActiveTab('Partner Portal');
      } else if (currentUser.role === 'Finance') {
        setActiveTab('Accounting Ledger');
      } else {
        setActiveTab('Dashboard');
      }
    }
  }, [currentUser]);

  useEffect(() => {
    const handleKeyDown = (e) => {
      if ((e.metaKey || e.ctrlKey) && e.key === 'k') {
        e.preventDefault();
        setShowCommandPalette(prev => !prev);
      }
      if (e.key === 'Escape') {
        setSelectedCandidate(null);
        setSelectedStaff(null);
        setSelectedPartner(null);
        setSelectedClient(null);
        setSelectedJob(null);
        setSelectedPayout(null);
        setShowProvisionModal(false);
        setShowAddStaffModal(false);
        setShowAddPartnerModal(false);
        setShowAddPayoutModal(false);
        setShowCommandPalette(false);
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, []);

  // Hydrate Demo Data Action
  const handleHydrateData = async () => {
    setHydrating(true);
    try {
      const res = await fetch('/api/auth', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ action: 'hydrate' })
      });
      if (res.ok) {
        await checkSession();
        alert('Platform demo database hydrated with 31 mock profiles successfully!');
      }
    } catch (err) {
      alert('Error seeding database.');
    } finally {
      setHydrating(false);
    }
  };

  // Login simulation action
  const handleLoginUser = async (userId) => {
    setAuthLoading(true);
    try {
      const res = await fetch('/api/auth', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ userId })
      });
      if (res.ok) {
        const data = await res.json();
        setCurrentUser(data.user);
      }
    } catch (e) {
      alert('Error during simulated login.');
    } finally {
      setAuthLoading(false);
    }
  };

  // Logout action
  const handleLogout = async () => {
    setAuthLoading(true);
    try {
      const res = await fetch('/api/auth', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ action: 'logout' })
      });
      if (res.ok) {
        setCurrentUser(null);
        setActiveTab('Dashboard');
      }
    } catch (e) {
      console.error(e);
    } finally {
      setAuthLoading(false);
    }
  };

  // Check custom permission
  const checkPerm = (flag) => {
    if (!currentUser) return false;
    if (currentUser.role === 'Super Admin') return true;
    return !!currentUser.permissions?.[flag];
  };

  // Sourcing Partner Onboarding Vault Submit
  const handleOnboardingSubmit = async (e) => {
    e.preventDefault();
    setOnboardingSaved(true);
    // Simulate updating user record on server
    try {
      const res = await fetch('/api/users', {
        method: 'PUT',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          id: currentUser.id,
          profileVault: partnerProfile,
          bankDetails: partnerProfile,
          verificationVault: partnerProfile,
          agreementStatus: ndaAccepted && cocAccepted ? 'Accepted' : 'Pending'
        })
      });
      if (res.ok) {
        alert('Partner onboarding vault saved and e-signature contracts linked!');
        checkSession();
      }
    } catch (e) {
      console.error(e);
    }
  };

  // Drag Resume simulation Parser Ingestion (Under 30 Seconds)
  const handleIngestResume = async (textInput) => {
    setParserLoading(true);
    setParserError('');
    setDuplicateWarning(null);

    const bodyText = textInput || `
      RESUME OF PRANAV DESAI
      Email: pranav.desai@gmail.com
      Mobile: +919988009988
      Skills: Java, Spring Boot, MySQL
      Experience: 4 years
      Company: Capgemini Software Engineer
      Aadhaar: 4556-6778-8902
      PAN: ABCDE8899Z
      Notice: 30 days notice period
    `;

    setTimeout(async () => {
      try {
        const res = await fetch('/api/candidates', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({
            rawText: bodyText,
            fileName: 'pranav_resume.pdf',
            overrideDuplicate: false
          })
        });

        const data = await res.json();
        if (res.ok) {
          alert(`AI Parser Hydration Complete! Candidate ${data.candidate.name} submitted successfully.`);
          fetchSystemData();
        } else if (res.status === 409) {
          setDuplicateWarning(data.duplicateDetails);
          setParserError(data.error);
        } else {
          setParserError(data.error);
        }
      } catch (e) {
        setParserError('Ingestion failed.');
      } finally {
        setParserLoading(false);
      }
    }, 1200);
  };

  // Status Change (Recruiter/TL Kanban)
  const handleUpdateCandidateStatus = async (id, newStatus) => {
    try {
      const res = await fetch('/api/candidates', {
        method: 'PUT',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ id, status: newStatus })
      });
      if (res.ok) {
        fetchSystemData();
        if (selectedCandidate && selectedCandidate.id === id) {
          const updated = await res.json();
          setSelectedCandidate(updated.candidate);
        }
      }
    } catch (e) {
      console.error(e);
    }
  };

  // Dynamic Checkmark Permissions adjustment (Super Admin Panel)
  const handleTogglePermission = async (userId, permKey) => {
    const userToEdit = allUsers.find(u => u.id === userId);
    if (!userToEdit) return;

    const updatedPerms = {
      ...userToEdit.permissions,
      [permKey]: !userToEdit.permissions[permKey]
    };

    try {
      const res = await fetch('/api/users', {
        method: 'PUT',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ id: userId, permissions: updatedPerms })
      });
      if (res.ok) {
        const updated = await res.json();
        // Update local list
        setAllUsers(prev => prev.map(u => u.id === userId ? updated.user : u));
        if (currentUser.id === userId) {
          setCurrentUser(updated.user);
        }
      }
    } catch (e) {
      console.error(e);
    }
  };

  // Interactive Exit & Replacement Simulation
  const handleSimulateExit = (candidateName, companyName, candidateId, assignedRecruiter) => {
    const newCaseId = `LOJ-REP-2026-${(replacementCases.length + 1).toString().padStart(3, '0')}`;
    const newCase = {
      id: newCaseId,
      company: companyName,
      candidateName: candidateName,
      exitedCandidateId: candidateId,
      replacementDeadline: new Date(Date.now() + 30 * 24 * 60 * 60 * 1000).toISOString().split('T')[0],
      reason: 'Resignation within policy window',
      refundPercent: 100,
      status: 'Active',
      assignedRecruiter: assignedRecruiter || 'Neha Gupta'
    };
    setReplacementCases(prev => [newCase, ...prev]);

    const newAlert = {
      id: `alert-${Date.now()}`,
      message: `Replacement Case ${newCaseId} created: ${candidateName} exited from ${companyName}. Action required!`,
      type: 'danger'
    };
    setSimulatedAlerts(prev => [newAlert, ...prev]);

    const newTask = {
      id: `LOJ-TSK-2026-${Math.floor(Math.random() * 1000)}`,
      title: `Process replacement for ${candidateName} at ${companyName}`,
      candidateId: candidateId,
      candidateName: candidateName,
      type: 'Replacement Follow-up',
      assignedTo: assignedRecruiter || 'Neha Gupta',
      status: 'Pending',
      dueDate: new Date(Date.now() + 5 * 24 * 60 * 60 * 1000).toISOString(),
      createdAt: new Date().toISOString()
    };
    setTasks(prev => [newTask, ...prev]);

    const newAuditLog = {
      id: `log-${Date.now()}`,
      userId: currentUser.id,
      userName: currentUser.name,
      userRole: currentUser.role,
      action: 'REPLACEMENT_TRIGGERED',
      details: `Candidate exit simulated for ${candidateName} at ${companyName}. Replacement case ${newCaseId} created automatically.`,
      timestamp: new Date().toISOString(),
      ip: '127.0.0.1',
      userAgent: 'Chrome/120 (Simulated)'
    };
    setAuditLogs(prev => [newAuditLog, ...prev]);

    alert(`Simulation Successful!\nReplacement Case ${newCaseId} has been created for ${candidateName}.\nAlerts and tasks generated.`);
  };

  const handleSaveStaff = (staffId, updatedData) => {
    setAllUsers(prev => prev.map(u => u.id === staffId ? { ...u, ...updatedData } : u));
    alert('Staff profile changes saved successfully in local memory.');
  };

  const handleSavePartner = (partnerId, updatedData) => {
    setAllUsers(prev => prev.map(u => u.id === partnerId ? { ...u, ...updatedData } : u));
    alert('Recruitment partner profile changes saved successfully.');
  };

  const handleSaveClient = (clientId, updatedData) => {
    setClients(prev => prev.map(c => c.id === clientId ? { ...c, ...updatedData } : c));
    alert('Client configuration and replacement policies saved.');
  };

  const handleSaveJob = (jobId, updatedData) => {
    setJobOrders(prev => prev.map(j => j.id === jobId ? { ...j, ...updatedData } : j));
    alert('Job settings and distribution rules updated.');
  };

  const handleSavePayout = (payoutId, updatedData) => {
    setPayouts(prev => prev.map(p => p.id === payoutId ? { ...p, ...updatedData } : p));
    alert('Payout transaction ledger details updated.');
  };

  // Provision Staff Account
  const handleProvisionStaff = async (e) => {
    e.preventDefault();
    try {
      const res = await fetch('/api/users', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(staffForm)
      });
      if (res.ok) {
        setShowProvisionModal(false);
        setStaffForm({ name: '', email: '', role: 'Recruiter (Internal Staff)', department: 'Recruitment Operations' });
        checkSession();
      }
    } catch (e) {
      console.error(e);
    }
  };

  // Bank Reconciliation csv parser simulation
  const handleBankReconcile = () => {
    setReconciling(true);
    setUnmatchedTransactions([]);
    setReconReport(null);

    setTimeout(() => {
      // Simulate comparing transaction ledger rows
      const unmatched = [
        { date: '2026-07-10', ref: 'IMPS-60901', desc: 'LOJ-PAY-2026-55801 Payout', amount: 3150, status: 'Matched UTR' },
        { date: '2026-07-12', ref: 'UPI-77112002', desc: 'Sourcing Bonus Recruiter MS Dhoni', amount: 5000, status: 'No matching invoice' }
      ];
      setUnmatchedTransactions(unmatched);
      setReconReport({
        totalCompared: payouts.length + 3,
        matched: payouts.filter(p => p.status === 'Paid').length + 2,
        failed: 1,
        surplus: 0
      });
      setReconciling(false);
    }, 1500);
  };

  // Custom command palette action router
  const handleCommandExecute = (action) => {
    setShowCommandPalette(false);
    setCommandPaletteQuery('');
    
    if (action.startsWith('route:')) {
      setActiveTab(action.split(':')[1]);
    } else if (action.startsWith('view:')) {
      const candidateId = action.split(':')[1];
      const cand = candidates.find(c => c.id === candidateId);
      if (cand) setSelectedCandidate(cand);
    } else if (action === 'action:hydrate') {
      handleHydrateData();
    } else if (action === 'action:addcandidate') {
      setShowAddCandidate(true);
    } else if (action === 'action:logout') {
      handleLogout();
    }
  };

  // Filtering for Command Palette spotlight search
  const getCommandPaletteResults = () => {
    if (!commandPaletteQuery) return [];
    
    const results = [];
    const query = commandPaletteQuery.toLowerCase().trim();

    // 1. Match Candidate unique IDs or names
    candidates.forEach(c => {
      if (c.id.toLowerCase().includes(query) || c.name.toLowerCase().includes(query)) {
        results.push({
          title: `Candidate: ${c.name} (${c.id})`,
          desc: `Current Stage: ${c.status} | Recruiter: ${c.recruiterName}`,
          action: `view:${c.id}`
        });
      }
    });

    // 2. Match Staff IDs or names
    allUsers.forEach(u => {
      if (u.id.toLowerCase().includes(query) || u.name.toLowerCase().includes(query)) {
        results.push({
          title: `Staff Profile: ${u.name} (${u.id})`,
          desc: `Role: ${u.role} | Department: ${u.department}`,
          action: `route:${u.role === 'Freelancer' ? 'Partner Portal' : u.role === 'Finance' ? 'Accounting Ledger' : 'Dashboard'}`
        });
      }
    });

    // 3. Match Client Companies
    clients.forEach(cl => {
      if (cl.id.toLowerCase().includes(query) || cl.name.toLowerCase().includes(query)) {
        results.push({
          title: `Client Profile: ${cl.name} (${cl.id})`,
          desc: `Active openings: ${cl.openingsCount} | Balance: ₹${cl.invoiceBalance}`,
          action: `route:CRM & Jobs`
        });
      }
    });

    // 4. Default quick shortcuts
    if ('add candidate'.includes(query)) {
      results.push({ title: 'Quick Action: Add Candidate Manually', desc: 'Open candidate creation form modal', action: 'action:addcandidate' });
    }
    if ('database hydrate seed'.includes(query)) {
      results.push({ title: 'Developer Tool: Hydrate Database Seeds', desc: 'Resets and populates 31 tracking profiles', action: 'action:hydrate' });
    }
    if ('logout sign out'.includes(query)) {
      results.push({ title: 'Session: Sign Out', desc: 'Close current mock session', action: 'action:logout' });
    }

    return results.slice(0, 8);
  };

  if (authLoading) {
    return (
      <div className="flex h-screen w-screen items-center justify-center bg-[#F5F7FB]">
        <div className="flex flex-col items-center gap-4">
          <Loader2 className="h-10 w-10 animate-spin text-[#1E73FF]" />
          <p className="text-xs font-semibold text-gray-400">Locking authentication frameworks...</p>
        </div>
      </div>
    );
  }

  // --- RENDER LOGIN GATEWAY ---
  if (!currentUser) {
    return (
      <div className="min-h-screen bg-[#F5F7FB] flex flex-col justify-center items-center px-4 relative overflow-hidden">
        {/* Abstract background grids */}
        <div className="absolute inset-0 bg-[linear-gradient(to_right,#0A1F5C0A_1px,transparent_1px),linear-gradient(to_bottom,#0A1F5C0A_1px,transparent_1px)] bg-[size:4rem_4rem] [mask-image:radial-gradient(ellipse_60%_50%_at_50%_50%,#000_70%,transparent_100%)]"></div>
        
        <div className="w-full max-w-lg bg-white p-8 rounded-3xl border border-gray-100 shadow-xl relative z-10 flex flex-col items-center space-y-8 animate-in fade-in-50 slide-in-from-bottom-12 duration-500">
          <div className="flex flex-col items-center text-center space-y-2">
            <Logo showText={true} symbolSize="h-16" className="scale-105" />
            <p className="text-xs text-gray-400 font-medium max-w-sm mt-4">
              Enterprise Recruitment Operations & Collaborative Partner Network talensphere.
            </p>
          </div>

          {/* Hydrate Demo Action */}
          <div className="w-full bg-[#ebf3ff]/50 border border-blue-50 p-4 rounded-2xl flex items-center justify-between gap-4">
            <div className="flex items-start gap-3">
              <Sparkles className="h-5 w-5 text-[#1E73FF] mt-0.5" />
              <div>
                <h5 className="text-xs font-bold text-[#0A1F5C]">Demo Sandbox Mode</h5>
                <p className="text-[10px] text-gray-500">Hydrate 31 system mock records for testing (Admins, Team Leaders, Recruiters, Partners).</p>
              </div>
            </div>
            <button 
              onClick={handleHydrateData}
              disabled={hydrating}
              className="px-3 py-2 bg-[#1E73FF] hover:bg-[#0A1F5C] text-white text-xs font-bold rounded-xl transition-all flex items-center gap-1.5 whitespace-nowrap"
            >
              {hydrating ? <Loader2 className="h-3 w-3 animate-spin" /> : <RefreshCw className="h-3 w-3" />}
              Hydrate Seeds
            </button>
          </div>

          {/* Role selector authentication buttons */}
          <div className="w-full space-y-4">
            <span className="text-[11px] font-bold text-gray-400 uppercase tracking-widest text-center block">Access Simulated Portals</span>
            
            <div className="grid grid-cols-2 gap-3">
              <button 
                onClick={() => handleLoginUser('LOJ-STAF-2026-0E4B')} // Super Admin
                className="p-3.5 rounded-2xl bg-[#F5F7FB] border border-gray-100 hover:border-[#0A1F5C] hover:bg-white transition-all text-left flex items-start gap-2.5 group"
              >
                <Shield className="h-5 w-5 text-[#0A1F5C] group-hover:scale-110 transition-transform mt-0.5" />
                <div>
                  <h6 className="text-xs font-bold text-[#0A1F5C]">Super Admin</h6>
                  <span className="text-[9px] text-gray-400">Enterprise Control</span>
                </div>
              </button>

              <button 
                onClick={() => handleLoginUser('LOJ-STAF-2026-0E5A')} // Team Leader
                className="p-3.5 rounded-2xl bg-[#F5F7FB] border border-gray-100 hover:border-[#1E73FF] hover:bg-white transition-all text-left flex items-start gap-2.5 group"
              >
                <Users className="h-5 w-5 text-indigo-500 group-hover:scale-110 transition-transform mt-0.5" />
                <div>
                  <h6 className="text-xs font-bold text-[#0A1F5C]">Team Leader</h6>
                  <span className="text-[9px] text-gray-400">Ops Review & TL HUD</span>
                </div>
              </button>

              <button 
                onClick={() => handleLoginUser('LOJ-STAF-2026-0E6A')} // Recruiter
                className="p-3.5 rounded-2xl bg-[#F5F7FB] border border-gray-100 hover:border-[#1E73FF] hover:bg-white transition-all text-left flex items-start gap-2.5 group"
              >
                <UserCheck className="h-5 w-5 text-emerald-500 group-hover:scale-110 transition-transform mt-0.5" />
                <div>
                  <h6 className="text-xs font-bold text-[#0A1F5C]">Staff Recruiter</h6>
                  <span className="text-[9px] text-gray-400">High Volume Ingestion</span>
                </div>
              </button>

              <button 
                onClick={() => handleLoginUser('LOJ-PART-2026-0001')} // Freelancer Partner
                className="p-3.5 rounded-2xl bg-[#F5F7FB] border border-gray-100 hover:border-[#1E73FF] hover:bg-white transition-all text-left flex items-start gap-2.5 group"
              >
                <Award className="h-5 w-5 text-rose-500 group-hover:scale-110 transition-transform mt-0.5" />
                <div>
                  <h6 className="text-xs font-bold text-[#0A1F5C]">Sourcing Partner</h6>
                  <span className="text-[9px] text-gray-400">Partner Vault & Rank</span>
                </div>
              </button>
            </div>
          </div>
        </div>

        {/* Outer identity layout */}
        <footer className="absolute bottom-6 text-[10px] text-gray-400 text-center select-none space-y-1">
          <p>Product of: <span className="font-semibold text-[#0A1F5C]">LOJ Placement Services Private Limited</span></p>
          <p>Created by: <span className="font-semibold text-[#0A1F5C]">Craact Technologies</span></p>
        </footer>
      </div>
    );
  }

  // --- RENDER REGISTERED APP SHELL ---
  return (
    <div className="min-h-screen bg-white text-[#090d16] flex flex-col relative">
      
      {/* Cmd+K Spotlight overlay */}
      <AnimatePresence>
        {showCommandPalette && (
          <div className="fixed inset-0 z-50 bg-black/40 backdrop-blur-sm flex items-start justify-center pt-24 px-4">
            <motion.div 
              initial={{ scale: 0.95, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.95, opacity: 0 }}
              ref={commandPaletteRef}
              className="w-full max-w-xl bg-white border border-gray-100 rounded-2xl shadow-2xl overflow-hidden flex flex-col"
            >
              <div className="flex items-center gap-3 px-4 py-3 border-b border-gray-100">
                <Search className="h-5 w-5 text-[#1E73FF]" />
                <input 
                  type="text" 
                  autoFocus
                  placeholder="Spotlight search: Type LOJ-STAF-, LOJ-CAN-, LOJ-CLI- or quick actions..."
                  value={commandPaletteQuery}
                  onChange={(e) => setCommandPaletteQuery(e.target.value)}
                  className="flex-1 bg-transparent text-sm text-gray-800 border-none outline-none focus:ring-0 placeholder-gray-400"
                />
                <span className="text-[10px] bg-slate-100 text-gray-500 font-bold px-1.5 py-0.5 rounded uppercase">Esc</span>
              </div>

              {/* Command results list */}
              <div className="max-h-[300px] overflow-y-auto p-2">
                {getCommandPaletteResults().map((res, idx) => (
                  <button 
                    key={idx}
                    onClick={() => handleCommandExecute(res.action)}
                    className="w-full text-left p-3 hover:bg-[#F5F7FB] rounded-xl flex items-center justify-between group transition-colors"
                  >
                    <div>
                      <h6 className="text-xs font-bold text-[#0A1F5C] group-hover:text-[#1E73FF] transition-colors">{res.title}</h6>
                      <p className="text-[10px] text-gray-400 mt-0.5">{res.desc}</p>
                    </div>
                    <ArrowRight className="h-4 w-4 text-gray-300 opacity-0 group-hover:opacity-100 group-hover:translate-x-1 transition-all" />
                  </button>
                ))}
                {commandPaletteQuery && getCommandPaletteResults().length === 0 && (
                  <p className="text-xs text-gray-400 text-center py-6">No matching candidates, staff, or commands found.</p>
                )}
                {!commandPaletteQuery && (
                  <div className="p-4 space-y-2">
                    <span className="text-[9px] font-bold text-gray-400 uppercase tracking-widest block">Quick Suggestions</span>
                    <div className="grid grid-cols-2 gap-2 text-left">
                      <button onClick={() => setCommandPaletteQuery('LOJ-CAND-')} className="p-2 border border-gray-50 hover:bg-[#F5F7FB] text-xs font-bold rounded-lg text-gray-600 flex items-center gap-1.5">
                        <User className="h-3.5 w-3.5" /> Candidates Search
                      </button>
                      <button onClick={() => setCommandPaletteQuery('LOJ-STAF-')} className="p-2 border border-gray-50 hover:bg-[#F5F7FB] text-xs font-bold rounded-lg text-gray-600 flex items-center gap-1.5">
                        <Shield className="h-3.5 w-3.5" /> Staff Search
                      </button>
                    </div>
                  </div>
                )}
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>

      {/* Outer Shell Navbar */}
      <header className="sticky top-0 z-40 w-full border-b border-gray-100 bg-white/80 backdrop-blur-md">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between">
          <div className="flex items-center gap-8">
            <Logo showText={true} symbolSize="h-8" />
            
            {/* Decoupled Tab Switchers based on dynamic role permissions */}
            <nav className="hidden lg:flex space-x-1">
              {currentUser.role === 'Super Admin' && (
                <button 
                  onClick={() => setActiveTab('Dashboard')}
                  className={`px-3 py-2 text-xs font-bold rounded-xl transition-colors ${activeTab === 'Dashboard' ? 'bg-[#F5F7FB] text-[#0A1F5C]' : 'text-gray-500 hover:text-gray-900 hover:bg-gray-50'}`}
                >
                  Super Admin HUD
                </button>
              )}
              {currentUser.role === 'Team Leader' && (
                <button 
                  onClick={() => setActiveTab('TL Workspace')}
                  className={`px-3 py-2 text-xs font-bold rounded-xl transition-colors ${activeTab === 'TL Workspace' ? 'bg-[#F5F7FB] text-[#0A1F5C]' : 'text-gray-500 hover:text-gray-900 hover:bg-gray-50'}`}
                >
                  TL HUD
                </button>
              )}
              {currentUser.role === 'Recruiter (Internal Staff)' && (
                <button 
                  onClick={() => setActiveTab('Recruiter Console')}
                  className={`px-3 py-2 text-xs font-bold rounded-xl transition-colors ${activeTab === 'Recruiter Console' ? 'bg-[#F5F7FB] text-[#0A1F5C]' : 'text-gray-500 hover:text-gray-900 hover:bg-gray-50'}`}
                >
                  Recruiter HUD
                </button>
              )}
              {currentUser.role === 'Freelancer' && (
                <button 
                  onClick={() => setActiveTab('Partner Portal')}
                  className={`px-3 py-2 text-xs font-bold rounded-xl transition-colors ${activeTab === 'Partner Portal' ? 'bg-[#F5F7FB] text-[#0A1F5C]' : 'text-gray-500 hover:text-gray-900 hover:bg-gray-50'}`}
                >
                  Partner Portal
                </button>
              )}
              {currentUser.role === 'Finance' && (
                <button 
                  onClick={() => setActiveTab('Accounting Ledger')}
                  className={`px-3 py-2 text-xs font-bold rounded-xl transition-colors ${activeTab === 'Accounting Ledger' ? 'bg-[#F5F7FB] text-[#0A1F5C]' : 'text-gray-500 hover:text-gray-900 hover:bg-gray-50'}`}
                >
                  Finance HUD
                </button>
              )}
              
              {/* Common sections accessible by permissions */}
              {checkPerm('canViewCandidates') && currentUser.role !== 'Freelancer' && (
                <button 
                  onClick={() => setActiveTab('Candidates Database')}
                  className={`px-3 py-2 text-xs font-bold rounded-xl transition-colors ${activeTab === 'Candidates Database' ? 'bg-[#F5F7FB] text-[#0A1F5C]' : 'text-gray-500 hover:text-gray-900 hover:bg-gray-50'}`}
                >
                  Candidates CRM
                </button>
              )}
              {currentUser.role !== 'Freelancer' && (
                <button 
                  onClick={() => setActiveTab('CRM & Jobs')}
                  className={`px-3 py-2 text-xs font-bold rounded-xl transition-colors ${activeTab === 'CRM & Jobs' ? 'bg-[#F5F7FB] text-[#0A1F5C]' : 'text-gray-500 hover:text-gray-900 hover:bg-gray-50'}`}
                >
                  Client CRM
                </button>
              )}
            </nav>
          </div>

          <div className="flex items-center gap-4">
            {/* Privacy Mode Toggle (Enterprise SaaS Overhaul) */}
            <button 
              onClick={togglePrivacyMode}
              className={`flex items-center gap-1.5 px-3 py-1.5 rounded-xl border text-[10px] font-bold transition-all ${
                privacyMode 
                  ? 'bg-rose-50 border-rose-100 text-rose-600 shadow-xs' 
                  : 'bg-white border-gray-100 text-gray-400 hover:text-gray-900 hover:border-gray-300'
              }`}
              title="Toggle Privacy Data Masking"
            >
              <Lock className="h-3.5 w-3.5" />
              <span>{privacyMode ? 'Privacy: Active' : 'Privacy Mode'}</span>
            </button>

            {/* Cmd+K trigger hints */}
            <button 
              onClick={() => setShowCommandPalette(true)}
              className="hidden md:flex items-center gap-2 px-3 py-1.5 bg-[#F5F7FB] border border-gray-100 rounded-xl hover:border-gray-300 transition-colors"
            >
              <Search className="h-3.5 w-3.5 text-gray-400" />
              <span className="text-[10px] text-gray-400 font-semibold font-mono">Cmd + K</span>
            </button>

            {/* Profile widget */}
            <div className="flex items-center gap-3 pl-4 border-l border-gray-100">
              <DefaultAvatar name={currentUser.name} />
              <div className="hidden md:flex flex-col">
                <span className="text-xs font-bold text-[#0A1F5C] leading-none">{renderPrivacyText(currentUser.name, 'name')}</span>
                <span className="text-[9px] text-gray-400 mt-1 uppercase tracking-wider">{currentUser.role}</span>
              </div>
              <button 
                onClick={handleLogout}
                className="p-1.5 hover:bg-rose-50 text-gray-400 hover:text-rose-500 rounded-lg transition-colors ml-2"
                title="Sign out of simulated session"
              >
                <LogOut className="h-4 w-4" />
              </button>
            </div>
          </div>
        </div>
      </header>

      {/* Main canvas space */}
      <main className="flex-1 max-w-7xl w-full mx-auto px-4 sm:px-6 lg:px-8 py-8">
        
        {dataLoading && (
          <div className="flex items-center justify-center p-6 bg-[#F5F7FB] rounded-2xl mb-6">
            <Loader2 className="h-5 w-5 animate-spin text-[#1E73FF] mr-2" />
            <span className="text-xs font-semibold text-gray-500">Syncing RecruitOps ledger networks...</span>
          </div>
        )}

        <AnimatePresence mode="wait">
          
          {/* ========================================================
              PORTAL A: Sourcing Recruitment Partner (Freelancer)
              ======================================================== */}
          {activeTab === 'Partner Portal' && (
            <motion.div 
              key="partner-portal"
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -15 }}
              className="space-y-8"
            >
              {/* Greeting */}
              <div className="flex flex-col md:flex-row items-start md:items-center justify-between gap-4">
                <div>
                  <h2 className="text-2xl font-extrabold text-[#0A1F5C]">Good Morning, {currentUser.name} 👋</h2>
                  <p className="text-xs text-gray-400">Welcome to your consumer-grade Recruitment Partner Workspace.</p>
                </div>
                <div className="flex items-center gap-2 bg-[#F5F7FB] px-4 py-2 rounded-2xl border border-gray-100">
                  <Award className="h-5 w-5 text-amber-500" />
                  <div className="text-left">
                    <span className="text-[9px] text-gray-400 leading-none uppercase tracking-wider block">MOTIVATION TIER</span>
                    <span className="text-xs font-bold text-[#0A1F5C]">{currentUser.gamification?.tier} ({currentUser.gamification?.points} pts)</span>
                  </div>
                </div>
              </div>

              {/* HUD KPIs */}
              <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
                <div className="bg-[#F5F7FB] p-5 rounded-2xl border border-gray-100 hover:shadow-md transition-all">
                  <div className="flex justify-between items-center text-gray-400 mb-2">
                    <Briefcase className="h-5 w-5 text-[#1E73FF]" />
                    <span className="text-[10px] bg-blue-50 text-[#1E73FF] px-2 py-0.5 rounded-full font-bold">Market</span>
                  </div>
                  <h3 className="text-xl font-extrabold text-[#0A1F5C]">{jobOrders.length}</h3>
                  <p className="text-[10px] text-gray-500 font-semibold uppercase tracking-wider">Jobs Available</p>
                </div>

                <div className="bg-[#F5F7FB] p-5 rounded-2xl border border-gray-100 hover:shadow-md transition-all">
                  <div className="flex justify-between items-center text-gray-400 mb-2">
                    <TrendingUp className="h-5 w-5 text-indigo-500" />
                    <span className="text-[10px] bg-indigo-50 text-indigo-600 px-2 py-0.5 rounded-full font-bold">Submissions</span>
                  </div>
                  <h3 className="text-xl font-extrabold text-[#0A1F5C]">{candidates.length}</h3>
                  <p className="text-[10px] text-gray-500 font-semibold uppercase tracking-wider">Submitted Total</p>
                </div>

                <div className="bg-[#F5F7FB] p-5 rounded-2xl border border-gray-100 hover:shadow-md transition-all">
                  <div className="flex justify-between items-center text-gray-400 mb-2">
                    <DollarSign className="h-5 w-5 text-emerald-500" />
                    <span className="text-[10px] bg-emerald-50 text-emerald-600 px-2 py-0.5 rounded-full font-bold">Pending</span>
                  </div>
                  <h3 className="text-xl font-extrabold text-[#0A1F5C]">₹{(currentUser.metrics?.pendingCommissions || 0).toLocaleString('en-IN')}</h3>
                  <p className="text-[10px] text-gray-500 font-semibold uppercase tracking-wider">Pending Payouts</p>
                </div>

                <div className="bg-[#F5F7FB] p-5 rounded-2xl border border-gray-100 hover:shadow-md transition-all">
                  <div className="flex justify-between items-center text-gray-400 mb-2">
                    <Award className="h-5 w-5 text-rose-500" />
                    <span className="text-[10px] bg-rose-50 text-rose-600 px-2 py-0.5 rounded-full font-bold">Lifetime</span>
                  </div>
                  <h3 className="text-xl font-extrabold text-[#0A1F5C]">₹{(currentUser.metrics?.lifetimeEarnings || 0).toLocaleString('en-IN')}</h3>
                  <p className="text-[10px] text-gray-500 font-semibold uppercase tracking-wider">Total Earned</p>
                </div>
              </div>

              {/* Core Layout: Left Partner Workspace, Right Onboarding Profile & E-Sign */}
              <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
                
                {/* Marketplace & Submissions */}
                <div className="lg:col-span-2 space-y-8">
                  {/* Job Marketplace */}
                  <div className="bg-white p-6 rounded-3xl border border-gray-100 shadow-sm space-y-6">
                    <div className="flex justify-between items-center border-b border-gray-50 pb-4">
                      <div>
                        <h4 className="font-extrabold text-[#0A1F5C] text-md">Unified Jobs Marketplace</h4>
                        <p className="text-[11px] text-gray-400">Select active jobs to submit parsed resume profiles in under 30 seconds</p>
                      </div>
                      <select 
                        value={jobsFilter} 
                        onChange={(e) => setJobsFilter(e.target.value)}
                        className="text-xs bg-[#F5F7FB] border-none rounded-xl px-3 py-2 outline-none cursor-pointer"
                      >
                        <option value="All">All Sectors</option>
                        <option value="IT">IT Hiring</option>
                        <option value="Healthcare">Healthcare</option>
                        <option value="Insurance">Insurance</option>
                      </select>
                    </div>

                    <div className="space-y-4 max-h-[350px] overflow-y-auto pr-1">
                      {jobOrders.filter(j => jobsFilter === 'All' || j.department === jobsFilter).map(job => (
                        <div key={job.id} className="p-4 rounded-2xl border border-gray-100 hover:shadow-md transition-shadow flex items-center justify-between gap-4">
                          <div className="space-y-1">
                            <span className="text-[9px] bg-blue-50 text-[#1E73FF] px-2 py-0.5 rounded-full font-extrabold">{job.department}</span>
                            <h5 className="font-bold text-xs text-[#0A1F5C] mt-1">{job.position}</h5>
                            <p className="text-[10px] text-gray-400 font-medium">Experience: {job.experienceRequired} • Notice: {job.salaryBracket}</p>
                          </div>
                          
                          <div className="text-right space-y-2">
                            <span className="text-emerald-600 font-bold text-xs block">Est: ₹5,000 Payout</span>
                            <button 
                              onClick={() => {
                                const txt = prompt("Simulate dropping resume file contents here (AI parser hydration tests):", `Resume: Neha, email: neha@demo.com, phone: +919922001122, Current Company: Wipro, Experience: 4 years`);
                                if (txt) handleIngestResume(txt);
                              }}
                              className="px-3 py-1.5 bg-[#0A1F5C] hover:bg-[#1E73FF] text-white text-[10px] font-bold rounded-xl transition-colors"
                            >
                              Submit Candidate
                            </button>
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>

                  {/* Submission History pipeline */}
                  <div className="bg-white p-6 rounded-3xl border border-gray-100 shadow-sm space-y-4">
                    <h4 className="font-extrabold text-[#0A1F5C] text-md">Your Sourced Placements Pipeline</h4>
                    
                    <div className="space-y-3">
                      {candidates.map(cand => (
                        <div key={cand.id} className="p-3 border border-gray-50 rounded-xl hover:bg-gray-50/50 transition-colors flex justify-between items-center text-xs">
                          <div>
                            <h6 className="font-bold text-[#0A1F5C]">{cand.name}</h6>
                            <span className="text-[10px] text-gray-400">{cand.currentCompany} • {cand.id}</span>
                          </div>
                          <div className="flex items-center gap-3">
                            <span className="px-2.5 py-0.5 rounded-full text-[9px] font-bold uppercase bg-blue-50 text-[#1E73FF]">
                              {cand.status}
                            </span>
                            <button 
                              onClick={() => setSelectedCandidate(cand)}
                              className="text-[9px] text-[#0A1F5C] hover:underline font-bold"
                            >
                              Details
                            </button>
                          </div>
                        </div>
                      ))}
                      {candidates.length === 0 && (
                        <p className="text-xs text-gray-400 text-center py-6">Submit candidate resumes in the marketplace to populate your pipeline.</p>
                      )}
                    </div>
                  </div>
                </div>

                {/* Right Column Onboarding, Verification & Agreements */}
                <div className="space-y-6">
                  
                  {/* Digital Signature & E-Sign Status */}
                  <div className="bg-white p-6 rounded-3xl border border-gray-100 shadow-sm space-y-4">
                    <h4 className="font-extrabold text-[#0A1F5C] text-sm">Agreement Vault (E-Sign)</h4>
                    
                    <div className="space-y-3">
                      <div className="flex items-center justify-between text-xs py-2 border-b border-gray-50">
                        <span className="font-medium">Mutual Non-Disclosure Agreement (NDA)</span>
                        <div className="flex items-center gap-1.5">
                          <input 
                            type="checkbox" 
                            checked={ndaAccepted} 
                            onChange={(e) => setNdaAccepted(e.target.checked)} 
                            className="rounded text-[#1E73FF]"
                          />
                          <span className={`text-[10px] font-bold ${ndaAccepted ? 'text-emerald-600' : 'text-amber-500'}`}>
                            {ndaAccepted ? 'Signed' : 'Pending'}
                          </span>
                        </div>
                      </div>

                      <div className="flex items-center justify-between text-xs py-2 border-b border-gray-50">
                        <span className="font-medium">Recruiter Code of Conduct & Ethics</span>
                        <div className="flex items-center gap-1.5">
                          <input 
                            type="checkbox" 
                            checked={cocAccepted} 
                            onChange={(e) => setCocAccepted(e.target.checked)} 
                            className="rounded text-[#1E73FF]"
                          />
                          <span className={`text-[10px] font-bold ${cocAccepted ? 'text-emerald-600' : 'text-amber-500'}`}>
                            {cocAccepted ? 'Signed' : 'Pending'}
                          </span>
                        </div>
                      </div>
                    </div>
                  </div>

                  {/* Onboarding vault form (father name, Dob Emergency, KYC etc) */}
                  <form onSubmit={handleOnboardingSubmit} className="bg-white p-6 rounded-3xl border border-gray-100 shadow-sm space-y-4">
                    <h4 className="font-extrabold text-[#0A1F5C] text-sm">Partner Credentials & KYC Vault</h4>
                    
                    <div className="space-y-3 text-xs max-h-[300px] overflow-y-auto pr-1">
                      <div>
                        <label className="text-[10px] text-gray-400 font-bold block uppercase">Father's Name</label>
                        <input 
                          type="text" 
                          value={partnerProfile.fathersName} 
                          onChange={(e) => setPartnerProfile({...partnerProfile, fathersName: e.target.value})}
                          className="w-full px-3 py-1.5 mt-1 border border-gray-100 rounded-xl outline-none focus:border-[#1E73FF]"
                        />
                      </div>
                      <div className="grid grid-cols-2 gap-2">
                        <div>
                          <label className="text-[10px] text-gray-400 font-bold block uppercase">DOB</label>
                          <input 
                            type="date" 
                            value={partnerProfile.DOB} 
                            onChange={(e) => setPartnerProfile({...partnerProfile, DOB: e.target.value})}
                            className="w-full px-3 py-1.5 mt-1 border border-gray-100 rounded-xl outline-none"
                          />
                        </div>
                        <div>
                          <label className="text-[10px] text-gray-400 font-bold block uppercase">Blood Group</label>
                          <select 
                            value={partnerProfile.bloodGroup} 
                            onChange={(e) => setPartnerProfile({...partnerProfile, bloodGroup: e.target.value})}
                            className="w-full px-3 py-1.5 mt-1 border border-gray-100 bg-white rounded-xl outline-none"
                          >
                            <option value="A+">A+</option>
                            <option value="B+">B+</option>
                            <option value="O+">O+</option>
                            <option value="AB-">AB-</option>
                          </select>
                        </div>
                      </div>

                      <div className="border-t border-gray-50 pt-2">
                        <span className="text-[10px] font-bold text-[#0A1F5C] uppercase block mb-1">Bank Accounting Details</span>
                        <div className="space-y-2">
                          <input 
                            type="text" 
                            placeholder="Account Holder" 
                            value={partnerProfile.accountHolder} 
                            onChange={(e) => setPartnerProfile({...partnerProfile, accountHolder: e.target.value})}
                            className="w-full px-3 py-1.5 border border-gray-100 rounded-xl outline-none"
                          />
                          <input 
                            type="text" 
                            placeholder="Account Number" 
                            value={partnerProfile.accountNumber} 
                            onChange={(e) => setPartnerProfile({...partnerProfile, accountNumber: e.target.value})}
                            className="w-full px-3 py-1.5 border border-gray-100 rounded-xl outline-none"
                          />
                          <input 
                            type="text" 
                            placeholder="IFSC Code" 
                            value={partnerProfile.ifsc} 
                            onChange={(e) => setPartnerProfile({...partnerProfile, ifsc: e.target.value})}
                            className="w-full px-3 py-1.5 border border-gray-100 rounded-xl outline-none"
                          />
                        </div>
                      </div>

                      <div className="border-t border-gray-50 pt-2">
                        <span className="text-[10px] font-bold text-[#0A1F5C] uppercase block mb-1">KYC Digital Identity</span>
                        <div className="space-y-2">
                          <input 
                            type="text" 
                            placeholder="Aadhaar ID Number" 
                            value={partnerProfile.aadhaar} 
                            onChange={(e) => setPartnerProfile({...partnerProfile, aadhaar: e.target.value})}
                            className="w-full px-3 py-1.5 border border-gray-100 rounded-xl outline-none"
                          />
                          <input 
                            type="text" 
                            placeholder="PAN ID Number" 
                            value={partnerProfile.pan} 
                            onChange={(e) => setPartnerProfile({...partnerProfile, pan: e.target.value})}
                            className="w-full px-3 py-1.5 border border-gray-100 rounded-xl outline-none"
                          />
                        </div>
                      </div>
                    </div>

                    <button 
                      type="submit"
                      className="w-full py-2 bg-[#0A1F5C] hover:bg-[#1E73FF] text-white text-xs font-bold rounded-xl transition-colors"
                    >
                      Save Vault Profile
                    </button>
                  </form>
                </div>
              </div>
            </motion.div>
          )}

          {/* ========================================================
              PORTAL B: Internal Recruiter (Operational Console)
              ======================================================== */}
          {activeTab === 'Recruiter Console' && (
            <motion.div 
              key="recruiter-console"
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -15 }}
              className="space-y-8"
            >
              {/* Daily metrics HUD */}
              <div className="flex flex-col md:flex-row justify-between items-start md:items-center p-6 bg-[#F5F7FB] border border-gray-100 rounded-3xl gap-4">
                <div>
                  <h3 className="text-xl font-extrabold text-[#0A1F5C]">Operational Recruiting Command</h3>
                  <p className="text-xs text-gray-400">High speed candidate templates formatting and audio call logging queue</p>
                </div>

                <div className="flex gap-8 text-xs font-bold">
                  <div>
                    <span className="text-[10px] text-gray-400 block uppercase font-bold">Calls Logged</span>
                    <span className="text-[#0A1F5C] text-lg">{callsCount}</span>
                  </div>
                  <div>
                    <span className="text-[10px] text-gray-400 block uppercase font-bold">Daily Hires Goal</span>
                    <div className="flex items-center gap-2 mt-1">
                      <div className="w-24 bg-gray-200 h-2 rounded-full overflow-hidden">
                        <div className="bg-[#1E73FF] h-full" style={{ width: '40%' }}></div>
                      </div>
                      <span>4/10</span>
                    </div>
                  </div>
                </div>
              </div>

              <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
                
                {/* Isolated formatting staging queue */}
                <div className="lg:col-span-2 bg-white p-6 rounded-3xl border border-gray-100 shadow-sm space-y-4">
                  <h4 className="font-extrabold text-[#0A1F5C] text-md">Resume Formatting Sandbox Queue</h4>
                  <p className="text-[11px] text-gray-400">Format candidate templates and standardize resumes before client submission</p>
                  
                  <div className="space-y-4 max-h-[350px] overflow-y-auto pr-1">
                    {resumeFormattingQueue.map(cand => (
                      <div key={cand.id} className="p-4 border border-gray-50 rounded-2xl space-y-3">
                        <div className="flex justify-between items-center">
                          <div>
                            <h5 className="font-bold text-xs text-[#0A1F5C]">{cand.name}</h5>
                            <span className="text-[9px] text-gray-400">ID: {cand.id} • Experience: {cand.experience} Yrs</span>
                          </div>
                          <span className="text-[10px] bg-slate-100 px-2 py-0.5 rounded font-bold">{cand.status}</span>
                        </div>

                        <div className="flex gap-2">
                          <button 
                            onClick={() => {
                              alert(`Formatting standard template for candidate ${cand.name}... Ready for client submission!`);
                              handleUpdateCandidateStatus(cand.id, 'Resume Improved');
                              setResumeFormattingQueue(prev => prev.filter(c => c.id !== cand.id));
                            }}
                            className="px-3 py-1.5 bg-[#0A1F5C] text-white hover:bg-[#1E73FF] text-[10px] font-bold rounded-xl transition-colors"
                          >
                            Standardize Resume Template
                          </button>
                        </div>
                      </div>
                    ))}
                    {resumeFormattingQueue.length === 0 && (
                      <p className="text-xs text-gray-400 text-center py-8">Formatting queue cleared. Standardized templates are sent to client pipelines.</p>
                    )}
                  </div>
                </div>

                {/* Call recorder players log */}
                <div className="bg-white p-6 rounded-3xl border border-gray-100 shadow-sm space-y-6">
                  <h4 className="font-extrabold text-[#0A1F5C] text-sm">Dummy Call Recording Logs</h4>
                  
                  <div className="space-y-4">
                    <div className="p-3 border border-gray-50 rounded-xl space-y-2">
                      <div className="flex justify-between text-xs">
                        <span className="font-bold">Candidate: Sneha Rao</span>
                        <span className="text-gray-400">Duration: 2m 14s</span>
                      </div>
                      
                      {/* Audio bar simulation */}
                      <div className="bg-[#F5F7FB] p-2 rounded-xl flex items-center justify-between gap-3">
                        <button 
                          onClick={() => setPlayingAudioId(playingAudioId === 1 ? null : 1)}
                          className="p-1 bg-[#0A1F5C] text-white rounded-lg"
                        >
                          {playingAudioId === 1 ? <Pause className="h-3 w-3" /> : <Play className="h-3 w-3" />}
                        </button>
                        <div className="flex-1 bg-gray-200 h-1.5 rounded-full overflow-hidden relative">
                          {playingAudioId === 1 && (
                            <motion.div 
                              initial={{ width: '0%' }}
                              animate={{ width: '100%' }}
                              transition={{ duration: 134, ease: 'linear' }}
                              className="bg-[#1E73FF] h-full"
                            />
                          )}
                        </div>
                        <span className="text-[9px] font-mono text-gray-500">00:04</span>
                      </div>

                      <div className="space-y-1">
                        <textarea 
                          rows={2} 
                          placeholder="Log outreach discussion notes..."
                          value={callNotes}
                          onChange={(e) => setCallNotes(e.target.value)}
                          className="w-full p-2 border border-gray-100 rounded-lg text-[10px] focus:outline-none"
                        />
                        <button 
                          onClick={() => {
                            if (callNotes) {
                              setCallsCount(prev => prev + 1);
                              setCallNotes('');
                              alert('Outreach logs written successfully!');
                            }
                          }}
                          className="w-full py-1 bg-[#1E73FF] hover:bg-[#0A1F5C] text-white text-[9px] font-bold rounded-lg transition-colors"
                        >
                          Submit Log Entry
                        </button>
                      </div>
                    </div>
                  </div>
                </div>

              </div>
            </motion.div>
          )}

          {/* ========================================================
              PORTAL C: Team Leader (Management Workspace)
              ======================================================== */}
          {activeTab === 'TL Workspace' && (
            <motion.div 
              key="tl-portal"
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -15 }}
              className="space-y-8"
            >
              {/* Recruiter metric tracking lists */}
              <div className="bg-white p-6 rounded-3xl border border-gray-100 shadow-sm space-y-6">
                <h4 className="font-extrabold text-[#0A1F5C] text-md">Recruiter Activity Monitors</h4>
                <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                  {allUsers.filter(u => u.role === 'Recruiter (Internal Staff)').map(u => (
                    <div key={u.id} className="p-4 rounded-2xl border border-gray-100 space-y-3">
                      <div className="flex items-center gap-3">
                        <img src={u.photo} className="h-10 w-10 rounded-full object-cover" />
                        <div>
                          <h6 className="font-bold text-xs text-[#0A1F5C]">{u.name}</h6>
                          <span className="text-[10px] text-gray-400">{u.id}</span>
                        </div>
                      </div>

                      <div className="grid grid-cols-2 gap-4 text-xs">
                        <div>
                          <span className="text-[10px] text-gray-400 block font-semibold uppercase">Hires</span>
                          <span className="font-bold text-[#0A1F5C]">{u.metrics?.placements || 0} Placed</span>
                        </div>
                        <div>
                          <span className="text-[10px] text-gray-400 block font-semibold uppercase">Calls Made</span>
                          <span className="font-bold text-gray-800">{u.metrics?.callsMade || 0}</span>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              {/* Submission approvals table */}
              <div className="bg-white p-6 rounded-3xl border border-gray-100 shadow-sm space-y-4">
                <h4 className="font-extrabold text-[#0A1F5C] text-md">Quality Check: Submission Review queue</h4>
                <p className="text-xs text-gray-400 font-medium">Verify submissions and approve resume forwarding to client hiring managers</p>

                <div className="space-y-3">
                  {candidates.filter(c => c.status === 'Submitted').map(c => (
                    <div key={c.id} className="p-3 border border-gray-100 rounded-xl flex justify-between items-center text-xs">
                      <div>
                        <h6 className="font-bold text-[#0A1F5C]">{c.name}</h6>
                        <span className="text-[10px] text-gray-400">Sourced by partner: {c.recruiterName} • Exp: {c.experience} years</span>
                      </div>
                      
                      <div className="flex gap-2">
                        <button 
                          onClick={() => {
                            handleUpdateCandidateStatus(c.id, 'Client Submission Ready');
                            alert(`Candidate submission ${c.name} quality-check passed and approved for forwarding!`);
                          }}
                          className="px-3 py-1 bg-[#0A1F5C] text-white rounded-lg font-bold"
                        >
                          Approve Submission
                        </button>
                        <button 
                          onClick={() => {
                            handleUpdateCandidateStatus(c.id, 'Screening Pending');
                            alert(`Flagged candidate ${c.name} for revision.`);
                          }}
                          className="px-3 py-1 bg-rose-50 text-rose-600 rounded-lg font-bold"
                        >
                          Reject
                        </button>
                      </div>
                    </div>
                  ))}
                  {candidates.filter(c => c.status === 'Submitted').length === 0 && (
                    <p className="text-xs text-gray-400 text-center py-6">All candidate submissions reviewed and approved.</p>
                  )}
                </div>
              </div>
            </motion.div>
          )}

          {/* ========================================================
              PORTAL D: Finance (Isolated Accounting Workspace)
              ======================================================== */}
          {activeTab === 'Accounting Ledger' && (
            <motion.div 
              key="finance-portal"
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -15 }}
              className="grid grid-cols-1 lg:grid-cols-3 gap-8"
            >
              {/* Operations Ledger splits */}
              <div className="lg:col-span-2 bg-white p-6 rounded-3xl border border-gray-100 shadow-sm space-y-6">
                <div className="border-b border-gray-50 pb-4 flex justify-between items-center">
                  <div>
                    <h4 className="font-extrabold text-[#0A1F5C] text-lg">Partner Payout splits & GST/TDS allocations</h4>
                    <p className="text-xs text-gray-400 font-medium">Verify automated tax allocation variables before processing banking transfers</p>
                  </div>
                  <button 
                    onClick={() => {
                      const csv = prompt('Enter mock invoice statement payload:', 'LOJ-PAY-2026-55803, Approved, Paid, UTR889933');
                      if (csv) handleBankReconcile();
                    }}
                    className="px-3 py-1.5 bg-[#0A1F5C] hover:bg-[#1E73FF] text-white text-xs font-bold rounded-xl transition-all"
                  >
                    Reconcile Bank Statement
                  </button>
                </div>

                {/* Ledger splits rows */}
                <div className="space-y-4">
                  {payouts.map(p => (
                    <div key={p.id} className="p-4 border border-gray-100 rounded-2xl space-y-3">
                      <div className="flex justify-between items-center">
                        <div>
                          <h6 className="font-bold text-xs text-[#0A1F5C]">{p.id} • Candidate: {p.candidateName}</h6>
                          <span className="text-[10px] text-gray-400">Recruiter: {p.recruiterName}</span>
                        </div>
                        <span className={`px-2 py-0.5 rounded-full text-[9px] font-bold uppercase ${p.status === 'Paid' ? 'bg-emerald-50 text-emerald-600' : 'bg-amber-50 text-amber-600'}`}>
                          {p.status}
                        </span>
                      </div>

                      {/* GST TDS Splits */}
                      <div className="grid grid-cols-4 gap-2 bg-[#F5F7FB] p-2.5 rounded-xl text-[10px] text-gray-600 font-medium">
                        <div>
                          <span className="block text-gray-400">TDS (10%)</span>
                          <span className="text-rose-500">-₹{p.tds}</span>
                        </div>
                        <div>
                          <span className="block text-gray-400">GST (18%)</span>
                          <span>₹{p.gst}</span>
                        </div>
                        <div>
                          <span className="block text-gray-400">NET TRANSACTION</span>
                          <span className="font-bold text-emerald-600">₹{p.netPayout}</span>
                        </div>
                        <div>
                          <span className="block text-gray-400">PAYOUT RECOGNITION</span>
                          <span className="font-bold text-[#0A1F5C]">{p.status === 'Paid' ? 'Bank Cleared' : 'Pending'}</span>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              {/* Bank reconciliation utility */}
              <div className="bg-white p-6 rounded-3xl border border-gray-100 shadow-sm space-y-6">
                <h4 className="font-extrabold text-[#0A1F5C] text-sm">Automated Bank Reconciliation tool</h4>
                <p className="text-xs text-gray-400">Simulate bank statement matching against active invoice arrays</p>
                
                <div 
                  onClick={handleBankReconcile}
                  className="border-2 border-dashed border-gray-200 hover:border-[#1E73FF] bg-[#F5F7FB] hover:bg-blue-50/20 p-8 rounded-2xl text-center cursor-pointer transition-all"
                >
                  <Landmark className="h-8 w-8 text-[#1E73FF] mx-auto mb-2 animate-pulse" />
                  <span className="text-xs font-bold text-[#0A1F5C] block">Click to Reconcile Dummy Statement</span>
                  <span className="text-[10px] text-gray-400 mt-1 block">ComparesIMPS references with UTR numbers</span>
                </div>

                {reconciling && (
                  <div className="flex items-center justify-center p-3 bg-blue-50 text-[#1E73FF] text-xs font-bold rounded-xl">
                    <Loader2 className="h-4 w-4 animate-spin mr-2" /> Match audits in execution...
                  </div>
                )}

                {reconReport && (
                  <div className="p-4 bg-emerald-50/50 border border-emerald-100 rounded-2xl space-y-3">
                    <h5 className="text-xs font-bold text-emerald-800">Statement Match Report</h5>
                    <div className="grid grid-cols-2 gap-4 text-[10px] text-gray-600">
                      <div>
                        <span>Transactions Compared:</span>
                        <strong className="block text-[#0A1F5C]">{reconReport.totalCompared}</strong>
                      </div>
                      <div>
                        <span>Reconciled Match:</span>
                        <strong className="block text-emerald-600">{reconReport.matched} rows</strong>
                      </div>
                    </div>
                  </div>
                )}

                {unmatchedTransactions.length > 0 && (
                  <div className="space-y-2">
                    <span className="text-[10px] font-bold text-gray-400 uppercase tracking-widest block">Unmatched items found</span>
                    {unmatchedTransactions.map((tx, idx) => (
                      <div key={idx} className="p-2.5 border border-rose-50 bg-rose-50/10 rounded-xl flex justify-between items-center text-[10px]">
                        <div>
                          <p className="font-bold text-[#0A1F5C]">{tx.desc}</p>
                          <span className="text-gray-400">{tx.ref} • {tx.date}</span>
                        </div>
                        <span className="text-rose-500 font-bold">₹{tx.amount}</span>
                      </div>
                    ))}
                  </div>
                )}
              </div>
            </motion.div>
          )}

          {/* ========================================================
              PORTAL E: Super Admin & Admin Dashboard (Mission Control)
              ======================================================== */}
          {activeTab === 'Dashboard' && (
            <motion.div 
              key="admin-dashboard"
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -15 }}
              className="space-y-6"
            >
              {/* Redesigned Stripe-Style Sub-Navigation */}
              <div className="flex items-center gap-2 overflow-x-auto pb-3 border-b border-gray-100 scrollbar-none">
                {[
                  { name: 'Mission Control', icon: Activity },
                  { name: 'Staff Directory', icon: Users },
                  { name: 'Recruitment Partners', icon: UserCheck },
                  { name: 'Client Base', icon: Building2 },
                  { name: 'Job Inventory', icon: Briefcase },
                  { name: 'Payments & Billing', icon: DollarSign },
                  { name: 'Control Center', icon: Settings }
                ].map(tab => {
                  const Icon = tab.icon;
                  const isActive = adminSubTab === tab.name;
                  return (
                    <button
                      key={tab.name}
                      onClick={() => setAdminSubTab(tab.name)}
                      className={`flex items-center gap-2 px-3 py-2 text-xs font-bold rounded-xl whitespace-nowrap transition-all ${
                        isActive 
                          ? 'bg-[#0A1F5C] text-white shadow-sm scale-102' 
                          : 'bg-white text-gray-500 hover:text-gray-900 hover:bg-gray-50 border border-gray-100'
                      }`}
                    >
                      <Icon className="h-4 w-4" />
                      {tab.name}
                    </button>
                  );
                })}
              </div>

              {/* ==================== SUB-TAB 1: MISSION CONTROL ==================== */}
              {adminSubTab === 'Mission Control' && (
                <div className="space-y-8 max-w-[1500px] mx-auto">
                  
                  {/* 1. Morning Greeting Section */}
                  <div className="bg-gradient-to-r from-[#0A1F5C] to-[#1E73FF] p-8 rounded-[28px] text-white shadow-lg relative overflow-hidden group">
                    <div className="absolute inset-0 bg-[radial-gradient(circle_at_top_right,rgba(255,255,255,0.15),transparent)] pointer-events-none" />
                    <div className="relative z-10 space-y-2">
                      <span className="text-[10px] font-extrabold uppercase tracking-widest text-[#1E73FF] bg-white px-2.5 py-1 rounded-full">RecruitOps Command Center</span>
                      <h2 className="text-3xl font-extrabold tracking-tight">Good Morning, {currentUser.name ? currentUser.name.split(' ')[0] : 'Naman'} 👋</h2>
                      <p className="text-sm opacity-90 font-medium max-w-xl">
                        Here is the active pipeline snapshot for Land Of Jobs. Sourcing partners are currently active, and you have {simulatedAlerts.length} urgent alerts requiring immediate review.
                      </p>
                    </div>
                  </div>

                  {/* 2. Today's Focus Grid */}
                  <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
                    {/* Operations Focus List */}
                    <div className="lg:col-span-2 bg-white p-6 rounded-3xl border border-gray-100 shadow-sm space-y-4">
                      <div className="flex justify-between items-center border-b border-gray-50 pb-3">
                        <div>
                          <h4 className="font-extrabold text-[#0A1F5C] text-sm">Today's Focus Queue</h4>
                          <p className="text-[10px] text-gray-400">Essential tasks and pending operational checks due today</p>
                        </div>
                        <span className="px-2.5 py-0.5 bg-[#F5F7FB] text-[10px] font-extrabold text-[#0A1F5C] rounded-lg">
                          {tasks.filter(t => t.status === 'Pending').length} Tasks
                        </span>
                      </div>
                      
                      <div className="space-y-2 max-h-[300px] overflow-y-auto pr-1">
                        {tasks.map((taskItem) => (
                          <div key={taskItem.id} className="p-3 border border-gray-50 bg-[#F5F7FB]/50 rounded-2xl flex justify-between items-center text-xs group hover:bg-[#F5F7FB] transition-all">
                            <div className="flex items-center gap-3">
                              <span className={`h-2 w-2 rounded-full ${taskItem.status === 'Completed' ? 'bg-emerald-500' : 'bg-amber-500 animate-pulse'}`} />
                              <div>
                                <p className="font-bold text-[#0A1F5C]">{taskItem.title}</p>
                                <span className="text-[10px] text-gray-400">Candidate: {renderPrivacyText(taskItem.candidateName, 'name')} • Assigned: {taskItem.assignedTo}</span>
                              </div>
                            </div>
                            <div className="flex items-center gap-2">
                              <span className={`px-2 py-0.5 text-[9px] font-bold rounded-lg ${
                                taskItem.status === 'Completed' 
                                  ? 'bg-emerald-50 text-emerald-600' 
                                  : 'bg-amber-50 text-amber-600'
                              }`}>
                                {taskItem.status}
                              </span>
                              {taskItem.status === 'Pending' && (
                                <button 
                                  onClick={() => {
                                    setTasks(prev => prev.map(t => t.id === taskItem.id ? { ...t, status: 'Completed' } : t));
                                    alert(`Task "${taskItem.title}" marked as Completed.`);
                                  }}
                                  className="opacity-0 group-hover:opacity-100 px-2.5 py-1 bg-[#0A1F5C] text-white text-[9px] font-bold rounded-lg transition-all"
                                >
                                  Complete
                                </button>
                              )}
                            </div>
                          </div>
                        ))}
                      </div>
                    </div>

                    {/* Live System Alerts */}
                    <div className="bg-white p-6 rounded-3xl border border-gray-100 shadow-sm space-y-4">
                      <div className="border-b border-gray-50 pb-3">
                        <h4 className="font-extrabold text-[#0A1F5C] text-sm">Urgent Compliance Overrides</h4>
                        <p className="text-[10px] text-gray-400">Automated candidate stuck or exit alerts</p>
                      </div>

                      <div className="space-y-2 max-h-[300px] overflow-y-auto pr-1">
                        {simulatedAlerts.map(alertItem => (
                          <div key={alertItem.id} className="p-3 border border-rose-50 bg-rose-50/10 rounded-2xl text-[10px] space-y-1.5">
                            <div className="flex items-center gap-1.5 text-rose-600 font-bold">
                              <AlertTriangle className="h-3.5 w-3.5" />
                              <span>{alertItem.type === 'danger' ? 'CRITICAL RISK' : 'COMPLIANCE WARNING'}</span>
                            </div>
                            <p className="text-gray-700 font-semibold leading-relaxed">{renderPrivacyText(alertItem.message, 'company')}</p>
                            <div className="flex gap-2 pt-1">
                              <button 
                                onClick={() => {
                                  setSimulatedAlerts(prev => prev.filter(a => a.id !== alertItem.id));
                                }}
                                className="px-2 py-0.5 bg-rose-50 hover:bg-rose-100 text-rose-600 font-bold rounded-md"
                              >
                                Dismiss
                              </button>
                            </div>
                          </div>
                        ))}
                        {simulatedAlerts.length === 0 && (
                          <p className="text-xs text-gray-400 text-center py-8">Zero active alerts. System is healthy!</p>
                        )}
                      </div>
                    </div>
                  </div>

                  {/* 3. Live Recruitment Connected Pipeline */}
                  <div className="bg-white p-6 rounded-3xl border border-gray-100 shadow-sm space-y-4">
                    <div>
                      <h4 className="font-extrabold text-[#0A1F5C] text-sm">Interactive Talent Sourcing Connected Pipeline</h4>
                      <p className="text-[10px] text-gray-400">Click any workflow node to inspect matching candidate records in CRM database</p>
                    </div>
                    <div className="flex items-center gap-2 overflow-x-auto pb-2 scrollbar-none">
                      {[
                        { name: 'Submitted', count: candidates.filter(c => c.status === 'Submitted').length, days: '0.8d', icon: UploadCloud, color: 'border-blue-500 text-blue-500' },
                        { name: 'Screening', count: candidates.filter(c => ['Screening Pending', 'Screening Complete'].includes(c.status)).length, days: '1.4d', icon: Search, color: 'border-[#1E73FF] text-[#1E73FF]' },
                        { name: 'Resume Improved', count: candidates.filter(c => c.status === 'Resume Improved').length, days: '0.4d', icon: FileText, color: 'border-purple-500 text-purple-500' },
                        { name: 'Client Submissions', count: candidates.filter(c => ['Client Submission Ready', 'Sent To Client'].includes(c.status)).length, days: '3.2d', icon: ExternalLink, color: 'border-indigo-500 text-indigo-500' },
                        { name: 'Interview L1', count: candidates.filter(c => c.status.includes('L1')).length, days: '2.1d', icon: Calendar, color: 'border-amber-500 text-amber-500' },
                        { name: 'Interview L2', count: candidates.filter(c => c.status.includes('L2')).length, days: '4.5d', icon: Clock, color: 'border-rose-500 text-rose-500' },
                        { name: 'HR Rounds', count: candidates.filter(c => c.status.includes('HR')).length, days: '1.2d', icon: Users, color: 'border-emerald-500 text-emerald-500' },
                        { name: 'Offers Released', count: candidates.filter(c => c.status.includes('Offer')).length, days: '1.9d', icon: Award, color: 'border-teal-500 text-teal-600' },
                        { name: 'Documentation', count: candidates.filter(c => c.status === 'Documentation').length, days: '2.5d', icon: Shield, color: 'border-indigo-600 text-indigo-600' },
                        { name: 'Joined Today', count: candidates.filter(c => c.status === 'Joined').length, days: '12d', icon: CheckCircle2, color: 'border-emerald-600 text-emerald-600' }
                      ].map((stage, idx, arr) => {
                        const Icon = stage.icon;
                        return (
                          <React.Fragment key={idx}>
                            <button
                              onClick={() => {
                                setActiveTab('Candidates Database');
                                setCandidateSearch(stage.name);
                              }}
                              className={`flex-1 min-w-[125px] p-3 bg-[#F5F7FB]/50 hover:bg-[#1E73FF]/5 border-l-4 ${stage.color} rounded-r-2xl text-left transition-all group`}
                            >
                              <div className="flex justify-between items-center">
                                <Icon className="h-4 w-4 opacity-75 group-hover:scale-110 transition-transform" />
                                <span className="text-[8px] font-bold text-gray-400 uppercase">{stage.days}</span>
                              </div>
                              <h6 className="text-[9px] font-bold text-gray-500 mt-2 truncate">{stage.name}</h6>
                              <p className="text-xs font-extrabold text-[#0A1F5C] mt-0.5">{stage.count} Candidates</p>
                            </button>
                            {idx < arr.length - 1 && (
                              <ChevronRight className="h-4 w-4 text-gray-300 flex-shrink-0" />
                            )}
                          </React.Fragment>
                        );
                      })}
                    </div>
                  </div>

                  {/* 4. Recruitment Analytics Section */}
                  <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                    <HiringTrendChart />
                    <SourcePieChart />
                    <ConversionFunnel />
                    <PipelineAgingHeatmap />
                    <RecruiterPerformanceBarChart />
                    
                    {/* Modern Action Tiles Quick Actions Grid */}
                    <div className="bg-white p-6 rounded-3xl border border-gray-100 shadow-sm space-y-4">
                      <div>
                        <h4 className="font-extrabold text-[#0A1F5C] text-sm">Quick Action Panel</h4>
                        <p className="text-[10px] text-gray-400">Launch workflows or provision entities instantly</p>
                      </div>

                      <div className="grid grid-cols-2 gap-2 text-left">
                        {[
                          { label: 'Add Client', icon: Building2, onClick: () => setShowAddClient(true) },
                          { label: 'Create Job', icon: Briefcase, onClick: () => setShowAddJob(true) },
                          { label: 'Add Recruiter', icon: UserPlus, onClick: () => setShowAddStaffModal(true) },
                          { label: 'Add Partner', icon: Users, onClick: () => setShowAddPartnerModal(true) },
                          { label: 'Schedule', icon: Calendar, onClick: () => {
                            setActiveTab('Candidates Database');
                            alert('Select a candidate in Candidates CRM to schedule an interview.');
                          }},
                          { label: 'Add Task', icon: CheckSquare, onClick: () => {
                            const newTaskId = `LOJ-TSK-2026-${Math.floor(Math.random()*1000)}`;
                            const newTask = {
                              id: newTaskId,
                              title: 'Verify pending NDA documentation signoffs',
                              candidateId: 'LOJ-CAND-2026-89410',
                              candidateName: 'Amit Verma',
                              type: 'Verification check',
                              assignedTo: currentUser.name,
                              status: 'Pending',
                              dueDate: new Date().toISOString(),
                              createdAt: new Date().toISOString()
                            };
                            setTasks(prev => [newTask, ...prev]);
                            alert(`Task "${newTask.title}" generated and assigned.`);
                          }}
                        ].map((act, i) => {
                          const ActIcon = act.icon;
                          return (
                            <button
                              key={i}
                              onClick={act.onClick}
                              className="p-3 border border-gray-50 hover:border-[#1E73FF] hover:bg-[#F5F7FB] rounded-2xl flex flex-col text-left transition-all group"
                            >
                              <ActIcon className="h-4 w-4 text-[#1E73FF] group-hover:scale-110 transition-transform" />
                              <span className="text-[10px] font-bold text-gray-700 mt-2">{act.label}</span>
                            </button>
                          );
                        })}
                      </div>
                    </div>
                  </div>

                  {/* 5. Leaderboard Performance Splits */}
                  <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                    {/* Recruiters Leaderboard */}
                    <div className="bg-white p-6 rounded-3xl border border-gray-100 shadow-sm space-y-4">
                      <div>
                        <h4 className="font-extrabold text-[#0A1F5C] text-sm">Internal Recruiters Leaderboard</h4>
                        <p className="text-[10px] text-gray-400">Monthly targets achievements and active pipeline metrics</p>
                      </div>

                      <div className="space-y-3">
                        {allUsers.filter(u => u.role.includes('Recruiter')).slice(0, 4).map((rec, idx) => (
                          <div key={rec.id} className="flex items-center justify-between p-3 border border-gray-50 rounded-2xl bg-[#F5F7FB]/30 hover:bg-[#F5F7FB]/50 transition-colors">
                            <div className="flex items-center gap-3">
                              <span className="text-xs font-extrabold text-[#0A1F5C] w-4">#{idx+1}</span>
                              <DefaultAvatar name={rec.name} />
                              <div>
                                <h6 className="text-xs font-bold text-gray-800">{rec.name}</h6>
                                <p className="text-[9px] text-gray-400">Placements: {rec.metrics?.placements || 0} • Calls: {rec.metrics?.callsMade || 0}</p>
                              </div>
                            </div>
                            
                            <div className="text-right space-y-1">
                              <span className="text-[10px] font-extrabold text-[#0A1F5C]">Placements Target</span>
                              <div className="w-24 bg-gray-100 h-1.5 rounded-full overflow-hidden">
                                <div 
                                  className="bg-[#1E73FF] h-full" 
                                  style={{ width: `${Math.min(((rec.metrics?.placements || 0) / (rec.targets?.hires || 1)) * 100, 100)}%` }}
                                />
                              </div>
                            </div>
                          </div>
                        ))}
                      </div>
                    </div>

                    {/* Sourcing Partners Leaderboard */}
                    <div className="bg-white p-6 rounded-3xl border border-gray-100 shadow-sm space-y-4">
                      <div>
                        <h4 className="font-extrabold text-[#0A1F5C] text-sm">Sourcing Partners Leaderboard</h4>
                        <p className="text-[10px] text-gray-400">Gamified ranking tiers and referral earnings</p>
                      </div>

                      <div className="space-y-3">
                        {allUsers.filter(u => u.role === 'Freelancer').slice(0, 4).map((partner, idx) => (
                          <div key={partner.id} className="flex items-center justify-between p-3 border border-gray-50 rounded-2xl bg-[#F5F7FB]/30 hover:bg-[#F5F7FB]/50 transition-colors">
                            <div className="flex items-center gap-3">
                              <span className="text-xs font-extrabold text-[#0A1F5C] w-4">#{idx+1}</span>
                              <DefaultAvatar name={partner.name} />
                              <div>
                                <h6 className="text-xs font-bold text-gray-800">{partner.name}</h6>
                                <span className="px-1.5 py-0.5 bg-[#1E73FF]/10 text-[#1E73FF] text-[8px] font-bold rounded-lg block w-max mt-0.5">
                                  {partner.gamification?.tier}
                                </span>
                              </div>
                            </div>
                            
                            <div className="text-right">
                              <p className="text-xs font-bold text-emerald-600">{partner.gamification?.points} Points</p>
                              <span className="text-[8px] font-bold text-gray-400 block">{partner.metrics?.submissionsMade || 0} Submissions</span>
                            </div>
                          </div>
                        ))}
                      </div>
                    </div>
                  </div>

                  {/* 6. Client Overview CRM Table */}
                  <div className="bg-white p-6 rounded-3xl border border-gray-100 shadow-sm space-y-4">
                    <div>
                      <h4 className="font-extrabold text-[#0A1F5C] text-sm">Client Account overview CRM</h4>
                      <p className="text-[10px] text-gray-400">Review open jobs briefs and replacement policies</p>
                    </div>

                    <div className="overflow-x-auto">
                      <table className="w-full text-left text-[11px] text-gray-500">
                        <thead className="bg-[#F5F7FB] text-[9px] text-[#0A1F5C] uppercase tracking-wider border-b border-gray-100">
                          <tr>
                            <th className="px-4 py-3">Company</th>
                            <th className="px-4 py-3">HR Liaison</th>
                            <th className="px-4 py-3">Openings</th>
                            <th className="px-4 py-3">Replacement policy</th>
                            <th className="px-4 py-3">Contact Email</th>
                            <th className="px-4 py-3">Agreement Status</th>
                          </tr>
                        </thead>
                        <tbody>
                          {clients.map(clientItem => (
                            <tr key={clientItem.id} className="border-b border-gray-50 hover:bg-gray-50/50 transition-colors">
                              <td className="px-4 py-3 whitespace-nowrap">
                                <button 
                                  onClick={() => {
                                    setAdminSubTab('Client Base');
                                    setSelectedClient(clientItem);
                                  }}
                                  className="font-bold text-[#0A1F5C] hover:text-[#1E73FF] text-left block"
                                >
                                  {renderPrivacyText(clientItem.name, 'company')}
                                </button>
                                <span className="text-[9px] text-gray-400 block">{clientItem.id}</span>
                              </td>
                              <td className="px-4 py-3 font-semibold text-gray-700">{renderPrivacyText(clientItem.contactPerson, 'name')}</td>
                              <td className="px-4 py-3 font-semibold text-gray-700">{clientItem.openingsCount} Active Jobs</td>
                              <td className="px-4 py-3 font-semibold text-gray-600">90 Days (Standard)</td>
                              <td className="px-4 py-3 text-gray-500 font-mono">{renderPrivacyText(clientItem.email, 'email')}</td>
                              <td className="px-4 py-3">
                                <span className="px-2 py-0.5 bg-emerald-50 text-emerald-600 font-bold rounded-lg text-[9px]">
                                  Active
                                </span>
                              </td>
                            </tr>
                          ))}
                        </tbody>
                      </table>
                    </div>
                  </div>

                  {/* 7. Recent Activity Logs */}
                  <div className="bg-white p-6 rounded-3xl border border-gray-100 shadow-sm space-y-4">
                    <div className="border-b border-gray-50 pb-3 flex justify-between items-center">
                      <div>
                        <h4 className="font-extrabold text-[#0A1F5C] text-sm">Live System Audit Feed</h4>
                        <p className="text-[10px] text-gray-400">Chronological history of operations and updates</p>
                      </div>
                    </div>

                    <div className="space-y-3 max-h-[300px] overflow-y-auto pr-1">
                      {auditLogs.map((log) => (
                        <div key={log.id} className="p-3 border border-gray-50 rounded-2xl flex justify-between items-start text-[10px]">
                          <div className="space-y-1">
                            <span className="px-1.5 py-0.5 bg-gray-100 text-gray-600 font-bold rounded-md uppercase text-[8px]">
                              {log.action}
                            </span>
                            <p className="font-bold text-gray-800">{renderPrivacyText(log.details, 'company')}</p>
                            <p className="text-gray-400">Triggered by: {renderPrivacyText(log.userName, 'name')} ({log.userRole}) • {log.ip}</p>
                          </div>
                          <span className="text-gray-400 whitespace-nowrap">{new Date(log.timestamp).toLocaleTimeString()}</span>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>
              )}

              {/* ==================== SUB-TAB 2: STAFF DIRECTORY ==================== */}
              {adminSubTab === 'Staff Directory' && (
                <div className="bg-white p-6 rounded-3xl border border-gray-100 shadow-sm space-y-6">
                  <div className="flex justify-between items-center border-b border-gray-50 pb-4">
                    <div>
                      <h4 className="font-extrabold text-[#0A1F5C] text-lg">Employee Directory & Target Provisioning</h4>
                      <p className="text-xs text-gray-400">Add, edit, suspend, or update targets and salary details of recruitment staff</p>
                    </div>
                    <button 
                      onClick={() => setShowAddStaffModal(true)}
                      className="flex items-center gap-2 px-3 py-1.5 bg-[#0A1F5C] hover:bg-[#1E73FF] text-white text-xs font-bold rounded-xl transition-colors"
                    >
                      <Plus className="h-4 w-4" /> Add Staff Member
                    </button>
                  </div>

                  <div className="overflow-x-auto">
                    <table className="w-full text-xs text-left text-gray-500">
                      <thead className="text-[10px] text-[#0A1F5C] uppercase tracking-wider bg-[#F5F7FB] border-b border-gray-100">
                        <tr>
                          <th className="px-4 py-3">Name</th>
                          <th className="px-4 py-3">Role Preset</th>
                          <th className="px-4 py-3">Department</th>
                          <th className="px-4 py-3">Office Location</th>
                          <th className="px-4 py-3">Base Salary</th>
                          <th className="px-4 py-3 text-center">Actions</th>
                        </tr>
                      </thead>
                      <tbody>
                        {allUsers.filter(u => u.role !== 'Freelancer').map(userItem => (
                          <tr key={userItem.id} className="border-b border-gray-50 hover:bg-gray-50/50">
                            <td className="px-4 py-3 whitespace-nowrap flex items-center gap-3">
                              <img src={userItem.photo} className="h-8 w-8 rounded-full object-cover border border-gray-100" />
                              <div>
                                <span className="font-bold text-gray-900 block">{userItem.name}</span>
                                <span className="text-[9px] text-gray-400 block">{userItem.id} • {userItem.email}</span>
                              </div>
                            </td>
                            <td className="px-4 py-3 font-semibold text-[#0A1F5C]">{userItem.role}</td>
                            <td className="px-4 py-3 text-gray-500">{userItem.department}</td>
                            <td className="px-4 py-3 text-gray-500">Bengaluru Corporate</td>
                            <td className="px-4 py-3 font-bold text-gray-700">₹6,80,000</td>
                            <td className="px-4 py-3 text-center">
                              <button 
                                onClick={() => setSelectedStaff(userItem)}
                                className="px-2.5 py-1 bg-[#F5F7FB] hover:bg-[#1E73FF]/10 text-[#0A1F5C] hover:text-[#1E73FF] font-bold rounded-lg transition-colors"
                              >
                                Edit Profile
                              </button>
                            </td>
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>
                </div>
              )}

              {/* ==================== SUB-TAB 3: RECRUITMENT PARTNERS ==================== */}
              {adminSubTab === 'Recruitment Partners' && (
                <div className="bg-white p-6 rounded-3xl border border-gray-100 shadow-sm space-y-6">
                  <div className="flex justify-between items-center border-b border-gray-50 pb-4">
                    <div>
                      <h4 className="font-extrabold text-[#0A1F5C] text-lg">Freelance Sourcing Partner Network (CRM)</h4>
                      <p className="text-xs text-gray-400">KYC documentation verifications, commission percentages, and referral linking</p>
                    </div>
                    <button 
                      onClick={() => setShowAddPartnerModal(true)}
                      className="flex items-center gap-2 px-3 py-1.5 bg-[#0A1F5C] hover:bg-[#1E73FF] text-white text-xs font-bold rounded-xl transition-colors"
                    >
                      <Plus className="h-4 w-4" /> Add Partner
                    </button>
                  </div>

                  <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
                    {allUsers.filter(u => u.role === 'Freelancer').map(partner => (
                      <div key={partner.id} className="p-5 border border-gray-100 rounded-3xl bg-white shadow-sm space-y-4 hover:border-gray-300 transition-all flex flex-col justify-between">
                        <div className="flex justify-between items-start">
                          <div className="flex items-center gap-3">
                            <img src={partner.photo} className="h-10 w-10 rounded-full border border-gray-100 object-cover" />
                            <div>
                              <h5 className="font-extrabold text-[#0A1F5C] text-sm">{partner.name}</h5>
                              <span className="text-[10px] text-gray-400 font-mono block">{partner.id}</span>
                            </div>
                          </div>
                          <span className={`px-2 py-0.5 text-[9px] font-bold rounded-lg ${
                            partner.agreementStatus === 'Accepted' 
                              ? 'bg-emerald-50 text-emerald-600' 
                              : 'bg-amber-50 text-amber-600'
                          }`}>
                            {partner.agreementStatus}
                          </span>
                        </div>

                        <div className="grid grid-cols-2 gap-2 text-[10px] border-y border-gray-50 py-3 my-2 text-gray-600">
                          <div>
                            <span className="text-gray-400 uppercase font-bold text-[8px] block">Gamification Tier</span>
                            <span className="font-semibold text-gray-800">{partner.gamification?.tier}</span>
                          </div>
                          <div>
                            <span className="text-gray-400 uppercase font-bold text-[8px] block">Points</span>
                            <span className="font-semibold text-gray-800">{partner.gamification?.points} pts</span>
                          </div>
                          <div>
                            <span className="text-gray-400 uppercase font-bold text-[8px] block">TDS Code</span>
                            <span className="font-semibold text-gray-800">10% Individual</span>
                          </div>
                          <div>
                            <span className="text-gray-400 uppercase font-bold text-[8px] block">KYC Status</span>
                            <span className="font-bold text-emerald-600">Verified</span>
                          </div>
                        </div>

                        <div className="flex items-center justify-between">
                          <div>
                            <span className="text-[9px] text-gray-400 block font-bold">LIFETIME EARNINGS</span>
                            <p className="text-sm font-extrabold text-emerald-600">₹{(partner.metrics?.lifetimeEarnings || 0).toLocaleString('en-IN')}</p>
                          </div>
                          <button 
                            onClick={() => setSelectedPartner(partner)}
                            className="px-3 py-1.5 bg-[#F5F7FB] hover:bg-[#0A1F5C] hover:text-white text-[#0A1F5C] text-[10px] font-bold rounded-xl transition-all"
                          >
                            Open partner Profile
                          </button>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              )}

              {/* ==================== SUB-TAB 4: CLIENT BASE ==================== */}
              {adminSubTab === 'Client Base' && (
                <div className="bg-white p-6 rounded-3xl border border-gray-100 shadow-sm space-y-6">
                  <div className="flex justify-between items-center border-b border-gray-50 pb-4">
                    <div>
                      <h4 className="font-extrabold text-[#0A1F5C] text-lg">Client Companies & Configurable Replacement Engines</h4>
                      <p className="text-xs text-gray-400">Configure replacement windows (90/60/30/15 days), refund rates, and simulate exits</p>
                    </div>
                    <button 
                      onClick={() => setShowAddClient(true)}
                      className="flex items-center gap-2 px-3 py-1.5 bg-[#0A1F5C] hover:bg-[#1E73FF] text-white text-xs font-bold rounded-xl transition-colors"
                    >
                      <Plus className="h-4 w-4" /> Add client Company
                    </button>
                  </div>

                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    {clients.map(clientItem => (
                      <div key={clientItem.id} className="p-5 border border-gray-100 rounded-3xl bg-white shadow-sm space-y-4">
                        <div className="flex justify-between items-start border-b border-gray-50 pb-3">
                          <div>
                            <h5 className="font-extrabold text-[#0A1F5C] text-sm">{clientItem.name}</h5>
                            <span className="text-[10px] text-gray-400 block">ID: {clientItem.id} • HR: {clientItem.contactPerson}</span>
                          </div>
                          <span className="px-2.5 py-1 bg-[#1E73FF]/5 text-[#1E73FF] text-xs font-extrabold rounded-xl">
                            90-Day Policy
                          </span>
                        </div>

                        <div className="grid grid-cols-3 gap-2 text-[10px] text-gray-600">
                          <div>
                            <span className="text-gray-400 uppercase font-bold text-[8px] block">Credit Limit</span>
                            <span className="font-semibold text-gray-800">₹5,00,000</span>
                          </div>
                          <div>
                            <span className="text-gray-400 uppercase font-bold text-[8px] block">Outstanding</span>
                            <span className="font-bold text-[#0A1F5C]">₹{clientItem.invoiceBalance.toLocaleString('en-IN')}</span>
                          </div>
                          <div>
                            <span className="text-gray-400 uppercase font-bold text-[8px] block">Industries</span>
                            <span className="font-semibold text-gray-800">Software, Healthcare</span>
                          </div>
                        </div>

                        {/* Interactive exit simulator trigger */}
                        <div className="bg-[#F5F7FB] p-3 rounded-2xl space-y-2">
                          <span className="text-[9px] font-bold text-gray-400 uppercase block tracking-wider">Candidate exit Simulation Node</span>
                          <div className="flex justify-between items-center text-xs">
                            <div>
                              <p className="font-bold text-gray-800">Megha Nair</p>
                              <span className="text-[9px] text-gray-400">Placed: 2026-03-12 • Policy: Active</span>
                            </div>
                            <button
                              onClick={() => handleSimulateExit('Megha Nair', clientItem.name, 'LOJ-CAND-2026-89413', 'Neha Gupta')}
                              className="px-2.5 py-1 bg-[#0A1F5C] hover:bg-rose-600 text-white text-[10px] font-bold rounded-lg transition-colors"
                            >
                              Simulate Exit
                            </button>
                          </div>
                        </div>

                        <div className="flex justify-end gap-2 pt-2">
                          <button
                            onClick={() => setSelectedClient(clientItem)}
                            className="px-3 py-1 bg-gray-50 hover:bg-gray-100 text-gray-700 text-xs font-bold rounded-lg"
                          >
                            Settings & Policy
                          </button>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              )}

              {/* ==================== SUB-TAB 5: JOB INVENTORY ==================== */}
              {adminSubTab === 'Job Inventory' && (
                <div className="bg-white p-6 rounded-3xl border border-gray-100 shadow-sm space-y-6">
                  <div className="flex justify-between items-center border-b border-gray-50 pb-4">
                    <div>
                      <h4 className="font-extrabold text-[#0A1F5C] text-lg">Job Brief Inventory & Smart Visibility Rules</h4>
                      <p className="text-xs text-gray-400">Create new jobs and restrict visibility to specific cities, branches, or freelancer groups</p>
                    </div>
                    <button 
                      onClick={() => setShowAddJob(true)}
                      className="flex items-center gap-2 px-3 py-1.5 bg-[#0A1F5C] hover:bg-[#1E73FF] text-white text-xs font-bold rounded-xl transition-colors"
                    >
                      <Plus className="h-4 w-4" /> Add job Brief
                    </button>
                  </div>

                  <div className="overflow-x-auto">
                    <table className="w-full text-xs text-left text-gray-500">
                      <thead className="text-[10px] text-[#0A1F5C] uppercase tracking-wider bg-[#F5F7FB] border-b border-gray-100">
                        <tr>
                          <th className="px-4 py-3">Position</th>
                          <th className="px-4 py-3">Client</th>
                          <th className="px-4 py-3">Experience</th>
                          <th className="px-4 py-3">Salary Bracket</th>
                          <th className="px-4 py-3">Visibility Rules</th>
                          <th className="px-4 py-3 text-center">Actions</th>
                        </tr>
                      </thead>
                      <tbody>
                        {jobOrders.map(job => (
                          <tr key={job.id} className="border-b border-gray-50 hover:bg-gray-50/50">
                            <td className="px-4 py-3 whitespace-nowrap">
                              <span className="font-bold text-gray-900 block">{job.position}</span>
                              <span className="text-[9px] text-gray-400 block">{job.id} • {job.department}</span>
                            </td>
                            <td className="px-4 py-3 font-semibold text-gray-700">{job.clientName}</td>
                            <td className="px-4 py-3 text-gray-500">{job.experienceRequired}</td>
                            <td className="px-4 py-3 font-semibold text-gray-800">{job.salaryBracket}</td>
                            <td className="px-4 py-3">
                              <span className="px-2 py-0.5 bg-[#1E73FF]/10 text-[#1E73FF] font-bold rounded-lg text-[9px]">
                                {job.location === 'Remote' ? 'Visible to Network' : 'Restrict to ' + job.location}
                              </span>
                            </td>
                            <td className="px-4 py-3 text-center">
                              <button 
                                onClick={() => setSelectedJob(job)}
                                className="px-2.5 py-1 bg-gray-50 hover:bg-gray-100 text-gray-700 font-bold rounded-lg"
                              >
                                Edit rules
                              </button>
                            </td>
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>
                </div>
              )}

              {/* ==================== SUB-TAB 6: PAYMENTS & BILLING ==================== */}
              {adminSubTab === 'Payments & Billing' && (
                <div className="bg-white p-6 rounded-3xl border border-gray-100 shadow-sm space-y-6">
                  <div className="flex justify-between items-center border-b border-gray-50 pb-4">
                    <div>
                      <h4 className="font-extrabold text-[#0A1F5C] text-lg">Commissions ledger & Billing Invoices</h4>
                      <p className="text-xs text-gray-400">Track approved payouts, GST (18%) additions, and assign banking UTR reference numbers</p>
                    </div>
                    <button 
                      onClick={() => setShowAddPayoutModal(true)}
                      className="flex items-center gap-2 px-3 py-1.5 bg-[#0A1F5C] hover:bg-[#1E73FF] text-white text-xs font-bold rounded-xl transition-colors"
                    >
                      <Plus className="h-4 w-4" /> Add Payout Item
                    </button>
                  </div>

                  <div className="overflow-x-auto">
                    <table className="w-full text-xs text-left text-gray-500">
                      <thead className="text-[10px] text-[#0A1F5C] uppercase tracking-wider bg-[#F5F7FB] border-b border-gray-100">
                        <tr>
                          <th className="px-4 py-3">Transaction</th>
                          <th className="px-4 py-3">Partner Sourcing</th>
                          <th className="px-4 py-3">Base Commission</th>
                          <th className="px-4 py-3">TDS (10%)</th>
                          <th className="px-4 py-3">Net Payout</th>
                          <th className="px-4 py-3">UTR Reference</th>
                          <th className="px-4 py-3">Status</th>
                          <th className="px-4 py-3 text-center">Actions</th>
                        </tr>
                      </thead>
                      <tbody>
                        {payouts.map(payout => (
                          <tr key={payout.id} className="border-b border-gray-50 hover:bg-gray-50/50">
                            <td className="px-4 py-3 whitespace-nowrap">
                              <span className="font-bold text-gray-900 block">{payout.id}</span>
                              <span className="text-[9px] text-gray-400 block">Candidate: {payout.candidateName}</span>
                            </td>
                            <td className="px-4 py-3 font-semibold text-gray-700">{payout.recruiterName}</td>
                            <td className="px-4 py-3 text-gray-500">₹{payout.amount.toLocaleString('en-IN')}</td>
                            <td className="px-4 py-3 text-rose-500">-₹{payout.tds.toLocaleString('en-IN')}</td>
                            <td className="px-4 py-3 font-bold text-emerald-600">₹{payout.netPayout.toLocaleString('en-IN')}</td>
                            <td className="px-4 py-3 font-mono text-gray-500">{payout.utr || 'Not released'}</td>
                            <td className="px-4 py-3">
                              <span className={`px-2 py-0.5 text-[9px] font-bold rounded-lg ${
                                payout.status === 'Paid' 
                                  ? 'bg-emerald-50 text-emerald-600' 
                                  : 'bg-amber-50 text-amber-600'
                              }`}>
                                {payout.status}
                              </span>
                            </td>
                            <td className="px-4 py-3 text-center">
                              <button 
                                onClick={() => setSelectedPayout(payout)}
                                className="px-2.5 py-1 bg-[#F5F7FB] hover:bg-[#0A1F5C] hover:text-white text-[#0A1F5C] font-bold rounded-lg"
                              >
                                Manage
                              </button>
                            </td>
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>
                </div>
              )}

              {/* ==================== SUB-TAB 7: CONTROL CENTER ==================== */}
              {adminSubTab === 'Control Center' && (
                <div className="space-y-6">
                  {/* Dynamic Permissions Grid */}
                  <div className="bg-white p-6 rounded-3xl border border-gray-100 shadow-sm space-y-6">
                    <div>
                      <h4 className="font-extrabold text-[#0A1F5C] text-lg">Staff Permissions Configuration Matrix</h4>
                      <p className="text-xs text-gray-400 font-medium">Click checkmarks to configure live feature authorizations per user preset role</p>
                    </div>

                    <div className="overflow-x-auto">
                      <table className="w-full text-xs text-left text-gray-500">
                        <thead className="text-[10px] text-gray-400 uppercase tracking-wider bg-[#F5F7FB] border-b border-gray-100">
                          <tr>
                            <th className="px-4 py-3">Employee Name</th>
                            <th className="px-4 py-3">Department</th>
                            <th className="px-4 py-3">Role Preset</th>
                            <th className="px-4 py-3 text-center">viewCandidate</th>
                            <th className="px-4 py-3 text-center">deleteCandidate</th>
                            <th className="px-4 py-3 text-center">exportData</th>
                            <th className="px-4 py-3 text-center">viewRevenue</th>
                            <th className="px-4 py-3 text-center">approvePayment</th>
                          </tr>
                        </thead>
                        <tbody>
                          {allUsers.filter(u => u.role !== 'Freelancer').map(userItem => (
                            <tr key={userItem.id} className="border-b border-gray-50 hover:bg-gray-50/50">
                              <td className="px-4 py-3 whitespace-nowrap font-bold text-gray-900">
                                {userItem.name}
                              </td>
                              <td className="px-4 py-3 text-gray-500">
                                {userItem.department}
                              </td>
                              <td className="px-4 py-3 font-semibold text-[#0A1F5C]">
                                {userItem.role}
                              </td>
                              
                              <td className="px-4 py-3 text-center">
                                <input 
                                  type="checkbox"
                                  checked={!!userItem.permissions?.canViewCandidates}
                                  onChange={() => handleTogglePermission(userItem.id, 'canViewCandidates')}
                                  className="rounded text-[#1E73FF] cursor-pointer"
                                />
                              </td>
                              <td className="px-4 py-3 text-center">
                                <input 
                                  type="checkbox"
                                  checked={!!userItem.permissions?.canDeleteCandidate}
                                  onChange={() => handleTogglePermission(userItem.id, 'canDeleteCandidate')}
                                  className="rounded text-[#1E73FF] cursor-pointer"
                                />
                              </td>
                              <td className="px-4 py-3 text-center">
                                <input 
                                  type="checkbox"
                                  checked={!!userItem.permissions?.canExportDatabase}
                                  onChange={() => handleTogglePermission(userItem.id, 'canExportDatabase')}
                                  className="rounded text-[#1E73FF] cursor-pointer"
                                />
                              </td>
                              <td className="px-4 py-3 text-center">
                                <input 
                                  type="checkbox"
                                  checked={!!userItem.permissions?.canViewRevenue}
                                  onChange={() => handleTogglePermission(userItem.id, 'canViewRevenue')}
                                  className="rounded text-[#1E73FF] cursor-pointer"
                                />
                              </td>
                              <td className="px-4 py-3 text-center">
                                <input 
                                  type="checkbox"
                                  checked={!!userItem.permissions?.canViewPayments}
                                  onChange={() => handleTogglePermission(userItem.id, 'canViewPayments')}
                                  className="rounded text-[#1E73FF] cursor-pointer"
                                />
                              </td>
                            </tr>
                          ))}
                        </tbody>
                      </table>
                    </div>
                  </div>

                  {/* Messaging Templates configurations */}
                  <div className="bg-white p-6 rounded-3xl border border-gray-100 shadow-sm space-y-4">
                    <div>
                      <h4 className="font-extrabold text-[#0A1F5C] text-sm">System Message Notification Templates</h4>
                      <p className="text-[10px] text-gray-400">Configure default templates for candidates and client emails</p>
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                      <div className="space-y-1.5">
                        <label className="text-[10px] font-bold text-gray-400 block uppercase">Candidate Interview Invite (WhatsApp)</label>
                        <textarea 
                          rows={3} 
                          className="w-full text-xs p-3 border border-gray-100 rounded-2xl bg-gray-50 font-mono text-gray-700"
                          defaultValue="Hello {{candidateName}}, your interview with {{clientName}} is scheduled for {{interviewTime}}. Please join using: {{joinLink}}"
                        />
                      </div>
                      <div className="space-y-1.5">
                        <label className="text-[10px] font-bold text-gray-400 block uppercase">Client Agreement Renewal (Email)</label>
                        <textarea 
                          rows={3} 
                          className="w-full text-xs p-3 border border-gray-100 rounded-2xl bg-gray-50 font-mono text-gray-700"
                          defaultValue="Dear {{clientName}} team, your placement contract agreement for Q3/2026 is due for renewal on {{expiryDate}}. Kindly approve the attached MSA terms."
                        />
                      </div>
                    </div>
                  </div>
                </div>
              )}

              {/* ========================================================
                  DRAWERS & DETAILS MODALS (For dynamic edits)
                  ======================================================== */}
              
              {/* Drawer: Staff Editing */}
              {selectedStaff && (
                <div className="fixed inset-0 z-50 bg-[#0A1F5C]/40 backdrop-blur-sm flex justify-end">
                  <div className="w-full max-w-md bg-white h-full p-6 shadow-2xl overflow-y-auto space-y-6">
                    <div className="flex justify-between items-center border-b border-gray-50 pb-3">
                      <div>
                        <h4 className="font-extrabold text-[#0A1F5C] text-base">Edit Staff Member profile</h4>
                        <span className="text-[10px] text-gray-400 font-mono">{selectedStaff.id}</span>
                      </div>
                      <button className="text-gray-400 hover:text-gray-800 text-lg font-bold" onClick={() => setSelectedStaff(null)}>×</button>
                    </div>

                    <div className="space-y-4 text-xs">
                      <div>
                        <label className="block text-gray-400 font-bold mb-1 uppercase text-[8px]">Employee Name</label>
                        <input type="text" className="w-full p-2.5 border rounded-xl" defaultValue={selectedStaff.name} onChange={e => selectedStaff.name = e.target.value} />
                      </div>
                      <div>
                        <label className="block text-gray-400 font-bold mb-1 uppercase text-[8px]">Role preset</label>
                        <select className="w-full p-2.5 border rounded-xl" defaultValue={selectedStaff.role} onChange={e => selectedStaff.role = e.target.value}>
                          <option value="Super Admin">Super Admin</option>
                          <option value="Admin">Admin</option>
                          <option value="Team Leader">Team Leader</option>
                          <option value="Recruiter (Internal Staff)">Recruiter (Internal Staff)</option>
                          <option value="HR Executive">HR Executive</option>
                          <option value="Finance">Finance</option>
                        </select>
                      </div>
                      <div className="grid grid-cols-2 gap-3">
                        <div>
                          <label className="block text-gray-400 font-bold mb-1 uppercase text-[8px]">Department</label>
                          <input type="text" className="w-full p-2.5 border rounded-xl" defaultValue={selectedStaff.department} onChange={e => selectedStaff.department = e.target.value} />
                        </div>
                        <div>
                          <label className="block text-gray-400 font-bold mb-1 uppercase text-[8px]">Targets (Placements)</label>
                          <input type="number" className="w-full p-2.5 border rounded-xl" defaultValue={selectedStaff.targets?.hires || 10} />
                        </div>
                      </div>

                      {/* Mock Document Vault list */}
                      <div className="border border-gray-100 p-3 bg-gray-50 rounded-2xl space-y-2">
                        <span className="text-[9px] font-bold text-gray-400 block uppercase tracking-wider">Employee Document Vault</span>
                        <div className="space-y-1 text-[10px] text-gray-600">
                          <p className="flex justify-between py-1 border-b border-gray-100">
                            <span>📄 PAN Card.pdf</span>
                            <span className="text-[#1E73FF] font-bold cursor-pointer hover:underline">View File</span>
                          </p>
                          <p className="flex justify-between py-1 border-b border-gray-100">
                            <span>📄 Aadhaar Card.pdf</span>
                            <span className="text-[#1E73FF] font-bold cursor-pointer hover:underline">View File</span>
                          </p>
                          <p className="flex justify-between py-1 border-b border-gray-100">
                            <span>📄 Signed Offer Letter.pdf</span>
                            <span className="text-gray-400 font-bold">Not Uploaded</span>
                          </p>
                        </div>
                      </div>

                      <div className="flex justify-end gap-2 pt-4">
                        <button className="px-4 py-2 border rounded-xl font-bold" onClick={() => setSelectedStaff(null)}>Cancel</button>
                        <button 
                          className="px-4 py-2 bg-[#0A1F5C] hover:bg-[#1E73FF] text-white font-bold rounded-xl"
                          onClick={() => {
                            handleSaveStaff(selectedStaff.id, selectedStaff);
                            setSelectedStaff(null);
                          }}
                        >
                          Save Changes
                        </button>
                      </div>
                    </div>
                  </div>
                </div>
              )}

              {/* Drawer: Sourcing Partner CRM */}
              {selectedPartner && (
                <div className="fixed inset-0 z-50 bg-[#0A1F5C]/40 backdrop-blur-sm flex justify-end">
                  <div className="w-full max-w-md bg-white h-full p-6 shadow-2xl overflow-y-auto space-y-6">
                    <div className="flex justify-between items-center border-b border-gray-50 pb-3">
                      <div>
                        <h4 className="font-extrabold text-[#0A1F5C] text-base">Edit Partner Profile (CRM)</h4>
                        <span className="text-[10px] text-gray-400 font-mono">{selectedPartner.id}</span>
                      </div>
                      <button className="text-gray-400 hover:text-gray-800 text-lg font-bold" onClick={() => setSelectedPartner(null)}>×</button>
                    </div>

                    <div className="space-y-4 text-xs">
                      <div>
                        <label className="block text-gray-400 font-bold mb-1 uppercase text-[8px]">Partner Name</label>
                        <input type="text" className="w-full p-2.5 border rounded-xl" defaultValue={selectedPartner.name} onChange={e => selectedPartner.name = e.target.value} />
                      </div>
                      <div className="grid grid-cols-2 gap-3">
                        <div>
                          <label className="block text-gray-400 font-bold mb-1 uppercase text-[8px]">DOB</label>
                          <input type="date" className="w-full p-2.5 border rounded-xl" defaultValue={selectedPartner.profileVault?.dob || '1990-05-15'} />
                        </div>
                        <div>
                          <label className="block text-gray-400 font-bold mb-1 uppercase text-[8px]">Gender</label>
                          <select className="w-full p-2.5 border rounded-xl" defaultValue={selectedPartner.profileVault?.gender || 'Male'}>
                            <option value="Male">Male</option>
                            <option value="Female">Female</option>
                          </select>
                        </div>
                      </div>
                      <div>
                        <label className="block text-gray-400 font-bold mb-1 uppercase text-[8px]">UPI ID (Payout details)</label>
                        <input type="text" className="w-full p-2.5 border rounded-xl" defaultValue={selectedPartner.bankDetails?.upiId} />
                      </div>
                      <div>
                        <label className="block text-gray-400 font-bold mb-1 uppercase text-[8px]">Commission Preset Rules</label>
                        <select className="w-full p-2.5 border rounded-xl" defaultValue={selectedPartner.bankDetails?.tdsConfig}>
                          <option value="10% Individual Sourcing">10% Individual Sourcing</option>
                          <option value="2% GST Registered Sourcing">2% GST Registered Sourcing</option>
                          <option value="Fixed Referral Partner">Fixed Referral Partner</option>
                        </select>
                      </div>

                      {/* KYC Approvals checklist */}
                      <div className="border border-gray-100 p-4 bg-gray-50 rounded-2xl space-y-2">
                        <span className="text-[9px] font-bold text-gray-400 block uppercase tracking-wider">KYC Documentations Approvals</span>
                        <div className="space-y-2 text-[10px] text-gray-700">
                          <div className="flex justify-between items-center">
                            <span>Aadhaar: {selectedPartner.verificationVault?.aadhaar}</span>
                            <span className="text-emerald-600 font-bold bg-emerald-50 px-2 py-0.5 rounded-lg">Verified</span>
                          </div>
                          <div className="flex justify-between items-center">
                            <span>PAN card: {selectedPartner.verificationVault?.pan}</span>
                            <span className="text-emerald-600 font-bold bg-emerald-50 px-2 py-0.5 rounded-lg">Verified</span>
                          </div>
                        </div>
                      </div>

                      <div className="flex justify-end gap-2 pt-4">
                        <button className="px-4 py-2 border rounded-xl font-bold" onClick={() => setSelectedPartner(null)}>Cancel</button>
                        <button 
                          className="px-4 py-2 bg-[#0A1F5C] hover:bg-[#1E73FF] text-white font-bold rounded-xl"
                          onClick={() => {
                            handleSavePartner(selectedPartner.id, selectedPartner);
                            setSelectedPartner(null);
                          }}
                        >
                          Save Profile
                        </button>
                      </div>
                    </div>
                  </div>
                </div>
              )}

              {/* Drawer: Client CRM & Replacement Policies */}
              {selectedClient && (
                <div className="fixed inset-0 z-50 bg-[#0A1F5C]/40 backdrop-blur-sm flex justify-end">
                  <div className="w-full max-w-md bg-white h-full p-6 shadow-2xl overflow-y-auto space-y-6">
                    <div className="flex justify-between items-center border-b border-gray-50 pb-3">
                      <div>
                        <h4 className="font-extrabold text-[#0A1F5C] text-base">Client CRM & Replacement Policy</h4>
                        <span className="text-[10px] text-gray-400 font-mono">{selectedClient.id}</span>
                      </div>
                      <button className="text-gray-400 hover:text-gray-800 text-lg font-bold" onClick={() => setSelectedClient(null)}>×</button>
                    </div>

                    <div className="space-y-4 text-xs">
                      <div>
                        <label className="block text-gray-400 font-bold mb-1 uppercase text-[8px]">Company Name</label>
                        <input type="text" className="w-full p-2.5 border rounded-xl" defaultValue={selectedClient.name} onChange={e => selectedClient.name = e.target.value} />
                      </div>
                      <div>
                        <label className="block text-gray-400 font-bold mb-1 uppercase text-[8px]">Replacement Policy Presets</label>
                        <select className="w-full p-2.5 border rounded-xl" defaultValue="90 Days">
                          <option value="90 Days">90 Days Placement protection</option>
                          <option value="60 Days">60 Days Placement protection</option>
                          <option value="30 Days">30 Days Placement protection</option>
                          <option value="No Replacement">No Replacement Case</option>
                        </select>
                      </div>
                      <div className="grid grid-cols-2 gap-3">
                        <div>
                          <label className="block text-gray-400 font-bold mb-1 uppercase text-[8px]">Credit Limit</label>
                          <input type="text" className="w-full p-2.5 border rounded-xl" defaultValue="₹5,00,000" />
                        </div>
                        <div>
                          <label className="block text-gray-400 font-bold mb-1 uppercase text-[8px]">Outstanding balance</label>
                          <input type="text" className="w-full p-2.5 border rounded-xl" defaultValue={`₹${selectedClient.invoiceBalance}`} />
                        </div>
                      </div>

                      {/* Configurable replacement fields */}
                      <div className="border border-gray-100 p-4 bg-gray-50 rounded-2xl space-y-3">
                        <span className="text-[9px] font-bold text-gray-400 block uppercase tracking-wider">Replacement Policy Rules Configuration</span>
                        <div className="space-y-2">
                          <div className="flex justify-between items-center text-[10px]">
                            <span>Refund Rate (%):</span>
                            <input type="number" className="w-16 p-1 border rounded bg-white" defaultValue={100} />
                          </div>
                          <div className="flex justify-between items-center text-[10px]">
                            <span>Free replacement Allowed:</span>
                            <input type="number" className="w-16 p-1 border rounded bg-white" defaultValue={1} />
                          </div>
                          <div className="flex justify-between items-center text-[10px]">
                            <span>Resignation rule exception:</span>
                            <select className="p-1 border rounded bg-white text-[9px]">
                              <option value="Voluntary Exit">Voluntary Exit Only</option>
                              <option value="Any Exit">Any exit case</option>
                            </select>
                          </div>
                        </div>
                      </div>

                      <div className="flex justify-end gap-2 pt-4">
                        <button className="px-4 py-2 border rounded-xl font-bold" onClick={() => setSelectedClient(null)}>Cancel</button>
                        <button 
                          className="px-4 py-2 bg-[#0A1F5C] hover:bg-[#1E73FF] text-white font-bold rounded-xl"
                          onClick={() => {
                            handleSaveClient(selectedClient.id, selectedClient);
                            setSelectedClient(null);
                          }}
                        >
                          Save Policy
                        </button>
                      </div>
                    </div>
                  </div>
                </div>
              )}

              {/* Modal: Staff Editing (Enterprise SaaS Redesign) */}
              {selectedStaff && (
                <div 
                  onClick={(e) => { if (e.target === e.currentTarget) setSelectedStaff(null); }}
                  className="fixed inset-0 z-50 bg-black/40 backdrop-blur-md flex items-center justify-center p-4 animate-in fade-in duration-200"
                >
                  <div className="bg-white w-full max-w-xl rounded-[24px] shadow-2xl overflow-hidden border border-gray-100 flex flex-col max-h-[85vh] animate-in fade-in-50 zoom-in-95 duration-200">
                    <div className="p-6 border-b border-gray-100 sticky top-0 bg-white z-10 flex justify-between items-center">
                      <div>
                        <h4 className="font-extrabold text-[#0A1F5C] text-base">Edit Staff Member profile</h4>
                        <span className="text-[10px] text-gray-400 font-mono">{selectedStaff.id}</span>
                      </div>
                      <button className="text-gray-400 hover:text-gray-800 text-lg font-bold" onClick={() => setSelectedStaff(null)}>×</button>
                    </div>

                    <div className="p-6 overflow-y-auto space-y-4 text-xs flex-1">
                      <div>
                        <label className="block text-gray-400 font-bold mb-1 uppercase text-[8px]">Employee Name</label>
                        <input type="text" className="w-full p-2.5 border rounded-xl" defaultValue={selectedStaff.name} onChange={e => selectedStaff.name = e.target.value} />
                      </div>
                      <div>
                        <label className="block text-gray-400 font-bold mb-1 uppercase text-[8px]">Role preset</label>
                        <select className="w-full p-2.5 border rounded-xl" defaultValue={selectedStaff.role} onChange={e => selectedStaff.role = e.target.value}>
                          <option value="Super Admin">Super Admin</option>
                          <option value="Admin">Admin</option>
                          <option value="Team Leader">Team Leader</option>
                          <option value="Recruiter (Internal Staff)">Recruiter (Internal Staff)</option>
                          <option value="HR Executive">HR Executive</option>
                          <option value="Finance">Finance</option>
                        </select>
                      </div>
                      <div className="grid grid-cols-2 gap-3">
                        <div>
                          <label className="block text-gray-400 font-bold mb-1 uppercase text-[8px]">Department</label>
                          <input type="text" className="w-full p-2.5 border rounded-xl" defaultValue={selectedStaff.department} onChange={e => selectedStaff.department = e.target.value} />
                        </div>
                        <div>
                          <label className="block text-gray-400 font-bold mb-1 uppercase text-[8px]">Targets (Placements)</label>
                          <input type="number" className="w-full p-2.5 border rounded-xl" defaultValue={selectedStaff.targets?.hires || 10} />
                        </div>
                      </div>

                      {/* Mock Document Vault list */}
                      <div className="border border-gray-100 p-3 bg-gray-50 rounded-2xl space-y-2">
                        <span className="text-[9px] font-bold text-gray-400 block uppercase tracking-wider">Employee Document Vault</span>
                        <div className="space-y-1 text-[10px] text-gray-600">
                          <p className="flex justify-between py-1 border-b border-gray-100">
                            <span>📄 PAN Card.pdf</span>
                            <span className="text-[#1E73FF] font-bold cursor-pointer hover:underline">View File</span>
                          </p>
                          <p className="flex justify-between py-1 border-b border-gray-100">
                            <span>📄 Aadhaar Card.pdf</span>
                            <span className="text-[#1E73FF] font-bold cursor-pointer hover:underline">View File</span>
                          </p>
                          <p className="flex justify-between py-1 border-b border-gray-100">
                            <span>📄 Signed Offer Letter.pdf</span>
                            <span className="text-gray-400 font-bold">Not Uploaded</span>
                          </p>
                        </div>
                      </div>
                    </div>

                    <div className="p-4 bg-gray-50 border-t border-gray-100 sticky bottom-0 z-10 flex justify-end gap-2">
                      <button className="px-4 py-2 border bg-white rounded-xl font-bold" onClick={() => setSelectedStaff(null)}>Cancel</button>
                      <button 
                        className="px-4 py-2 bg-[#0A1F5C] hover:bg-[#1E73FF] text-white font-bold rounded-xl"
                        onClick={() => {
                          handleSaveStaff(selectedStaff.id, selectedStaff);
                          setSelectedStaff(null);
                        }}
                      >
                        Save Changes
                      </button>
                    </div>
                  </div>
                </div>
              )}

              {/* Modal: Sourcing Partner CRM (Enterprise SaaS Redesign) */}
              {selectedPartner && (
                <div 
                  onClick={(e) => { if (e.target === e.currentTarget) setSelectedPartner(null); }}
                  className="fixed inset-0 z-50 bg-black/40 backdrop-blur-md flex items-center justify-center p-4 animate-in fade-in duration-200"
                >
                  <div className="bg-white w-full max-w-xl rounded-[24px] shadow-2xl overflow-hidden border border-gray-100 flex flex-col max-h-[85vh] animate-in fade-in-50 zoom-in-95 duration-200">
                    <div className="p-6 border-b border-gray-100 sticky top-0 bg-white z-10 flex justify-between items-center">
                      <div>
                        <h4 className="font-extrabold text-[#0A1F5C] text-base">Edit Partner Profile (CRM)</h4>
                        <span className="text-[10px] text-gray-400 font-mono">{selectedPartner.id}</span>
                      </div>
                      <button className="text-gray-400 hover:text-gray-800 text-lg font-bold" onClick={() => setSelectedPartner(null)}>×</button>
                    </div>

                    <div className="p-6 overflow-y-auto space-y-4 text-xs flex-1">
                      <div>
                        <label className="block text-gray-400 font-bold mb-1 uppercase text-[8px]">Partner Name</label>
                        <input type="text" className="w-full p-2.5 border rounded-xl" defaultValue={selectedPartner.name} onChange={e => selectedPartner.name = e.target.value} />
                      </div>
                      <div className="grid grid-cols-2 gap-3">
                        <div>
                          <label className="block text-gray-400 font-bold mb-1 uppercase text-[8px]">DOB</label>
                          <input type="date" className="w-full p-2.5 border rounded-xl" defaultValue={selectedPartner.profileVault?.dob || '1990-05-15'} />
                        </div>
                        <div>
                          <label className="block text-gray-400 font-bold mb-1 uppercase text-[8px]">Gender</label>
                          <select className="w-full p-2.5 border rounded-xl" defaultValue={selectedPartner.profileVault?.gender || 'Male'}>
                            <option value="Male">Male</option>
                            <option value="Female">Female</option>
                          </select>
                        </div>
                      </div>
                      <div>
                        <label className="block text-gray-400 font-bold mb-1 uppercase text-[8px]">UPI ID (Payout details)</label>
                        <input type="text" className="w-full p-2.5 border rounded-xl" defaultValue={selectedPartner.bankDetails?.upiId} />
                      </div>
                      <div>
                        <label className="block text-gray-400 font-bold mb-1 uppercase text-[8px]">Commission Preset Rules</label>
                        <select className="w-full p-2.5 border rounded-xl" defaultValue={selectedPartner.bankDetails?.tdsConfig}>
                          <option value="10% Individual Sourcing">10% Individual Sourcing</option>
                          <option value="2% GST Registered Sourcing">2% GST Registered Sourcing</option>
                          <option value="Fixed Referral Partner">Fixed Referral Partner</option>
                        </select>
                      </div>

                      <div className="border border-gray-100 p-4 bg-gray-50 rounded-2xl space-y-2">
                        <span className="text-[9px] font-bold text-gray-400 block uppercase tracking-wider">KYC Documentations Approvals</span>
                        <div className="space-y-2 text-[10px] text-gray-700">
                          <div className="flex justify-between items-center">
                            <span>Aadhaar: {renderPrivacyText(selectedPartner.verificationVault?.aadhaar, 'doc')}</span>
                            <span className="text-emerald-600 font-bold bg-emerald-50 px-2 py-0.5 rounded-lg">Verified</span>
                          </div>
                          <div className="flex justify-between items-center">
                            <span>PAN card: {renderPrivacyText(selectedPartner.verificationVault?.pan, 'doc')}</span>
                            <span className="text-emerald-600 font-bold bg-emerald-50 px-2 py-0.5 rounded-lg">Verified</span>
                          </div>
                        </div>
                      </div>
                    </div>

                    <div className="p-4 bg-gray-50 border-t border-gray-100 sticky bottom-0 z-10 flex justify-end gap-2">
                      <button className="px-4 py-2 border bg-white rounded-xl font-bold" onClick={() => setSelectedPartner(null)}>Cancel</button>
                      <button 
                        className="px-4 py-2 bg-[#0A1F5C] hover:bg-[#1E73FF] text-white font-bold rounded-xl"
                        onClick={() => {
                          handleSavePartner(selectedPartner.id, selectedPartner);
                          setSelectedPartner(null);
                        }}
                      >
                        Save Profile
                      </button>
                    </div>
                  </div>
                </div>
              )}

              {/* Modal: Client CRM & Replacement Policies (Enterprise SaaS Redesign) */}
              {selectedClient && (
                <div 
                  onClick={(e) => { if (e.target === e.currentTarget) setSelectedClient(null); }}
                  className="fixed inset-0 z-50 bg-black/40 backdrop-blur-md flex items-center justify-center p-4 animate-in fade-in duration-200"
                >
                  <div className="bg-white w-full max-w-xl rounded-[24px] shadow-2xl overflow-hidden border border-gray-100 flex flex-col max-h-[85vh] animate-in fade-in-50 zoom-in-95 duration-200">
                    <div className="p-6 border-b border-gray-100 sticky top-0 bg-white z-10 flex justify-between items-center">
                      <div>
                        <h4 className="font-extrabold text-[#0A1F5C] text-base">Client CRM & Replacement Policy</h4>
                        <span className="text-[10px] text-gray-400 font-mono">{selectedClient.id}</span>
                      </div>
                      <button className="text-gray-400 hover:text-gray-800 text-lg font-bold" onClick={() => setSelectedClient(null)}>×</button>
                    </div>

                    <div className="p-6 overflow-y-auto space-y-4 text-xs flex-1">
                      <div>
                        <label className="block text-gray-400 font-bold mb-1 uppercase text-[8px]">Company Name</label>
                        <input type="text" className="w-full p-2.5 border rounded-xl" defaultValue={selectedClient.name} onChange={e => selectedClient.name = e.target.value} />
                      </div>
                      <div>
                        <label className="block text-gray-400 font-bold mb-1 uppercase text-[8px]">Replacement Policy Presets</label>
                        <select className="w-full p-2.5 border rounded-xl" defaultValue="90 Days">
                          <option value="90 Days">90 Days Placement protection</option>
                          <option value="60 Days">60 Days Placement protection</option>
                          <option value="30 Days">30 Days Placement protection</option>
                          <option value="No Replacement">No Replacement Case</option>
                        </select>
                      </div>
                      <div className="grid grid-cols-2 gap-3">
                        <div>
                          <label className="block text-gray-400 font-bold mb-1 uppercase text-[8px]">Credit Limit</label>
                          <input type="text" className="w-full p-2.5 border rounded-xl" defaultValue="₹5,00,000" />
                        </div>
                        <div>
                          <label className="block text-gray-400 font-bold mb-1 uppercase text-[8px]">Outstanding balance</label>
                          <input type="text" className="w-full p-2.5 border rounded-xl" defaultValue={`₹${selectedClient.invoiceBalance}`} />
                        </div>
                      </div>

                      <div className="border border-gray-100 p-4 bg-gray-50 rounded-2xl space-y-3">
                        <span className="text-[9px] font-bold text-gray-400 block uppercase tracking-wider">Replacement Policy Rules Configuration</span>
                        <div className="space-y-2">
                          <div className="flex justify-between items-center text-[10px]">
                            <span>Refund Rate (%):</span>
                            <input type="number" className="w-16 p-1 border rounded bg-white" defaultValue={100} />
                          </div>
                          <div className="flex justify-between items-center text-[10px]">
                            <span>Free replacement Allowed:</span>
                            <input type="number" className="w-16 p-1 border rounded bg-white" defaultValue={1} />
                          </div>
                          <div className="flex justify-between items-center text-[10px]">
                            <span>Resignation rule exception:</span>
                            <select className="p-1 border rounded bg-white text-[9px]">
                              <option value="Voluntary Exit">Voluntary Exit Only</option>
                              <option value="Any Exit">Any exit case</option>
                            </select>
                          </div>
                        </div>
                      </div>
                    </div>

                    <div className="p-4 bg-gray-50 border-t border-gray-100 sticky bottom-0 z-10 flex justify-end gap-2">
                      <button className="px-4 py-2 border bg-white rounded-xl font-bold" onClick={() => setSelectedClient(null)}>Cancel</button>
                      <button 
                        className="px-4 py-2 bg-[#0A1F5C] hover:bg-[#1E73FF] text-white font-bold rounded-xl"
                        onClick={() => {
                          handleSaveClient(selectedClient.id, selectedClient);
                          setSelectedClient(null);
                        }}
                      >
                        Save Policy
                      </button>
                    </div>
                  </div>
                </div>
              )}

              {/* Modal: Job details & Visibility (Enterprise SaaS Redesign) */}
              {selectedJob && (
                <div 
                  onClick={(e) => { if (e.target === e.currentTarget) setSelectedJob(null); }}
                  className="fixed inset-0 z-50 bg-black/40 backdrop-blur-md flex items-center justify-center p-4 animate-in fade-in duration-200"
                >
                  <div className="bg-white w-full max-w-xl rounded-[24px] shadow-2xl overflow-hidden border border-gray-100 flex flex-col max-h-[85vh] animate-in fade-in-50 zoom-in-95 duration-200">
                    <div className="p-6 border-b border-gray-100 sticky top-0 bg-white z-10 flex justify-between items-center">
                      <div>
                        <h4 className="font-extrabold text-[#0A1F5C] text-base">Job Settings & Visibility distribution</h4>
                        <span className="text-[10px] text-gray-400 font-mono">{selectedJob.id}</span>
                      </div>
                      <button className="text-gray-400 hover:text-gray-800 text-lg font-bold" onClick={() => setSelectedJob(null)}>×</button>
                    </div>

                    <div className="p-6 overflow-y-auto space-y-4 text-xs flex-1">
                      <div>
                        <label className="block text-gray-400 font-bold mb-1 uppercase text-[8px]">Job Position Title</label>
                        <input type="text" className="w-full p-2.5 border rounded-xl" defaultValue={selectedJob.position} onChange={e => selectedJob.position = e.target.value} />
                      </div>
                      <div>
                        <label className="block text-gray-400 font-bold mb-1 uppercase text-[8px]">Hiring Client</label>
                        <input type="text" className="w-full p-2.5 border rounded-xl" defaultValue={selectedJob.clientName} readOnly />
                      </div>

                      <div className="border border-gray-100 p-4 bg-gray-50 rounded-2xl space-y-3">
                        <span className="text-[9px] font-bold text-gray-400 block uppercase tracking-wider">Smart Job distribution rules</span>
                        <div className="space-y-2 text-[10px] text-gray-700">
                          <div>
                            <span className="block text-gray-400 font-bold mb-1">Visibility Limit preset:</span>
                            <div className="flex flex-col gap-1.5">
                              <label className="flex items-center gap-2">
                                <input type="radio" name="jobVis" defaultChecked={selectedJob.location === 'Remote'} />
                                <span>Visible to Entire Freelancer Network</span>
                              </label>
                              <label className="flex items-center gap-2">
                                <input type="radio" name="jobVis" defaultChecked={selectedJob.location !== 'Remote'} />
                                <span>Restrict to Specific City ({selectedJob.location})</span>
                              </label>
                              <label className="flex items-center gap-2">
                                <input type="radio" name="jobVis" />
                                <span>Specific Recruiter team only</span>
                              </label>
                            </div>
                          </div>
                        </div>
                      </div>
                    </div>

                    <div className="p-4 bg-gray-50 border-t border-gray-100 sticky bottom-0 z-10 flex justify-end gap-2">
                      <button className="px-4 py-2 border bg-white rounded-xl font-bold" onClick={() => setSelectedJob(null)}>Cancel</button>
                      <button 
                        className="px-4 py-2 bg-[#0A1F5C] hover:bg-[#1E73FF] text-white font-bold rounded-xl"
                        onClick={() => {
                          handleSaveJob(selectedJob.id, selectedJob);
                          setSelectedJob(null);
                        }}
                      >
                        Save visibility
                      </button>
                    </div>
                  </div>
                </div>
              )}

              {/* Modal: Manage Payout Commission UTR (Enterprise SaaS Redesign) */}
              {selectedPayout && (
                <div 
                  onClick={(e) => { if (e.target === e.currentTarget) setSelectedPayout(null); }}
                  className="fixed inset-0 z-50 bg-black/40 backdrop-blur-md flex items-center justify-center p-4 animate-in fade-in duration-200"
                >
                  <div className="bg-white w-full max-w-xl rounded-[24px] shadow-2xl overflow-hidden border border-gray-100 flex flex-col max-h-[85vh] animate-in fade-in-50 zoom-in-95 duration-200">
                    <div className="p-6 border-b border-gray-100 sticky top-0 bg-white z-10 flex justify-between items-center">
                      <div>
                        <h4 className="font-extrabold text-[#0A1F5C] text-base">Release Payout & UTR tracking</h4>
                        <span className="text-[10px] text-gray-400 font-mono">{selectedPayout.id}</span>
                      </div>
                      <button className="text-gray-400 hover:text-gray-800 text-lg font-bold" onClick={() => setSelectedPayout(null)}>×</button>
                    </div>

                    <div className="p-6 overflow-y-auto space-y-4 text-xs flex-1">
                      <div className="grid grid-cols-2 gap-3 bg-gray-50 p-3 rounded-2xl">
                        <div>
                          <span className="text-[8px] font-bold text-gray-400 block uppercase">Base Amount</span>
                          <span className="font-bold text-gray-800">₹{selectedPayout.amount.toLocaleString()}</span>
                        </div>
                        <div>
                          <span className="text-[8px] font-bold text-gray-400 block uppercase">TDS Withholding</span>
                          <span className="font-bold text-rose-500">-₹{selectedPayout.tds.toLocaleString()}</span>
                        </div>
                        <div className="col-span-2 pt-2 border-t border-gray-100 flex justify-between items-center">
                          <span className="text-[9px] font-extrabold text-gray-400 uppercase">Net Sourcing payout:</span>
                          <span className="text-sm font-extrabold text-emerald-600">₹{selectedPayout.netPayout.toLocaleString()}</span>
                        </div>
                      </div>

                      <div>
                        <label className="block text-gray-400 font-bold mb-1 uppercase text-[8px]">Transaction UTR reference number</label>
                        <input type="text" className="w-full p-2.5 border rounded-xl font-mono" defaultValue={selectedPayout.utr} placeholder="Enter banking UTR (e.g. UTR11223344)" onChange={e => selectedPayout.utr = e.target.value} />
                      </div>
                      <div>
                        <label className="block text-gray-400 font-bold mb-1 uppercase text-[8px]">Commission status</label>
                        <select className="w-full p-2.5 border rounded-xl" defaultValue={selectedPayout.status} onChange={e => selectedPayout.status = e.target.value}>
                          <option value="Pending Approval">Pending Approval</option>
                          <option value="Approved">Approved</option>
                          <option value="Paid">Paid / Released</option>
                          <option value="Rejected">Rejected</option>
                        </select>
                      </div>
                    </div>

                    <div className="p-4 bg-gray-50 border-t border-gray-100 sticky bottom-0 z-10 flex justify-end gap-2">
                      <button className="px-4 py-2 border bg-white rounded-xl font-bold" onClick={() => setSelectedPayout(null)}>Cancel</button>
                      <button 
                        className="px-4 py-2 bg-[#0A1F5C] hover:bg-[#1E73FF] text-white font-bold rounded-xl"
                        onClick={() => {
                          handleSavePayout(selectedPayout.id, selectedPayout);
                          setSelectedPayout(null);
                        }}
                      >
                        Save Payout
                      </button>
                    </div>
                  </div>
                </div>
              )}
            </motion.div>
          )}

          {/* ========================================================
              COMMON: Candidates CRM Database View
              ======================================================== */}
          {activeTab === 'Candidates Database' && (
            <motion.div 
              key="candidates-database"
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -15 }}
              className="bg-white p-6 rounded-3xl border border-gray-100 shadow-sm space-y-6"
            >
              <div className="flex justify-between items-center border-b border-gray-50 pb-4">
                <div>
                  <h4 className="font-extrabold text-[#0A1F5C] text-lg">Candidates CRM Database</h4>
                  <p className="text-xs text-gray-400">Searchable candidate tracking unique ID protocols</p>
                </div>
                <div className="relative">
                  <Search className="absolute left-3 top-2.5 h-4 w-4 text-gray-400" />
                  <input 
                    type="text" 
                    placeholder="Search Candidate ID or technical skills..."
                    value={candidateSearch}
                    onChange={(e) => setCandidateSearch(e.target.value)}
                    className="pl-9 pr-4 py-2 border border-gray-200 rounded-xl text-xs focus:outline-none focus:border-[#1E73FF] w-64"
                  />
                </div>
              </div>

              <div className="overflow-x-auto">
                <table className="w-full text-xs text-left text-gray-500">
                  <thead className="text-[10px] text-gray-400 uppercase bg-[#F5F7FB] border-b border-gray-100">
                    <tr>
                      <th className="px-4 py-3">Candidate ID</th>
                      <th className="px-4 py-3">Name</th>
                      <th className="px-4 py-3">Skills</th>
                      <th className="px-4 py-3">Notice Period</th>
                      <th className="px-4 py-3">Source Recruiter</th>
                      <th className="px-4 py-3">Status</th>
                      <th className="px-4 py-3 text-right">Actions</th>
                    </tr>
                  </thead>
                  <tbody>
                    {candidates.filter(c => c.id.toLowerCase().includes(candidateSearch.toLowerCase()) || c.name.toLowerCase().includes(candidateSearch.toLowerCase())).map(cand => (
                      <tr key={cand.id} className="border-b border-gray-50 hover:bg-gray-50/50">
                        <td className="px-4 py-3 font-mono font-bold text-gray-900">
                          {cand.id}
                        </td>
                        <td className="px-4 py-3 font-bold text-gray-800">
                          {cand.name}
                        </td>
                        <td className="px-4 py-3">
                          <div className="flex flex-wrap gap-1">
                            {cand.skills.map(skill => (
                              <span key={skill} className="bg-[#F5F7FB] text-slate-600 text-[9px] px-1.5 py-0.5 rounded font-semibold">{skill}</span>
                            ))}
                          </div>
                        </td>
                        <td className="px-4 py-3">
                          {cand.noticePeriod} Days notice
                        </td>
                        <td className="px-4 py-3 text-gray-500">
                          {cand.recruiterName} ({cand.recruiterType})
                        </td>
                        <td className="px-4 py-3">
                          <span className="bg-indigo-50 text-indigo-600 px-2 py-0.5 rounded text-[10px] font-bold">
                            {cand.status}
                          </span>
                        </td>
                        <td className="px-4 py-3 text-right">
                          <button 
                            onClick={() => setSelectedCandidate(cand)}
                            className="px-2.5 py-1 bg-[#0A1F5C] hover:bg-[#1E73FF] text-white text-[10px] font-bold rounded-lg transition-colors"
                          >
                            View Profile
                          </button>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </motion.div>
          )}

          {/* ========================================================
              COMMON: Client CRM & Job Openings
              ======================================================== */}
          {activeTab === 'CRM & Jobs' && (
            <motion.div 
              key="crm-jobs"
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -15 }}
              className="space-y-8"
            >
              {/* Clients CRM matrix */}
              <div className="bg-white p-6 rounded-3xl border border-gray-100 shadow-sm space-y-6">
                <div className="flex justify-between items-center border-b border-gray-50 pb-4">
                  <div>
                    <h4 className="font-extrabold text-[#0A1F5C] text-lg">Clients Matrix CRM</h4>
                    <p className="text-xs text-gray-400 font-medium">Tracking legal placement agreements and contractual billing milestones</p>
                  </div>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                  {clients.map(c => (
                    <div key={c.id} className="p-5 rounded-2xl border border-gray-100 hover:shadow-md transition-shadow relative">
                      <h5 className="font-extrabold text-sm text-[#0A1F5C]">{c.name}</h5>
                      <span className="text-[10px] text-gray-400 block mt-1">ID: {c.id} • Contact: {c.contactPerson}</span>
                      
                      <div className="grid grid-cols-2 gap-4 mt-4 text-xs">
                        <div>
                          <span className="text-[10px] text-gray-400 block font-semibold uppercase">Openings</span>
                          <span className="font-bold text-[#0A1F5C]">{c.openingsCount} active</span>
                        </div>
                        <div>
                          <span className="text-[10px] text-gray-400 block font-semibold uppercase">Pending Invoice</span>
                          <span className="font-bold text-rose-500">₹{c.invoiceBalance.toLocaleString('en-IN')}</span>
                        </div>
                      </div>

                      <div className="pt-3 border-t border-gray-50 mt-4 text-[10px] text-gray-500 font-medium space-y-1">
                        <p className="font-semibold text-gray-700">Billing Milestones:</p>
                        {c.billingMilestones?.map((m, idx) => <p key={idx}>• {m}</p>)}
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              {/* Active Jobs list */}
              <div className="bg-white p-6 rounded-3xl border border-gray-100 shadow-sm space-y-4">
                <h4 className="font-extrabold text-[#0A1F5C] text-lg">Active Job Orders Marketplace</h4>
                
                <div className="space-y-4">
                  {jobOrders.map(job => (
                    <div key={job.id} className="flex flex-col md:flex-row md:items-center justify-between py-3 border-b border-gray-50 last:border-0 hover:bg-gray-50/20 px-2 rounded-xl transition-colors">
                      <div>
                        <h5 className="font-bold text-xs text-[#0A1F5C]">{job.position} ({job.id})</h5>
                        <span className="text-[10px] text-gray-400">Client: {job.clientName} • Department: {job.department} • Exp: {job.experienceRequired}</span>
                      </div>
                      <div className="flex items-center gap-6 text-xs font-semibold">
                        <span className="text-gray-600">{job.location}</span>
                        <span className="text-[#0A1F5C]">{job.salaryBracket}</span>
                        <span className={`px-2 py-0.5 rounded-full text-[9px] font-bold uppercase ${job.priorityIndex === 'High' ? 'bg-rose-50 text-rose-600' : 'bg-amber-50 text-amber-600'}`}>
                          {job.priorityIndex}
                        </span>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </motion.div>
          )}

        </AnimatePresence>

        {/* --- MODALS & DRAWER SCREENS --- */}

        {/* Modal: Candidate Details with dynamic Aadhaar/PAN masking safeguards */}
        {selectedCandidate && (
          <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/40 backdrop-blur-sm">
            <div className="bg-white w-full max-w-xl rounded-2xl shadow-xl overflow-hidden border border-gray-100 animate-in fade-in-50 zoom-in-95">
              <div className="p-5 bg-[#0A1F5C] text-white flex justify-between items-center">
                <div>
                  <h4 className="font-bold text-sm">{selectedCandidate.name} ({selectedCandidate.id})</h4>
                  <p className="text-[10px] opacity-90">{selectedCandidate.currentCompany} • {selectedCandidate.experience} Years experience</p>
                </div>
                <button onClick={() => setSelectedCandidate(null)} className="text-white text-lg">&times;</button>
              </div>

              <div className="p-6 space-y-6 max-h-[480px] overflow-y-auto">
                <div className="grid grid-cols-2 gap-4 text-xs border-b border-gray-50 pb-4">
                  <div>
                    <span className="text-[10px] text-gray-400 block font-bold uppercase">Mobile Number</span>
                    <span className="font-semibold text-gray-800">{selectedCandidate.mobile}</span>
                  </div>
                  <div>
                    <span className="text-[10px] text-gray-400 block font-bold uppercase">Email Address</span>
                    <span className="font-semibold text-gray-800">{selectedCandidate.email}</span>
                  </div>
                  
                  {/* Sensitive Identity Masking Safeguards */}
                  <div>
                    <span className="text-[10px] text-gray-400 block font-bold uppercase">PAN Number</span>
                    <span className="font-mono text-gray-800 font-bold bg-slate-50 px-2 py-0.5 rounded border border-gray-100 flex items-center gap-1.5 w-fit">
                      {selectedCandidate.pan}
                      {!(currentUser.role === 'Super Admin' || currentUser.role === 'Admin') && <Lock className="h-3 w-3 text-rose-500" />}
                    </span>
                  </div>
                  <div>
                    <span className="text-[10px] text-gray-400 block font-bold uppercase">Aadhaar Identifier</span>
                    <span className="font-mono text-gray-800 font-bold bg-slate-50 px-2 py-0.5 rounded border border-gray-100 flex items-center gap-1.5 w-fit">
                      {selectedCandidate.aadhaar}
                      {!(currentUser.role === 'Super Admin' || currentUser.role === 'Admin') && <Lock className="h-3 w-3 text-rose-500" />}
                    </span>
                  </div>
                </div>

                {/* Candidate Pipeline Logs */}
                <div className="space-y-3">
                  <h5 className="font-extrabold text-[10px] text-[#0A1F5C] uppercase tracking-wider">Candidate Pipeline Audit Logs</h5>
                  <div className="border-l border-gray-100 pl-4 space-y-3">
                    {selectedCandidate.logs?.map((log, idx) => (
                      <div key={idx} className="relative text-xs">
                        <span className="absolute -left-[20px] top-1.5 h-2 w-2 bg-indigo-500 rounded-full border-2 border-white"></span>
                        <p className="font-semibold text-gray-800">Stage: {log.from || 'Submission'} ➔ {log.to}</p>
                        <span className="text-[9px] text-gray-400">By {log.user} • {new Date(log.timestamp).toLocaleString()}</span>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          </div>
        )}

        {/* Modal: Provision Staff */}
        {showProvisionModal && (
          <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/40 backdrop-blur-sm">
            <form onSubmit={handleProvisionStaff} className="bg-white w-full max-w-md rounded-2xl shadow-xl overflow-hidden border border-gray-100 animate-in fade-in-50 zoom-in-95">
              <div className="p-4 bg-[#0A1F5C] text-white flex justify-between items-center">
                <h4 className="font-bold text-sm">Provision Unlimited Staff Account</h4>
                <button type="button" onClick={() => setShowProvisionModal(false)} className="text-white text-lg">&times;</button>
              </div>
              <div className="p-6 space-y-4">
                <div className="space-y-1">
                  <label className="text-[11px] font-bold text-gray-400 uppercase block">Full Name</label>
                  <input 
                    type="text" 
                    required 
                    value={staffForm.name} 
                    onChange={(e) => setStaffForm({...staffForm, name: e.target.value})} 
                    className="w-full px-3 py-2 border border-gray-200 rounded-xl text-xs outline-none focus:border-[#1E73FF]" 
                  />
                </div>
                <div className="space-y-1">
                  <label className="text-[11px] font-bold text-gray-400 uppercase block">Email Address</label>
                  <input 
                    type="email" 
                    required 
                    value={staffForm.email} 
                    onChange={(e) => setStaffForm({...staffForm, email: e.target.value})} 
                    className="w-full px-3 py-2 border border-gray-200 rounded-xl text-xs outline-none focus:border-[#1E73FF]" 
                  />
                </div>
                <div className="grid grid-cols-2 gap-2">
                  <div className="space-y-1">
                    <label className="text-[11px] font-bold text-gray-400 uppercase block">Preset Role</label>
                    <select 
                      value={staffForm.role} 
                      onChange={(e) => setStaffForm({...staffForm, role: e.target.value})} 
                      className="w-full px-3 py-2 border border-gray-200 bg-white rounded-xl text-xs outline-none"
                    >
                      <option value="Admin">Admin</option>
                      <option value="Team Leader">Team Leader</option>
                      <option value="Recruiter (Internal Staff)">Staff Recruiter</option>
                      <option value="HR Executive">HR Executive</option>
                      <option value="Finance">Finance</option>
                    </select>
                  </div>
                  <div className="space-y-1">
                    <label className="text-[11px] font-bold text-gray-400 uppercase block">Department</label>
                    <input 
                      type="text" 
                      required 
                      value={staffForm.department} 
                      onChange={(e) => setStaffForm({...staffForm, department: e.target.value})} 
                      className="w-full px-3 py-2 border border-gray-200 rounded-xl text-xs outline-none" 
                    />
                  </div>
                </div>

                <button type="submit" className="w-full py-2.5 bg-[#0A1F5C] hover:bg-[#1E73FF] text-white text-xs font-bold rounded-xl transition-colors">
                  Provision Account
                </button>
              </div>
            </form>
          </div>
        )}

      </main>

      {/* Mandatory Corporate Footer & Identity Lockup */}
      <footer className="w-full border-t border-gray-100 bg-[#F5F7FB] py-6 text-xs text-gray-400">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col md:flex-row items-center justify-between gap-4">
          <div className="flex flex-col items-center md:items-start select-none">
            <span className="font-bold text-[#0A1F5C] text-xs">Land Of Jobs RecruitOps Platform</span>
            <span className="text-[10px] mt-1">SaaS Talentsphere (Production Active)</span>
          </div>
          <div className="text-center md:text-right select-none">
            <p>Product of: <span className="font-semibold text-[#0A1F5C]">LOJ Placement Services Private Limited</span></p>
            <p className="mt-1">Created by: <span className="font-semibold text-[#0A1F5C]">Craact Technologies</span></p>
          </div>
        </div>
      </footer>
    </div>
  );
}
