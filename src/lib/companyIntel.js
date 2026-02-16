/**
 * Company Intelligence and Round Mapping Engine
 * Demo Mode: All data generated heuristically
 */

// Known enterprise companies for size detection
const ENTERPRISE_COMPANIES = [
  'amazon', 'microsoft', 'google', 'apple', 'meta', 'netflix', 'oracle', 'sap',
  'infosys', 'tcs', 'wipro', 'hcl', 'accenture', 'deloitte', 'ey', 'kpmg', 'pwc',
  'ibm', 'cisco', 'intel', 'nvidia', 'adobe', 'salesforce', 'zoom', 'uber',
  'linkedin', 'twitter', 'spotify', 'airbnb', 'booking.com', 'expedia', 'tripadvisor',
  'flipkart', 'swiggy', 'zomato', 'ola', 'paytm', 'phonepe', 'razorpay', 'byjus',
  'unacademy', 'upgrad', 'coursera', 'udemy', 'khan academy', 'duolingo'
];

// Industry keywords mapping
const INDUSTRY_KEYWORDS = {
  'Technology Services': ['software', 'technology', 'it', 'tech', 'digital', 'solutions', 'systems'],
  'E-commerce': ['ecommerce', 'retail', 'shopping', 'marketplace', 'store'],
  'Finance': ['bank', 'finance', 'fintech', 'payment', 'insurance', 'investment'],
  'Healthcare': ['health', 'medical', 'pharma', 'hospital', 'clinic'],
  'Education': ['education', 'learning', 'academic', 'university', 'college', 'school'],
  'Manufacturing': ['manufacturing', 'industrial', 'factory', 'production'],
  'Media': ['media', 'entertainment', 'gaming', 'streaming', 'content'],
  'Consulting': ['consulting', 'advisory', 'consultancy']
};

/**
 * Detect company size category
 */
export function detectCompanySize(companyName) {
  if (!companyName) return 'Startup';
  
  const normalized = companyName.toLowerCase();
  
  // Check known enterprise companies
  if (ENTERPRISE_COMPANIES.some(enterprise => normalized.includes(enterprise))) {
    return 'Enterprise';
  }
  
  // Heuristic: Companies with "Ltd", "Limited", "Inc", "Corp" tend to be larger
  if (normalized.includes('ltd') || normalized.includes('limited') || 
      normalized.includes('inc') || normalized.includes('corp') || 
      normalized.includes('corporation') || normalized.includes('group')) {
    return 'Mid-size';
  }
  
  return 'Startup';
}

/**
 * Infer industry from company name
 */
export function inferIndustry(companyName) {
  if (!companyName) return 'Technology Services';
  
  const normalized = companyName.toLowerCase();
  
  for (const [industry, keywords] of Object.entries(INDUSTRY_KEYWORDS)) {
    if (keywords.some(keyword => normalized.includes(keyword))) {
      return industry;
    }
  }
  
  return 'Technology Services';
}

/**
 * Get typical hiring focus based on company size
 */
export function getHiringFocus(companySize) {
  switch (companySize) {
    case 'Enterprise':
      return 'Structured DSA + core fundamentals with emphasis on scalability and system design';
    case 'Mid-size':
      return 'Balance of practical skills and theoretical knowledge with focus on domain expertise';
    case 'Startup':
    default:
      return 'Practical problem solving + stack depth with emphasis on rapid development';
  }
}

/**
 * Extract technical skills from extracted skills
 */
export function extractTechnicalSkills(extractedSkills) {
  if (!extractedSkills?.byCategory) return [];
  
  const allSkills = Object.values(extractedSkills.byCategory).flat();
  
  const dsaSkills = allSkills.filter(skill => 
    /data structure|algorithm|dsa|sorting|searching|graph|tree|dynamic programming/i.test(skill)
  );
  
  const webSkills = allSkills.filter(skill => 
    /react|vue|angular|node|express|html|css|javascript|typescript/i.test(skill)
  );
  
  const systemSkills = allSkills.filter(skill => 
    /system design|architecture|scalability|microservices|docker|kubernetes|aws|azure|gcp/i.test(skill)
  );
  
  const coreSkills = allSkills.filter(skill => 
    /database|sql|nosql|networking|operating system|computer fundamentals/i.test(skill)
  );
  
  return {
    dsa: dsaSkills,
    web: webSkills,
    system: systemSkills,
    core: coreSkills,
    all: allSkills
  };
}

