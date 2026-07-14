import fs from 'fs';
import path from 'path';
import mongoose from 'mongoose';

// Paths for JSON database
const DATA_DIR = path.join(process.cwd(), 'src', 'data');
const DB_FILE = path.join(DATA_DIR, 'db.json');

// Ensure data directory exists
if (!fs.existsSync(DATA_DIR)) {
  fs.mkdirSync(DATA_DIR, { recursive: true });
}

// Generate Alphanumeric standard IDs
function generateStaffId(index) {
  // LOJ-STAF-2026-[Hex]
  const hex = index.toString(16).toUpperCase().padStart(4, '0');
  return `LOJ-STAF-2026-${hex}`;
}

function generateCandidateId() {
  // LOJ-CAND-2026-[Random 5 Digit]
  const rand = Math.floor(10000 + Math.random() * 90000);
  return `LOJ-CAND-2026-${rand}`;
}

function generateClientId(index) {
  // LOJ-CLI-2026-[3 Digit]
  const padded = index.toString().padStart(3, '0');
  return `LOJ-CLI-2026-${padded}`;
}

// Permissions Template containing all 14 flags
const DEFAULT_PERMISSIONS = {
  // Candidate
  canViewCandidates: true,
  canScheduleInterviews: true,
  canUpdateStatus: true,
  canDeleteCandidate: true,
  canDownloadResumes: true,
  // Finance
  canViewRevenue: true,
  canViewPayments: true,
  canConfigureCommissions: true,
  // DB Ops
  canExportDatabase: true,
  // Management
  canManageCompanies: true,
  canManageStaff: true,
  canManageRecruiters: true,
  canManageFreelancers: true,
  canApproveResumeForwarding: true
};

const SEED_USERS = [];

// Seed 2 Admins
SEED_USERS.push({
  id: generateStaffId(3659), // LOJ-STAF-2026-0E4B
  name: 'Alok Sharma',
  email: 'alok.admin@landofjobs.com',
  role: 'Super Admin',
  photo: 'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=80&h=80&fit=crop&crop=face',
  department: 'Administration',
  targets: { hires: 20, revenue: 500000 },
  metrics: { placements: 145, revenueGenerated: 3400000 },
  permissions: { ...DEFAULT_PERMISSIONS }
});

SEED_USERS.push({
  id: generateStaffId(3660), // LOJ-STAF-2026-0E4C
  name: 'Riya Patel',
  email: 'riya.admin@landofjobs.com',
  role: 'Admin',
  photo: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=80&h=80&fit=crop&crop=face',
  department: 'Administration',
  targets: { hires: 15, revenue: 300000 },
  metrics: { placements: 92, revenueGenerated: 2100000 },
  permissions: { 
    ...DEFAULT_PERMISSIONS,
    canDeleteCandidate: false,
    canExportDatabase: false,
    canManageStaff: false
  }
});

// Seed 3 Team Leaders
const tlNames = ['Vikram Singh', 'Akash Mehta', 'Shreya Ghoshal'];
tlNames.forEach((name, idx) => {
  SEED_USERS.push({
    id: generateStaffId(3674 + idx), // LOJ-STAF-2026-0E5A, 0E5B, 0E5C
    name,
    email: `${name.toLowerCase().replace(/\s+/g, '')}@landofjobs.com`,
    role: 'Team Leader',
    photo: `https://images.unsplash.com/photo-${1500000000000 + idx * 1000000}?w=80&h=80&fit=crop&crop=face`,
    department: 'Recruitment Management',
    targets: { hires: 25, revenue: 150000 },
    metrics: { placements: 48, revenueGenerated: 980000 },
    permissions: {
      canViewCandidates: true,
      canScheduleInterviews: true,
      canUpdateStatus: true,
      canDeleteCandidate: false,
      canDownloadResumes: true,
      canViewRevenue: false,
      canViewPayments: false,
      canConfigureCommissions: false,
      canExportDatabase: false,
      canManageCompanies: false,
      canManageStaff: false,
      canManageRecruiters: true,
      canManageFreelancers: false,
      canApproveResumeForwarding: true
    }
  });
});

// Seed 8 Internal Recruiters
const recNames = ['Neha Gupta', 'Rohan Joshi', 'Snehal Sawant', 'Vivek Sharma', 'Preeti Sen', 'Kunal Shah', 'Meera Nair', 'Rahul Bose'];
recNames.forEach((name, idx) => {
  SEED_USERS.push({
    id: generateStaffId(3690 + idx), // LOJ-STAF-2026-0E6A...
    name,
    email: `${name.toLowerCase().replace(/\s+/g, '')}@landofjobs.com`,
    role: 'Recruiter (Internal Staff)',
    photo: 'https://images.unsplash.com/photo-1535713875002-d1d0cf377fde?w=80&h=80&fit=crop&crop=face',
    department: 'Recruitment Operations',
    targets: { hires: 10, calls: 500 },
    metrics: { placements: 24, callsMade: 1850 },
    permissions: {
      canViewCandidates: true,
      canScheduleInterviews: true,
      canUpdateStatus: true,
      canDeleteCandidate: false,
      canDownloadResumes: true,
      canViewRevenue: false,
      canViewPayments: false,
      canConfigureCommissions: false,
      canExportDatabase: false,
      canManageCompanies: false,
      canManageStaff: false,
      canManageRecruiters: false,
      canManageFreelancers: false,
      canApproveResumeForwarding: false
    }
  });
});

