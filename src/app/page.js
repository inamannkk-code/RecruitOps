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

  // Listen for Ctrl+K Cmd+K Command Palette triggers
  useEffect(() => {
    const handleKeyDown = (e) => {
      if ((e.metaKey || e.ctrlKey) && e.key === 'k') {
        e.preventDefault();
        setShowCommandPalette(prev => !prev);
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
              <img src={currentUser.photo} className="h-8 w-8 rounded-full border border-gray-100 object-cover" />
              <div className="hidden md:flex flex-col">
                <span className="text-xs font-bold text-[#0A1F5C] leading-none">{currentUser.name}</span>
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
              className="space-y-8"
            >
              {/* Main KPIs Row */}
              <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
                <div className="bg-[#F5F7FB] p-5 rounded-2xl border border-gray-100">
                  <span className="text-[9px] text-gray-400 block uppercase font-bold">Total Candidates</span>
                  <h3 className="text-2xl font-extrabold text-[#0A1F5C] mt-1">{candidates.length + 12}</h3>
                </div>
                <div className="bg-[#F5F7FB] p-5 rounded-2xl border border-gray-100">
                  <span className="text-[9px] text-gray-400 block uppercase font-bold">Client Companies</span>
                  <h3 className="text-2xl font-extrabold text-[#0A1F5C] mt-1">{clients.length}</h3>
                </div>
                <div className="bg-[#F5F7FB] p-5 rounded-2xl border border-gray-100">
                  <span className="text-[9px] text-gray-400 block uppercase font-bold">Sourcing Partners</span>
                  <h3 className="text-2xl font-extrabold text-[#0A1F5C] mt-1">12 Partners</h3>
                </div>
                <div className="bg-[#F5F7FB] p-5 rounded-2xl border border-gray-100">
                  <span className="text-[9px] text-gray-400 block uppercase font-bold">GST/TDS Managed</span>
                  <h3 className="text-2xl font-extrabold text-[#0A1F5C] mt-1">₹{payouts.reduce((sum, p) => sum + p.tds, 0).toLocaleString('en-IN')}</h3>
                </div>
              </div>

              {/* Dynamic checkmark permissions table (Admin provisioning) */}
              <div className="bg-white p-6 rounded-3xl border border-gray-100 shadow-sm space-y-6">
                <div className="flex justify-between items-center border-b border-gray-50 pb-4">
                  <div>
                    <h4 className="font-extrabold text-[#0A1F5C] text-lg">Dynamic Permissions & Employee Provisioning Grid</h4>
                    <p className="text-xs text-gray-400 font-medium">Click columns checkmarks to dynamically enable/disable granular features in real-time</p>
                  </div>
                  <button 
                    onClick={() => setShowProvisionModal(true)}
                    className="flex items-center gap-2 px-3 py-1.5 bg-[#0A1F5C] hover:bg-[#1E73FF] text-white text-xs font-bold rounded-xl transition-colors"
                  >
                    <Plus className="h-4 w-4" /> Provision Staff Account
                  </button>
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
                          
                          {/* Dynamic checkboxes */}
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