/**
 * Generate round mapping based on company size and detected skills
 */
export function generateRoundMapping(companySize, technicalSkills) {
  const { dsa, web, system, core } = technicalSkills;
  
  const baseRounds = [];
  
  switch (companySize) {
    case 'Enterprise':
      if (dsa.length > 0) {
        baseRounds.push({
          title: 'Online Assessment',
          focus: 'DSA + Aptitude + Logical Reasoning',
          why: 'Enterprise companies use standardized tests to filter large candidate pools efficiently',
          type: 'technical'
        });
      }
      
      if (dsa.length > 0 || core.length > 0) {
        baseRounds.push({
          title: 'Technical Interview 1',
          focus: `${dsa.length > 0 ? 'DSA + ' : ''}${core.length > 0 ? 'Core CS Fundamentals' : 'Problem Solving'}`,
          why: 'Tests foundational knowledge and problem-solving approach',
          type: 'technical'
        });
      }
      
      if (system.length > 0 || web.length > 0) {
        baseRounds.push({
          title: 'Technical Interview 2',
          focus: `${system.length > 0 ? 'System Design + ' : ''}${web.length > 0 ? 'Stack-specific Questions' : 'Project Discussion'}`,
          why: 'Evaluates practical application and architectural thinking',
          type: 'technical'
        });
      }
      
      baseRounds.push({
        title: 'Managerial/HR Round',
        focus: 'Culture Fit + Career Goals + Behavioral Questions',
        why: 'Ensures alignment with company values and long-term fit',
        type: 'behavioral'
      });
      break;
      
    case 'Mid-size':
      if (dsa.length > 0 || web.length > 0) {
        baseRounds.push({
          title: 'Technical Screening',
          focus: `${dsa.length > 0 ? 'DSA + ' : ''}${web.length > 0 ? 'Practical Coding' : 'Problem Solving'}`,
          why: 'Balanced assessment of theoretical and practical skills',
          type: 'technical'
        });
      }
      
      if (system.length > 0) {
        baseRounds.push({
          title: 'System Design Round',
          focus: 'Architecture Discussion + Scalability Planning',
          why: 'Mid-size companies value architects who can scale systems',
          type: 'technical'
        });
      }
      
      baseRounds.push({
        title: 'Team Fit Round',
        focus: 'Technical Discussion + Collaboration + Culture',
        why: 'Team dynamics are crucial in mid-size organizations',
        type: 'mixed'
      });
      break;
      
    case 'Startup':
    default:
      baseRounds.push({
        title: 'Practical Coding Round',
        focus: 'Real-world Problems + Stack Implementation',
        why: 'Startups prioritize immediate impact and practical skills',
        type: 'technical'
      });
      
      if (web.length > 0 || system.length > 0) {
        baseRounds.push({
          title: 'Architecture Discussion',
          focus: `${web.length > 0 ? 'Tech Stack + ' : ''}Product Thinking`,
          why: 'Startups need people who understand product and can make architectural decisions',
          type: 'technical'
        });
      }
      
      baseRounds.push({
        title: 'Founder/Team Fit',
        focus: 'Culture Alignment + Problem-solving Approach',
        why: 'Cultural fit critical for fast-paced startup environments',
        type: 'behavioral'
      });
      break;
  }
  
  return baseRounds;
}

/**
 * Generate complete company intelligence
 */
export function generateCompanyIntel(companyName, extractedSkills) {
  if (!companyName) return null;
  
  const companySize = detectCompanySize(companyName);
  const industry = inferIndustry(companyName);
  const hiringFocus = getHiringFocus(companySize);
  const technicalSkills = extractTechnicalSkills(extractedSkills);
  const roundMapping = generateRoundMapping(companySize, technicalSkills);
  
  return {
    companyName,
    companySize,
    industry,
    hiringFocus,
    roundMapping,
    technicalSkills,
    generatedAt: new Date().toISOString()
  };
}