// Seed 4 HR Executives
const hrNames = ['Sanjay Dutt', 'Deepa Rani', 'Pooja Hegde', 'Arjun Kapoor'];
hrNames.forEach((name, idx) => {
  SEED_USERS.push({
    id: generateStaffId(3722 + idx), // LOJ-STAF-2026-0E8A...
    name,
    email: `${name.toLowerCase().replace(/\s+/g, '')}@landofjobs.com`,
    role: 'HR Executive',
    photo: 'https://images.unsplash.com/photo-1570295999919-56ceb5ecca61?w=80&h=80&fit=crop&crop=face',
    department: 'Human Resources',
    targets: { screenings: 50 },
    metrics: { screeningsCompleted: 120 },
    permissions: {
      canViewCandidates: true,
      canScheduleInterviews: false,
      canUpdateStatus: true,
      canDeleteCandidate: false,
      canDownloadResumes: false,
      canViewRevenue: false,
      canViewPayments: false,
      canConfigureCommissions: false,
      canExportDatabase: false,
      canManageCompanies: false,
      canManageStaff: false,
      canManageRecruiters: false,
      canManageFreelancers: false,
      canApproveResumeForwarding: false
    }
  });
});

// Seed 2 Finance Accounts
const finNames = ['Priya Iyer', 'Nitin Gadkari'];
finNames.forEach((name, idx) => {
  SEED_USERS.push({
    id: generateStaffId(3738 + idx), // LOJ-STAF-2026-0E9A, 0E9B
    name,
    email: `${name.toLowerCase().replace(/\s+/g, '')}@landofjobs.com`,
    role: 'Finance',
    photo: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=80&h=80&fit=crop&crop=face',
    department: 'Finance & Accounts',
    targets: { payoutsProcessed: 100 },
    metrics: { payoutsCompleted: 240 },
    permissions: {
      canViewCandidates: false,
      canScheduleInterviews: false,
      canUpdateStatus: false,
      canDeleteCandidate: false,
      canDownloadResumes: false,
      canViewRevenue: true,
      canViewPayments: true,
      canConfigureCommissions: true,
      canExportDatabase: false,
      canManageCompanies: false,
      canManageStaff: false,
      canManageRecruiters: false,
      canManageFreelancers: true,
      canApproveResumeForwarding: false
    }
  });
});

// Seed 12 Freelance Partners (Sourcing Partners)
const partnerNames = [
  'Rahul Kumar', 'Anita Desai', 'Amit Trivedi', 'Divya Teja', 'Suresh Raina',
  'Rohit Sharma', 'Virat Kohli', 'MS Dhoni', 'Jasprit Bumrah', 'Hardik Pandya',
  'Ravindra Jadeja', 'KL Rahul'
];

const tiers = ['Bronze Recruiter', 'Silver', 'Gold', 'Diamond', 'Elite Partner', 'Platinum Partner'];
const specializations = ['IT', 'Healthcare', 'Finance', 'Insurance', 'Manufacturing', 'Sales', 'BPO', 'Executive', 'Bulk'];

partnerNames.forEach((name, idx) => {
  SEED_USERS.push({
    id: `LOJ-PART-2026-${(idx + 1).toString().padStart(4, '0')}`,
    name,
    email: `${name.toLowerCase().replace(/\s+/g, '')}@gmail.com`,
    role: 'Freelancer',
    photo: 'https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=80&h=80&fit=crop&crop=face',
    department: 'Freelance Partner Network',
    
    // Gamification & Profile Vault (Partner specific fields)
    gamification: {
      tier: tiers[idx % tiers.length],
      points: (idx + 1) * 350,
      referralLink: `https://landofjobs.com/join?ref=LOJ-REF-PART-${idx + 1}`,
      referralsCount: idx,
      badges: ['Top Performer', 'Fast Recruiter', 'Referral Champion'].slice(0, (idx % 3) + 1)
    },
    profileVault: {
      fathersName: 'Senior ' + name.split(' ')[1],
      dob: `19${85 + (idx % 10)}-05-15`,
      gender: idx % 2 === 0 ? 'Male' : 'Female',
      languages: ['English', 'Hindi', idx % 2 === 0 ? 'Tamil' : 'Marathi'],
      bloodGroup: ['A+', 'B+', 'O+', 'AB-'][idx % 4],
      emergencyContact: `+91998877${idx.toString().padStart(4, '0')}`,
      address: `Street ${idx + 1}, Indiranagar, Bengaluru, 560038`,
      specialization: [specializations[idx % specializations.length], specializations[(idx + 2) % specializations.length]],
      capacityTargets: 5 + (idx % 5),
    },
    bankDetails: {
      accountHolderName: name,
      accountNumber: `50100445588${idx.toString().padStart(3, '0')}`,
      ifsc: 'HDFC0000124',
      upiId: `${name.toLowerCase().replace(/\s+/g, '')}@okaxis`,
      pan: `ABCDE${1000 + idx}F`,
      gst: idx % 3 === 0 ? `29ABCDE${1000 + idx}F1Z4` : '',
      tdsConfig: '10% Individual Sourcing'
    },
    verificationVault: {
      aadhaar: `4556677889${idx.toString().padStart(2, '0')}`,
      pan: `ABCDE${1000 + idx}F`,
      passport: `Z${558899 + idx}`,
      driverLicense: `KA-03-2026-${1000 + idx}`
    },
    agreementStatus: idx % 4 === 0 ? 'Renew Required' : 'Accepted',
    
    targets: { submissions: 15, placements: 2 },
    metrics: {
      submissionsMade: (idx + 1) * 6,
      placementsCompleted: Math.floor(idx / 2),
      lifetimeEarnings: Math.floor(idx / 2) * 5000,
      pendingCommissions: idx % 2 === 0 ? 5000 : 0
    },
    permissions: {
      canViewCandidates: false,
      canScheduleInterviews: false,
      canUpdateStatus: false,
      canDeleteCandidate: false,
      canDownloadResumes: false,
      canViewRevenue: false,
      canViewPayments: false,
      canConfigureCommissions: false,
      canExportDatabase: false,
      canManageCompanies: false,
      canManageStaff: false,
      canManageRecruiters: false,
      canManageFreelancers: false,
      canApproveResumeForwarding: false
    }
  });
});

