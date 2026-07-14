import db from './db';

/**
 * Generate a simple hash from string content
 * @param {string} text 
 * @returns {string}
 */
export function generateHash(text) {
  let hash = 0;
  if (!text || text.length === 0) return 'hash-empty';
  for (let i = 0; i < text.length; i++) {
    const chr = text.charCodeAt(i);
    hash = ((hash << 5) - hash) + chr;
    hash |= 0; // Convert to 32bit integer
  }
  return 'hash-' + Math.abs(hash).toString(16);
}

/**
 * Mock AI Resume Parser Middleware
 * Parses incoming raw resume text (or filename) and extracts candidate fields
 * @param {string} resumeText 
 * @param {string} fileName 
 * @returns {Object}
 */
export function mockAiParse(resumeText, fileName = "") {
  const content = (resumeText + " " + fileName).toLowerCase();
  
  // Define default values
  let name = "John Doe Candidate";
  let email = "john.doe@example.com";
  let mobile = "+919800112233";
  let skills = ["JavaScript", "React"];
  let experience = 3;
  let currentCompany = "Freelance / Unemployed";
  let salary = 800000;
  let noticePeriod = 30;

  // Try extracting Name
  if (fileName) {
    const cleanName = fileName.replace(/\.[^/.]+$/, "").replace(/[_-]/g, " ");
    if (cleanName.length > 3) {
      name = cleanName.split(' ').map(w => w.charAt(0).toUpperCase() + w.slice(1)).join(' ');
    }
  }

  // Try extracting Email
  const emailRegex = /([a-zA-Z0-9._-]+@[a-zA-Z0-9._-]+\.[a-zA-Z0-9_-]+)/;
  const emailMatch = content.match(emailRegex);
  if (emailMatch) email = emailMatch[1];

  // Try extracting Mobile
  const phoneRegex = /(\+?\d{1,4}[-.\s]?)?\(?\d{3}\)?[-.\s]?\d{3}[-.\s]?\d{4}/;
  const phoneMatch = content.match(phoneRegex);
  if (phoneMatch) {
    mobile = phoneMatch[0].trim();
  } else {
    // Generate a semi-random valid number for demo if not found
    const rand = Math.floor(1000000000 + Math.random() * 9000000000);
    mobile = `+91${rand}`;
  }

  // Skills matching
  const skillList = ["React", "Angular", "Vue", "Node.js", "Express", "MongoDB", "SQL", "Python", "Java", "C++", "AWS", "Docker", "Kubernetes", "Next.js", "Tailwind CSS", "Nursing", "Clinical Care", "ICU", "Excel", "Tableau", "Sales", "Insurance", "Marketing"];
  skills = skillList.filter(skill => content.includes(skill.toLowerCase()));
  if (skills.length === 0) skills = ["JavaScript", "HTML", "CSS"];

  // Experience matching
  const expMatch = content.match(/(\d+)\s*(?:years?|yrs?)\s*(?:of\s*)?experience/);
  if (expMatch) experience = parseInt(expMatch[1]);
  else experience = Math.floor(Math.random() * 8) + 1; // Default random 1-8 years

  // Notice Period matching
  const noticeMatch = content.match(/(\d+)\s*(?:days?|months?)\s*(?:notice|notice\s*period)/);
  if (noticeMatch) {
    const val = parseInt(noticeMatch[1]);
    if (content.includes("month")) noticePeriod = val * 30;
    else noticePeriod = val;
  } else {
    const periods = [15, 30, 60, 90];
    noticePeriod = periods[Math.floor(Math.random() * periods.length)];
  }

  // Current Company
  const companyKeywords = ["working at", "employed by", "software engineer at", "developer at", "analyst at", "nurse at", "at"];
  for (let kw of companyKeywords) {
    const regex = new RegExp(`${kw}\\s+([a-zA-Z0-9\\s]{3,20})(?:\\s+since|\\s+from|,|\\.)`, 'i');
    const match = content.match(regex);
    if (match && match[1]) {
      currentCompany = match[1].trim();
      break;
    }
  }
  if (currentCompany === "Freelance / Unemployed") {
    const companies = ["Cognizant", "TCS", "Wipro", "Capgemini", "L&T Infotech", "Accenture"];
    currentCompany = companies[Math.floor(Math.random() * companies.length)];
  }

  // Salary
  const salMatch = content.match(/(?:salary|lpa|ctc)\s*(?:of|is|:)?\s*(?:₹|rs)?\s*(\d+(?:\.\d+)?)\s*(?:lakhs?|lpa)?/i);
  if (salMatch) {
    const val = parseFloat(salMatch[1]);
    salary = val < 100 ? val * 100000 : val;
  } else {
    // Estimate based on experience: 3 LPA per year + some base
    salary = (experience * 250000) + 300000;
  }

  return {
    name,
    email,
    mobile,
    skills,
    experience,
    currentCompany,
    salary,
    noticePeriod,
    resumeHash: generateHash(content),
    linkedInUri: content.includes("linkedin.com/in/") ? "https://" + content.match(/linkedin\.com\/in\/[a-zA-Z0-9_-]+/)[0] : "https://linkedin.com/in/" + name.toLowerCase().replace(/\s+/g, "")
  };
}

/**
 * Smart Duplicate Detection Engine
 * Checks candidate against database parameters
 * @param {Object} candidateCandidate candidate payload
 * @returns {Promise<Object|null>} returns duplicate details or null
 */
export async function detectDuplicate(candidate) {
  const list = await db.candidates.find({});
  
  for (let record of list) {
    // 1. Check direct match: Phone, Email, Resume Hash, LinkedIn URI
    if (record.email === candidate.email) {
      return { record, field: 'Email', reason: `Already submitted by ${record.recruiterName}.` };
    }
    if (record.mobile === candidate.mobile) {
      return { record, field: 'Phone', reason: `Already submitted by ${record.recruiterName}.` };
    }
    if (record.resumeHash === candidate.resumeHash) {
      return { record, field: 'Resume Hash', reason: `Already submitted by ${record.recruiterName}.` };
    }
    if (candidate.linkedInUri && record.linkedInUri === candidate.linkedInUri) {
      return { record, field: 'LinkedIn URI', reason: `Already submitted by ${record.recruiterName}.` };
    }
    
    // 2. Combination match: (Name + Current Company)
    const nameMatch = record.name.toLowerCase() === candidate.name.toLowerCase();
    const companyMatch = record.currentCompany.toLowerCase() === candidate.currentCompany.toLowerCase();
    if (nameMatch && companyMatch) {
      return { record, field: 'Combination (Name + Company)', reason: `Already submitted by ${record.recruiterName}.` };
    }
  }
  
  return null;
}

/**
 * Check if candidate ownership has expired (90 days of zero active movement/activity)
 * @param {Object} candidate candidate object
 * @returns {boolean}
 */
export function isOwnershipExpired(candidate) {
  const lastActiveDate = new Date(candidate.updatedAt || candidate.createdAt);
  const diffTime = Math.abs(Date.now() - lastActiveDate.getTime());
  const diffDays = Math.ceil(diffTime / (1000 * 60 * 60 * 24));
  return diffDays >= 90;
}
