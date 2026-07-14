// Granular Permissions Matrix definition
export const PERMISSIONS = {
  // Candidate Permissions
  canViewCandidates: 'canViewCandidates',
  canScheduleInterviews: 'canScheduleInterviews',
  canUpdateStatus: 'canUpdateStatus',
  canDeleteCandidate: 'canDeleteCandidate',
  canDownloadResumes: 'canDownloadResumes',
  
  // Finance & Commission Permissions
  canViewRevenue: 'canViewRevenue',
  canViewPayments: 'canViewPayments',
  canConfigureCommissions: 'canConfigureCommissions',
  
  // Database Operations
  canExportDatabase: 'canExportDatabase',
  
  // Management & Administration
  canManageCompanies: 'canManageCompanies',
  canManageStaff: 'canManageStaff',
  canManageRecruiters: 'canManageRecruiters',
  canManageFreelancers: 'canManageFreelancers',
  canApproveResumeForwarding: 'canApproveResumeForwarding'
};

// Default System Persona Baseline Presets
export const ROLE_PRESETS = {
  'Super Admin': {
    canViewCandidates: true,
    canScheduleInterviews: true,
    canUpdateStatus: true,
    canDeleteCandidate: true,
    canDownloadResumes: true,
    canViewRevenue: true,
    canViewPayments: true,
    canConfigureCommissions: true,
    canExportDatabase: true,
    canManageCompanies: true,
    canManageStaff: true,
    canManageRecruiters: true,
    canManageFreelancers: true,
    canApproveResumeForwarding: true
  },
  
  'Admin': {
    canViewCandidates: true,
    canScheduleInterviews: true,
    canUpdateStatus: true,
    canDeleteCandidate: false, // Core root configuration restricted
    canDownloadResumes: true,
    canViewRevenue: true,
    canViewPayments: true,
    canConfigureCommissions: true,
    canExportDatabase: false, // Restrict database exports
    canManageCompanies: true,
    canManageStaff: false, // Block staff admin
    canManageRecruiters: true,
    canManageFreelancers: true,
    canApproveResumeForwarding: true
  },
  
  'Team Leader': {
    canViewCandidates: true,
    canScheduleInterviews: true,
    canUpdateStatus: true,
    canDeleteCandidate: false,
    canDownloadResumes: true,
    canViewRevenue: false, // Blocked from finance
    canViewPayments: false, // Blocked from finance
    canConfigureCommissions: false,
    canExportDatabase: false,
    canManageCompanies: false,
    canManageStaff: false,
    canManageRecruiters: true, // Authorized to manage assigned internal recruiters
    canManageFreelancers: false,
    canApproveResumeForwarding: true // Can approve resume forwarding
  },
  
  'Recruiter (Internal Staff)': {
    canViewCandidates: true,
    canScheduleInterviews: true, // Recruitment driver pipeline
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
    canManageFreelancers: false, // Blocked from freelancer management
    canApproveResumeForwarding: false
  },
  
  'HR Executive': {
    canViewCandidates: true, // Read-only assigned candidates
    canScheduleInterviews: false, // Cannot schedule, only read and upload notes
    canUpdateStatus: true, // Can execute status adjustments (e.g. feedback stages)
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
  },
  
  'Finance': {
    canViewCandidates: false, // Restricted entirely from general candidate views
    canScheduleInterviews: false,
    canUpdateStatus: false,
    canDeleteCandidate: false,
    canDownloadResumes: false,
    canViewRevenue: true, // Revenue Reports
    canViewPayments: true, // Freelancer Payments & Client Billing
    canConfigureCommissions: true, // Commission calculations config
    canExportDatabase: false,
    canManageCompanies: false,
    canManageStaff: false,
    canManageRecruiters: false,
    canManageFreelancers: true, // Needs freelancer payout records management
    canApproveResumeForwarding: false
  },
  
  'Freelancer': {
    canViewCandidates: false, // No general CRM access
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
};

/**
 * Check if a user has a specific granular permission flag
 * @param {Object} user User session object
 * @param {string} permission Permission flag name
 * @returns {boolean}
 */
export function hasPermission(user, permission) {
  if (!user) return false;
  
  // Super Admins override all checks
  if (user.role === 'Super Admin') return true;
  
  // Query specific permission on user profile (permissions list)
  return !!(user.permissions && user.permissions[permission]);
}

/**
 * Get the default permission preset for a specific role
 * @param {string} roleName 
 * @returns {Object}
 */
export function getRolePreset(roleName) {
  return ROLE_PRESETS[roleName] || ROLE_PRESETS['Freelancer'];
}