// Seed 6 Clients (CRM Companies)
const SEED_CLIENTS = [];
const clientCompanies = ['Acme Software', 'MediCare Health', 'Global Insurance Corp', 'Zella Tech Ltd', 'Apex Retail Solutions', 'Turing Automotive'];
clientCompanies.forEach((name, idx) => {
  SEED_CLIENTS.push({
    id: generateClientId(101 + idx), // LOJ-CLI-2026-101...
    name,
    contactPerson: ['John Doe', 'Sarah Connor', 'Steve Rogers', 'Bruce Banner', 'Tony Stark', 'Clark Kent'][idx],
    email: `recruiting@${name.toLowerCase().replace(/\s+/g, '')}.com`,
    phone: `+9180412233${idx.toString().padStart(2, '0')}`,
    invoiceBalance: idx % 2 === 0 ? (idx + 1) * 25000 : 0,
    agreementUrl: '#',
    openingsCount: 0,
    pastPlacements: [`LOJ-CAND-2026-${89410 + idx}`],
    billingMilestones: [`Milestone Q1: ₹${(idx+1)*50000} Paid`, `Milestone Q2: Pending`],
    meetingNotes: `Client agreement signed on 2026-01-10. Standard IT hiring rates: 8.33%`,
    createdAt: new Date(Date.now() - idx * 10 * 24 * 60 * 60 * 1000).toISOString()
  });
});

// Seed 10 Job Orders
const SEED_JOBS = [
  { id: 'LOJ-JOB-2026-001', position: 'Senior React Developer', department: 'IT', clientId: 'LOJ-CLI-2026-101', clientName: 'Acme Software', location: 'Bengaluru', salaryBracket: '18 - 24 LPA', experienceRequired: '5-8 Years', skillTags: ['React', 'Next.js', 'Tailwind'], totalOpenings: 3, priorityIndex: 'High', hiringManager: 'Marcus Aurelius', assignedStaff: ['Neha Gupta', 'Vikram Singh'], status: 'Active' },
  { id: 'LOJ-JOB-2026-002', position: 'Data Scientist', department: 'IT', clientId: 'LOJ-CLI-2026-101', clientName: 'Acme Software', location: 'Remote', salaryBracket: '22 - 30 LPA', experienceRequired: '4+ Years', skillTags: ['Python', 'PyTorch', 'SQL'], totalOpenings: 1, priorityIndex: 'High', hiringManager: 'Marcus Aurelius', assignedStaff: ['Rohan Joshi'], status: 'Active' },
  { id: 'LOJ-JOB-2026-003', position: 'Head Nurse Nurse Practitioner', department: 'Healthcare', clientId: 'LOJ-CLI-2026-102', clientName: 'MediCare Health', location: 'Mumbai', salaryBracket: '6 - 9 LPA', experienceRequired: '5+ Years', skillTags: ['ICU Care', 'Administration'], totalOpenings: 5, priorityIndex: 'Medium', hiringManager: 'Florence Nightingale', assignedStaff: ['Snehal Sawant'], status: 'Active' },
  { id: 'LOJ-JOB-2026-004', position: 'Underwriting Lead', department: 'Insurance', clientId: 'LOJ-CLI-2026-103', clientName: 'Global Insurance Corp', location: 'Delhi NCR', salaryBracket: '12 - 16 LPA', experienceRequired: '6-9 Years', skillTags: ['Risk Assessment', 'Underwriting'], totalOpenings: 2, priorityIndex: 'Medium', hiringManager: 'Tony Stark', assignedStaff: ['Neha Gupta'], status: 'Active' },
  { id: 'LOJ-JOB-2026-005', position: 'Backend Node Engineer', department: 'IT', clientId: 'LOJ-CLI-2026-104', clientName: 'Zella Tech Ltd', location: 'Hyderabad', salaryBracket: '10 - 15 LPA', experienceRequired: '3-6 Years', skillTags: ['Node.js', 'Express', 'MongoDB'], totalOpenings: 2, priorityIndex: 'Low', hiringManager: 'Bruce Banner', assignedStaff: ['Vivek Sharma'], status: 'Active' },
  { id: 'LOJ-JOB-2026-006', position: 'Retail Ops Specialist', department: 'Sales', clientId: 'LOJ-CLI-2026-105', clientName: 'Apex Retail Solutions', location: 'Pune', salaryBracket: '8 - 12 LPA', experienceRequired: '2-4 Years', skillTags: ['Inventory', 'Sales Management'], totalOpenings: 4, priorityIndex: 'Medium', hiringManager: 'Clark Kent', assignedStaff: ['Preeti Sen'], status: 'Active' },
  { id: 'LOJ-JOB-2026-007', position: 'Embedded Systems Engineer', department: 'Manufacturing', clientId: 'LOJ-CLI-2026-106', clientName: 'Turing Automotive', location: 'Chennai', salaryBracket: '15 - 20 LPA', experienceRequired: '4+ Years', skillTags: ['C++', 'Microcontrollers', 'RTOS'], totalOpenings: 1, priorityIndex: 'High', hiringManager: 'Nikola Tesla', assignedStaff: ['Kunal Shah'], status: 'Active' },
  { id: 'LOJ-JOB-2026-008', position: 'Leadership Principal Consultant', department: 'Leadership', clientId: 'LOJ-CLI-2026-104', clientName: 'Zella Tech Ltd', location: 'Bengaluru', salaryBracket: '45 - 60 LPA', experienceRequired: '15+ Years', skillTags: ['SaaS Growth', 'Strategic Planning'], totalOpenings: 1, priorityIndex: 'High', hiringManager: 'Bill Gates', assignedStaff: ['Alok Sharma', 'Vikram Singh'], status: 'Active' },
  { id: 'LOJ-JOB-2026-009', position: 'Quality Control Lead', department: 'Healthcare', clientId: 'LOJ-CLI-2026-102', clientName: 'MediCare Health', location: 'Chennai', salaryBracket: '7 - 10 LPA', experienceRequired: '4+ Years', skillTags: ['Clinical Lab', 'Auditing'], totalOpenings: 2, priorityIndex: 'Low', hiringManager: 'Florence Nightingale', assignedStaff: ['Meera Nair'], status: 'Active' },
  { id: 'LOJ-JOB-2026-010', position: 'Insurance Claims Executive', department: 'Insurance', clientId: 'LOJ-CLI-2026-103', clientName: 'Global Insurance Corp', location: 'Kolkata', salaryBracket: '4 - 6 LPA', experienceRequired: '1-3 Years', skillTags: ['Claims Settlement'], totalOpenings: 8, priorityIndex: 'High', hiringManager: 'Steve Rogers', assignedStaff: ['Rahul Bose'], status: 'Active' }
];

// Update openingsCount on seed clients based on jobs
SEED_JOBS.forEach(job => {
  const client = SEED_CLIENTS.find(c => c.id === job.clientId);
  if (client) {
    client.openingsCount += 1;
  }
});

// Seed 15 Candidate Profiles
const candidateSectors = [
  { name: 'Amit Verma', email: 'amit.verma@gmail.com', skills: ['React', 'Next.js', 'Node.js'], currentCompany: 'Wipro', salary: 1400000, notice: 30, pan: 'ABCDE1234F', aadhaar: '112233445566', status: 'Sent To Client', recruiterId: 'LOJ-PART-2026-0001', recruiterName: 'Rahul Kumar', recruiterType: 'Freelancer', dept: 'IT' },
  { name: 'Sneha Rao', email: 'sneha.rao@gmail.com', skills: ['Python', 'SQL', 'Tableau'], currentCompany: 'TCS', salary: 800000, notice: 60, pan: 'FGHIJ5678K', aadhaar: '998877665544', status: 'Interview Scheduled (L1, L2, HR)', recruiterId: 'LOJ-STAF-2026-0E6A', recruiterName: 'Neha Gupta', recruiterType: 'Staff', dept: 'IT' },
  { name: 'Vikram Patel', email: 'vikram.patel@gmail.com', skills: ['Nursing', 'ICU Care', 'Patient Care'], currentCompany: 'Apollo Hospital', salary: 500000, notice: 15, pan: 'KLMNO9988L', aadhaar: '556677889900', status: 'Selected', recruiterId: 'LOJ-PART-2026-0002', recruiterName: 'Anita Desai', recruiterType: 'Freelancer', dept: 'Healthcare' },
  { name: 'Megha Nair', email: 'megha.nair@gmail.com', skills: ['Risk Assessment', 'Underwriting'], currentCompany: 'LIC India', salary: 1100000, notice: 90, pan: 'PQRST1234M', aadhaar: '443322119900', status: 'Joined', recruiterId: 'LOJ-STAF-2026-0E6A', recruiterName: 'Neha Gupta', recruiterType: 'Staff', dept: 'Insurance' },
  { name: 'Praveen Sen', email: 'praveen.sen@gmail.com', skills: ['SaaS Growth', 'Executive Management'], currentCompany: 'Microsoft', salary: 5200000, notice: 60, pan: 'UVWXY5678N', aadhaar: '887766551122', status: 'Offer Released', recruiterId: 'LOJ-PART-2026-0003', recruiterName: 'Amit Trivedi', recruiterType: 'Freelancer', dept: 'Leadership' },
  { name: 'Ananya Hegde', email: 'ananya.h@gmail.com', skills: ['C++', 'Microcontrollers', 'RTOS'], currentCompany: 'Bosch India', salary: 1600000, notice: 45, pan: 'ZABCD1234A', aadhaar: '990088776655', status: 'Screening Pending', recruiterId: 'LOJ-STAF-2026-0E6F', recruiterName: 'Kunal Shah', recruiterType: 'Staff', dept: 'Manufacturing' },
  { name: 'Karthik Raja', email: 'karthik.raja@gmail.com', skills: ['React', 'Next.js', 'Node.js'], currentCompany: 'Infosys', salary: 1200000, notice: 30, pan: 'BCDEF2345B', aadhaar: '889977665544', status: 'Resume Improved', recruiterId: 'LOJ-PART-2026-0004', recruiterName: 'Divya Teja', recruiterType: 'Freelancer', dept: 'IT' },
  { name: 'Shruti Iyer', email: 'shruti.iyer@gmail.com', skills: ['Clinical Lab', 'Auditing'], currentCompany: 'Metropolis Lab', salary: 850000, notice: 30, pan: 'CDEFG3456C', aadhaar: '776655443322', status: 'Client Submission Ready', recruiterId: 'LOJ-STAF-2026-0E7A', recruiterName: 'Meera Nair', recruiterType: 'Staff', dept: 'Healthcare' },
  { name: 'Rohit Balakrishnan', email: 'rohit.bala@gmail.com', skills: ['Claims Settlement'], currentCompany: 'SBI General', salary: 450000, notice: 60, pan: 'DEFGH4567D', aadhaar: '665544332211', status: 'Sent To Client', recruiterId: 'LOJ-STAF-2026-0E7B', recruiterName: 'Rahul Bose', recruiterType: 'Staff', dept: 'Insurance' },
  { name: 'Ayesha Khan', email: 'ayesha.k@gmail.com', skills: ['Sales Management', 'Retail'], currentCompany: 'Reliance Retail', salary: 750000, notice: 15, pan: 'EFGHI5678E', aadhaar: '554433221100', status: 'Submitted', recruiterId: 'LOJ-PART-2026-0005', recruiterName: 'Suresh Raina', recruiterType: 'Freelancer', dept: 'Sales' },
  { name: 'Aditya Birla', email: 'aditya.birla@gmail.com', skills: ['SaaS Growth', 'Strategic Planning'], currentCompany: 'Aditya Birla Group', salary: 4800000, notice: 90, pan: 'FGHIJ6789F', aadhaar: '443322110099', status: 'Interview Scheduled (L1, L2, HR)', recruiterId: 'LOJ-STAF-2026-0E5A', recruiterName: 'Vikram Singh', recruiterType: 'Staff', dept: 'Leadership' },
  { name: 'Tanvi Shah', email: 'tanvi.shah@gmail.com', skills: ['React', 'Node.js', 'MongoDB'], currentCompany: 'Cognizant', salary: 1350000, notice: 60, pan: 'GHIJK7890G', aadhaar: '332211009988', status: 'Screening Complete', recruiterId: 'LOJ-PART-2026-0006', recruiterName: 'Rohit Sharma', recruiterType: 'Freelancer', dept: 'IT' },
  { name: 'Manish Pandey', email: 'manish.p@gmail.com', skills: ['SQL', 'Python', 'Tableau'], currentCompany: 'Wipro', salary: 700000, notice: 30, pan: 'HIJKL8901H', aadhaar: '221100998877', status: 'Offer Accepted', recruiterId: 'LOJ-STAF-2026-0E6A', recruiterName: 'Neha Gupta', recruiterType: 'Staff', dept: 'IT' },
  { name: 'Kavita Krishnamurthy', email: 'kavita.k@gmail.com', skills: ['ICU Care', 'Patient Care'], currentCompany: 'Fortis Hospital', salary: 550000, notice: 15, pan: 'IJKLM9012I', aadhaar: '110099887766', status: 'Documentation', recruiterId: 'LOJ-PART-2026-0007', recruiterName: 'Virat Kohli', recruiterType: 'Freelancer', dept: 'Healthcare' },
  { name: 'Hardik Singh', email: 'hardik.s@gmail.com', skills: ['Claims Settlement'], currentCompany: 'Max Life', salary: 520000, notice: 30, pan: 'JKLMN0123J', aadhaar: '990011223344', status: 'Completed', recruiterId: 'LOJ-STAF-2026-0E7B', recruiterName: 'Rahul Bose', recruiterType: 'Staff', dept: 'Insurance' }
];

const SEED_CANDIDATES = candidateSectors.map((item, idx) => {
  return {
    id: `LOJ-CAND-2026-${(89410 + idx).toString()}`,
    name: item.name,
    mobile: `+91998800${idx.toString().padStart(4, '0')}`,
    email: item.email,
    skills: item.skills,
    experience: 3 + (idx % 5),
    currentCompany: item.currentCompany,
    salary: item.salary,
    noticePeriod: item.notice,
    resumeHash: `hash-${item.email.split('@')[0]}-${idx}`,
    linkedInUri: `https://linkedin.com/in/${item.name.toLowerCase().replace(/\s+/g, '')}`,
    pan: item.pan,
    aadhaar: item.aadhaar,
    status: item.status,
    recruiterId: item.recruiterId,
    recruiterName: item.recruiterName,
    recruiterType: item.recruiterType,
    remarks: `Candidate screened for ${item.dept} opening. Good technical skills.`,
    createdAt: new Date(Date.now() - idx * 5 * 24 * 60 * 60 * 1000).toISOString(),
    updatedAt: new Date(Date.now() - idx * 2 * 24 * 60 * 60 * 1000).toISOString(),
    logs: [
      { from: '', to: 'Submitted', timestamp: new Date(Date.now() - idx * 5 * 24 * 60 * 60 * 1000).toISOString(), user: item.recruiterName },
      { from: 'Submitted', to: item.status, timestamp: new Date(Date.now() - idx * 2 * 24 * 60 * 60 * 1000).toISOString(), user: 'Neha Gupta' }
    ]
  };
});

// Seed 10 Operational Tasks
const SEED_TASKS = [
  { id: 'LOJ-TSK-2026-001', title: 'Verify current salary slips', candidateId: 'LOJ-CAND-2026-89411', candidateName: 'Sneha Rao', type: 'Verify Salary', assignedTo: 'Neha Gupta', status: 'Pending', dueDate: new Date(Date.now() + 1 * 24 * 60 * 60 * 1000).toISOString(), createdAt: new Date().toISOString() },
  { id: 'LOJ-TSK-2026-002', title: 'Call candidate for notice confirmation', candidateId: 'LOJ-CAND-2026-89410', candidateName: 'Amit Verma', type: 'Call Candidate', assignedTo: 'Rohan Joshi', status: 'Pending', dueDate: new Date(Date.now() + 2 * 24 * 60 * 60 * 1000).toISOString(), createdAt: new Date().toISOString() },
  { id: 'LOJ-TSK-2026-003', title: 'Arrange L1 Interview round', candidateId: 'LOJ-CAND-2026-89411', candidateName: 'Sneha Rao', type: 'Arrange Interview', assignedTo: 'Neha Gupta', status: 'Completed', dueDate: new Date(Date.now() - 1 * 24 * 60 * 60 * 1000).toISOString(), createdAt: new Date().toISOString() },
  { id: 'LOJ-TSK-2026-004', title: 'Collect PAN/Aadhaar documents', candidateId: 'LOJ-CAND-2026-89412', candidateName: 'Vikram Patel', type: 'Collect Documents', assignedTo: 'Snehal Sawant', status: 'Pending', dueDate: new Date(Date.now() + 3 * 24 * 60 * 60 * 1000).toISOString(), createdAt: new Date().toISOString() },
  { id: 'LOJ-TSK-2026-005', title: 'Send reminder: Offer expiring tomorrow', candidateId: 'LOJ-CAND-2026-89414', candidateName: 'Praveen Sen', type: 'Client Reminder', assignedTo: 'Neha Gupta', status: 'Pending', dueDate: new Date(Date.now() + 1 * 24 * 60 * 60 * 1000).toISOString(), createdAt: new Date().toISOString() },
  { id: 'LOJ-TSK-2026-006', title: 'Follow-up regarding feedback scores', candidateId: 'LOJ-CAND-2026-89418', candidateName: 'Rohit Balakrishnan', type: 'Follow-up', assignedTo: 'Rahul Bose', status: 'Pending', dueDate: new Date().toISOString(), createdAt: new Date().toISOString() },
  { id: 'LOJ-TSK-2026-007', title: 'Confirm onboarding coordinates', candidateId: 'LOJ-CAND-2026-89413', candidateName: 'Megha Nair', type: 'Collect Documents', assignedTo: 'Neha Gupta', status: 'Completed', dueDate: new Date().toISOString(), createdAt: new Date().toISOString() },
  { id: 'LOJ-TSK-2026-008', title: 'Call candidate to discuss L2 schedule', candidateId: 'LOJ-CAND-2026-89420', candidateName: 'Aditya Birla', type: 'Call Candidate', assignedTo: 'Vikram Singh', status: 'Pending', dueDate: new Date(Date.now() + 1 * 24 * 60 * 60 * 1000).toISOString(), createdAt: new Date().toISOString() },
  { id: 'LOJ-TSK-2026-009', title: 'Verify client placement agreement details', candidateId: 'LOJ-CAND-2026-89413', candidateName: 'Megha Nair', type: 'Verify Salary', assignedTo: 'Alok Sharma', status: 'Completed', dueDate: new Date().toISOString(), createdAt: new Date().toISOString() },
  { id: 'LOJ-TSK-2026-010', title: 'Arrange onboarding check-in call', candidateId: 'LOJ-CAND-2026-89413', candidateName: 'Megha Nair', type: 'Follow-up', assignedTo: 'Priya Iyer', status: 'Pending', dueDate: new Date(Date.now() + 5 * 24 * 60 * 60 * 1000).toISOString(), createdAt: new Date().toISOString() }
];

// Seed 10 Commission Payouts (Finance records)
const SEED_PAYOUTS = [
  { id: 'LOJ-PAY-2026-55801', candidateId: 'LOJ-CAND-2026-89412', candidateName: 'Vikram Patel', recruiterId: 'LOJ-PART-2026-0002', recruiterName: 'Anita Desai', amount: 3500, tds: 350, gst: 0, netPayout: 3150, status: 'Approved', utr: 'UTR998877112', invoiceUrl: '#', createdAt: new Date(Date.now() - 2 * 24 * 60 * 60 * 1000).toISOString() },
  { id: 'LOJ-PAY-2026-55802', candidateId: 'LOJ-CAND-2026-89410', candidateName: 'Amit Verma', recruiterId: 'LOJ-PART-2026-0001', recruiterName: 'Rahul Kumar', amount: 5000, tds: 500, gst: 0, netPayout: 4500, status: 'Paid', utr: 'UTR112233445', invoiceUrl: '#', createdAt: new Date(Date.now() - 15 * 24 * 60 * 60 * 1000).toISOString() },
  { id: 'LOJ-PAY-2026-55803', candidateId: 'LOJ-CAND-2026-89414', candidateName: 'Praveen Sen', recruiterId: 'LOJ-PART-2026-0003', recruiterName: 'Amit Trivedi', amount: 25000, tds: 2500, gst: 4500, netPayout: 27000, status: 'Pending Approval', utr: '', invoiceUrl: '', createdAt: new Date().toISOString() },
  { id: 'LOJ-PAY-2026-55804', candidateId: 'LOJ-CAND-2026-89416', candidateName: 'Karthik Raja', recruiterId: 'LOJ-PART-2026-0004', recruiterName: 'Divya Teja', amount: 5000, tds: 500, gst: 0, netPayout: 4500, status: 'Pending Approval', utr: '', invoiceUrl: '', createdAt: new Date().toISOString() },
  { id: 'LOJ-PAY-2026-55805', candidateId: 'LOJ-CAND-2026-89423', candidateName: 'Kavita Krishnamurthy', recruiterId: 'LOJ-PART-2026-0007', recruiterName: 'Virat Kohli', amount: 3500, tds: 350, gst: 0, netPayout: 3150, status: 'Approved', utr: '', invoiceUrl: '#', createdAt: new Date().toISOString() }
];

const SEED_CONFIGS = [
  { id: 'comm-1', category: 'IT Hiring', type: 'Fixed', value: 5000 },
  { id: 'comm-2', category: 'Healthcare', type: 'Fixed', value: 3500 },
  { id: 'comm-3', category: 'Insurance', type: 'Fixed', value: 2500 },
  { id: 'comm-4', category: 'Leadership', type: 'Fixed', value: 25000 }
];

// Seed 5 Audit Logs
const SEED_LOGS = [
  { id: 'log-1', userId: 'LOJ-STAF-2026-0E4B', userName: 'Alok Sharma', userRole: 'Super Admin', action: 'SYSTEM_INITIALIZATION', details: 'Hydrated system demo database with 31 seed profiles and operational ledgers', timestamp: new Date(Date.now() - 5 * 24 * 60 * 60 * 1000).toISOString(), ip: '127.0.0.1', userAgent: 'Mozilla/5.0' },
  { id: 'log-2', userId: 'LOJ-PART-2026-0001', userName: 'Rahul Kumar', userRole: 'Freelancer', action: 'CREATE_CANDIDATE', details: 'Sourced candidate Amit Verma via resume AI parser ingestion', timestamp: new Date(Date.now() - 4 * 24 * 60 * 60 * 1000).toISOString(), ip: '192.168.1.1', userAgent: 'Chrome/120' },
  { id: 'log-3', userId: 'LOJ-STAF-2026-0E6A', userName: 'Neha Gupta', userRole: 'Recruiter (Internal Staff)', action: 'UPDATE_CANDIDATE', details: 'Transitioned Amit Verma: Submitted -> Sent To Client', timestamp: new Date(Date.now() - 3 * 24 * 60 * 60 * 1000).toISOString(), ip: '10.0.2.14', userAgent: 'Safari/17' },
  { id: 'log-4', userId: 'LOJ-STAF-2026-0E9A', userName: 'Priya Iyer', userRole: 'Finance', action: 'UPDATE_PAYOUT_STATUS', details: 'Approved payment tranche for candidate Amit Verma (₹4,500 net)', timestamp: new Date(Date.now() - 1 * 24 * 60 * 60 * 1000).toISOString(), ip: '192.168.20.100', userAgent: 'Edge/120' }
];

const ENTIRE_DB_SEED = {
  users: SEED_USERS,
  candidates: SEED_CANDIDATES,
  clients: SEED_CLIENTS,
  jobOrders: SEED_JOBS,
  tasks: SEED_TASKS,
  commissionConfigs: SEED_CONFIGS,
  commissionPayouts: SEED_PAYOUTS,
  auditLogs: SEED_LOGS
};

// Initialize JSON file database
function initJsonDb() {
  if (!fs.existsSync(DB_FILE)) {
    fs.writeFileSync(DB_FILE, JSON.stringify(ENTIRE_DB_SEED, null, 2));
  } else {
    // Read and verify schema sections
    try {
      const data = JSON.parse(fs.readFileSync(DB_FILE, 'utf8'));
      let modified = false;
      Object.keys(ENTIRE_DB_SEED).forEach(key => {
        if (!data[key] || data[key].length === 0) {
          data[key] = ENTIRE_DB_SEED[key];
          modified = true;
        }
      });
      if (modified) {
        fs.writeFileSync(DB_FILE, JSON.stringify(data, null, 2));
      }
    } catch (e) {
      // Re-write if corrupted
      fs.writeFileSync(DB_FILE, JSON.stringify(ENTIRE_DB_SEED, null, 2));
    }
  }
}

// Reset JSON database to seed data (called during Hydrate action)
export function resetAndHydrate() {
  fs.writeFileSync(DB_FILE, JSON.stringify(ENTIRE_DB_SEED, null, 2));
  console.log('Database successfully re-hydrated to 31 mock profiles.');
}

// Database helper functions (JSON Database Engine)
const jsonDb = {
  read: () => {
    initJsonDb();
    try {
      return JSON.parse(fs.readFileSync(DB_FILE, 'utf8'));
    } catch (e) {
      return ENTIRE_DB_SEED;
    }
  },
  write: (data) => {
    fs.writeFileSync(DB_FILE, JSON.stringify(data, null, 2));
  },
  
  find: (collection, query = {}) => {
    const data = jsonDb.read();
    const items = data[collection] || [];
    return items.filter(item => {
      for (let key in query) {
        if (Array.isArray(query[key])) {
          if (!query[key].includes(item[key])) return false;
        } else if (typeof query[key] === 'object' && query[key] !== null) {
          if (query[key].$ne !== undefined && item[key] === query[key].$ne) return false;
        } else if (item[key] !== query[key]) {
          return false;
        }
      }
      return true;
    });
  },

  findOne: (collection, query = {}) => {
    const results = jsonDb.find(collection, query);
    return results.length > 0 ? results[0] : null;
  },

  create: (collection, doc) => {
    const data = jsonDb.read();
    if (!data[collection]) data[collection] = [];
    const newDoc = {
      id: doc.id || `${collection.slice(0, 4)}-${Date.now()}-${Math.floor(Math.random() * 1000)}`,
      ...doc,
      createdAt: doc.createdAt || new Date().toISOString(),
      updatedAt: doc.updatedAt || new Date().toISOString()
    };
    data[collection].push(newDoc);
    jsonDb.write(data);
    return newDoc;
  },

  updateOne: (collection, query, update) => {
    const data = jsonDb.read();
    const items = data[collection] || [];
    let updatedCount = 0;
    
    const updatedItems = items.map(item => {
      let matches = true;
      for (let key in query) {
        if (item[key] !== query[key]) {
          matches = false;
          break;
        }
      }
      if (matches) {
        updatedCount++;
        // Apply update
        const updatedDoc = {
          ...item,
          ...update,
          updatedAt: new Date().toISOString()
        };
        // Special deep merge for arrays/logs if needed
        if (update.$push) {
          const pushKey = Object.keys(update.$push)[0];
          updatedDoc[pushKey] = [...(item[pushKey] || []), update.$push[pushKey]];
          delete updatedDoc.$push;
        }
        return updatedDoc;
      }
      return item;
    });

    if (updatedCount > 0) {
      data[collection] = updatedItems;
      jsonDb.write(data);
      return { modifiedCount: updatedCount };
    }
    return { modifiedCount: 0 };
  },

  deleteOne: (collection, query) => {
    const data = jsonDb.read();
    const items = data[collection] || [];
    const beforeCount = items.length;
    
    const filteredItems = items.filter(item => {
      let matches = true;
      for (let key in query) {
        if (item[key] !== query[key]) {
          matches = false;
          break;
        }
      }
      return !matches;
    });

    if (filteredItems.length < beforeCount) {
      data[collection] = filteredItems;
      jsonDb.write(data);
      return { deletedCount: beforeCount - filteredItems.length };
    }
    return { deletedCount: 0 };
  }
};

// MongoDB/Mongoose Connection Handler (if configured)
let isConnected = false;
async function connectDb() {
  initJsonDb(); // Ensure local DB is ready as fallback
  
  const uri = process.env.MONGODB_URI;
  if (!uri) {
    return { type: 'json' };
  }

  if (isConnected) return { type: 'mongodb' };

  try {
    await mongoose.connect(uri);
    isConnected = true;
    return { type: 'mongodb' };
  } catch (err) {
    return { type: 'json' };
  }
}

// Unified export
export default {
  connectDb,
  resetAndHydrate,
  users: {
    find: (q) => Promise.resolve(jsonDb.find('users', q)),
    findOne: (q) => Promise.resolve(jsonDb.findOne('users', q)),
    create: (doc) => Promise.resolve(jsonDb.create('users', doc)),
    updateOne: (q, u) => Promise.resolve(jsonDb.updateOne('users', q, u)),
    deleteOne: (q) => Promise.resolve(jsonDb.deleteOne('users', q))
  },
  candidates: {
    find: (q) => Promise.resolve(jsonDb.find('candidates', q)),
    findOne: (q) => Promise.resolve(jsonDb.findOne('candidates', q)),
    create: (doc) => Promise.resolve(jsonDb.create('candidates', doc)),
    updateOne: (q, u) => Promise.resolve(jsonDb.updateOne('candidates', q, u)),
    deleteOne: (q) => Promise.resolve(jsonDb.deleteOne('candidates', q))
  },
  clients: {
    find: (q) => Promise.resolve(jsonDb.find('clients', q)),
    findOne: (q) => Promise.resolve(jsonDb.findOne('clients', q)),
    create: (doc) => Promise.resolve(jsonDb.create('clients', doc)),
    updateOne: (q, u) => Promise.resolve(jsonDb.updateOne('clients', q, u)),
    deleteOne: (q) => Promise.resolve(jsonDb.deleteOne('clients', q))
  },
  jobOrders: {
    find: (q) => Promise.resolve(jsonDb.find('jobOrders', q)),
    findOne: (q) => Promise.resolve(jsonDb.findOne('jobOrders', q)),
    create: (doc) => Promise.resolve(jsonDb.create('jobOrders', doc)),
    updateOne: (q, u) => Promise.resolve(jsonDb.updateOne('jobOrders', q, u)),
    deleteOne: (q) => Promise.resolve(jsonDb.deleteOne('jobOrders', q))
  },
  tasks: {
    find: (q) => Promise.resolve(jsonDb.find('tasks', q)),
    findOne: (q) => Promise.resolve(jsonDb.findOne('tasks', q)),
    create: (doc) => Promise.resolve(jsonDb.create('tasks', doc)),
    updateOne: (q, u) => Promise.resolve(jsonDb.updateOne('tasks', q, u)),
    deleteOne: (q) => Promise.resolve(jsonDb.deleteOne('tasks', q))
  },
  commissionConfigs: {
    find: (q) => Promise.resolve(jsonDb.find('commissionConfigs', q)),
    findOne: (q) => Promise.resolve(jsonDb.findOne('commissionConfigs', q)),
    create: (doc) => Promise.resolve(jsonDb.create('commissionConfigs', doc)),
    updateOne: (q, u) => Promise.resolve(jsonDb.updateOne('commissionConfigs', q, u)),
    deleteOne: (q) => Promise.resolve(jsonDb.deleteOne('commissionConfigs', q))
  },
  commissionPayouts: {
    find: (q) => Promise.resolve(jsonDb.find('commissionPayouts', q)),
    findOne: (q) => Promise.resolve(jsonDb.findOne('commissionPayouts', q)),
    create: (doc) => Promise.resolve(jsonDb.create('commissionPayouts', doc)),
    updateOne: (q, u) => Promise.resolve(jsonDb.updateOne('commissionPayouts', q, u)),
    deleteOne: (q) => Promise.resolve(jsonDb.deleteOne('commissionPayouts', q))
  },
  auditLogs: {
    find: (q) => Promise.resolve(jsonDb.find('auditLogs', q)),
    findOne: (q) => Promise.resolve(jsonDb.findOne('auditLogs', q)),
    create: (doc) => Promise.resolve(jsonDb.create('auditLogs', doc)),
    updateOne: (q, u) => Promise.resolve(jsonDb.updateOne('auditLogs', q, u)),
    deleteOne: (q) => Promise.resolve(jsonDb.deleteOne('auditLogs', q))
  }
};
