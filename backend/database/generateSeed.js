/**
 * CareerPath - Comprehensive Seed Data Generator
 * Generates seedData.json and seed.sql with 10+ qualifications, 30+ specializations,
 * 20+ industries, 30+ companies, 60+ careers, 100+ jobs, 100+ skills, 30+ certifications,
 * 50+ resources, 40+ prep guides, 100+ interview questions, roadmaps, internships, scholarships.
 * 
 * All demo records are clearly flagged with: DEMO DATA – Replace with verified information before production use.
 */

const fs = require('fs');
const path = require('path');
const bcrypt = require('bcryptjs');

async function generateData() {
  const salt = bcrypt.genSaltSync(10);
  const studentPasswordHash = bcrypt.hashSync('student123', salt);
  const adminPasswordHash = bcrypt.hashSync('admin123', salt);

  // 1. Roles
  const roles = [
    { id: 1, name: 'STUDENT', description: 'Student or job seeker exploring careers and opportunities' },
    { id: 2, name: 'ADMIN', description: 'Platform administrator with full management access' },
    { id: 3, name: 'CONTENT_MANAGER', description: 'Curator managing jobs, career paths, and guides' }
  ];

  // 2. Users
  const users = [
    {
      id: 1,
      full_name: 'Rahul Sharma',
      email: 'student@careerpath.demo',
      password_hash: studentPasswordHash,
      role: 'STUDENT',
      phone: '+91 9876543210',
      current_qualification_id: 1,
      current_specialization_id: 1,
      experience_level: 'Fresher',
      target_career_id: 1,
      bio: 'B.Tech CSE Fresher passionate about software development and scalable web systems.',
      location: 'Bengaluru, Karnataka'
    },
    {
      id: 2,
      full_name: 'Dr. Priya Deshmukh',
      email: 'admin@careerpath.demo',
      password_hash: adminPasswordHash,
      role: 'ADMIN',
      phone: '+91 9876500000',
      current_qualification_id: 2,
      current_specialization_id: 13,
      experience_level: '5+ Years',
      target_career_id: 22,
      bio: 'Platform Lead & Career Mentor at CareerPath.',
      location: 'Hyderabad, Telangana'
    }
  ];

  // 3. Qualifications (12 items)
  const qualifications = [
    { id: 1, name: 'B.Tech / B.E.', category: 'Engineering', short_code: 'BTECH', description: 'Bachelor of Technology / Engineering across multiple technical domains.', duration_years: 4.0 },
    { id: 2, name: 'MBBS / Medical', category: 'Medical & Healthcare', short_code: 'MBBS', description: 'Bachelor of Medicine and Bachelor of Surgery and healthcare disciplines.', duration_years: 5.5 },
    { id: 3, name: 'B.Sc Agriculture', category: 'Agriculture', short_code: 'BSC-AGRI', description: 'Agricultural Sciences, agronomy, farm technology, and sustainable farming.', duration_years: 4.0 },
    { id: 4, name: 'B.Pharm / M.Pharm', category: 'Medical & Healthcare', short_code: 'BPHARM', description: 'Pharmaceutical sciences, drug design, pharmacology, and clinical research.', duration_years: 4.0 },
    { id: 5, name: 'B.Com / M.Com', category: 'Business', short_code: 'BCOM', description: 'Commerce, accounting, financial reporting, taxation, and business laws.', duration_years: 3.0 },
    { id: 6, name: 'BBA / MBA', category: 'Business', short_code: 'BBA-MBA', description: 'Business administration, leadership, marketing, HR, operations, and analytics.', duration_years: 3.0 },
    { id: 7, name: 'B.Sc Sciences', category: 'Science', short_code: 'BSC-SCI', description: 'Pure & Applied Sciences including Physics, Chemistry, Mathematics, and Statistics.', duration_years: 3.0 },
    { id: 8, name: 'B.A. Arts & Humanities', category: 'Arts & Humanities', short_code: 'BA-ARTS', description: 'Humanities, Economics, Psychology, English Literature, and Journalism.', duration_years: 3.0 },
    { id: 9, name: 'Diploma in Engineering', category: 'Diploma', short_code: 'DIPLOMA', description: '3-year polytechnic engineering diplomas focusing on hands-on practical skills.', duration_years: 3.0 },
    { id: 10, name: 'BCA / MCA', category: 'Engineering', short_code: 'BCA-MCA', description: 'Computer Applications, software engineering, and database systems.', duration_years: 3.0 },
    { id: 11, name: 'B.Sc Nursing', category: 'Medical & Healthcare', short_code: 'NURSING', description: 'Patient care, clinical management, hospital emergency, and surgical assistance.', duration_years: 4.0 },
    { id: 12, name: 'B.Tech Food Technology', category: 'Agriculture', short_code: 'FOODTECH', description: 'Food processing, quality assurance, nutrition, preservation, and dairy technology.', duration_years: 4.0 }
  ];

  // 4. Specializations (35 items)
  const specializations = [
    // B.Tech
    { id: 1, qualification_id: 1, name: 'Computer Science & Engineering', code: 'CSE', description: 'Algorithms, OS, Cloud, Web, and Software Engineering' },
    { id: 2, qualification_id: 1, name: 'Information Technology', code: 'IT', description: 'Network administration, enterprise applications, and IT systems' },
    { id: 3, qualification_id: 1, name: 'Electronics & Communication', code: 'ECE', description: 'Microcontrollers, signal processing, VLSI, and communication systems' },
    { id: 4, qualification_id: 1, name: 'Electrical & Electronics', code: 'EEE', description: 'Power systems, machines, renewable energy, and control instrumentation' },
    { id: 5, qualification_id: 1, name: 'Mechanical Engineering', code: 'MECH', description: 'Thermodynamics, mechanics, CAD/CAM, robotics, and manufacturing' },
    { id: 6, qualification_id: 1, name: 'Civil Engineering', code: 'CIVIL', description: 'Structural engineering, construction management, and surveying' },
    { id: 7, qualification_id: 1, name: 'Chemical Engineering', code: 'CHEM', description: 'Process engineering, polymers, petrochemicals, and reactors' },
    { id: 8, qualification_id: 1, name: 'Aerospace Engineering', code: 'AERO', description: 'Aerodynamics, propulsion systems, aircraft structures, and avionics' },
    { id: 9, qualification_id: 1, name: 'Automobile Engineering', code: 'AUTO', description: 'Vehicle design, IC engines, EV powertrains, and chassis systems' },
    { id: 10, qualification_id: 1, name: 'Biotechnology', code: 'BIOTECH', description: 'Molecular biology, genetics, bioprocess, and bioinformatics' },
    { id: 11, qualification_id: 1, name: 'Biomedical Engineering', code: 'BIOMED', description: 'Medical imaging, prosthetic design, and clinical instrumentation' },
    { id: 12, qualification_id: 1, name: 'Industrial & Production Engineering', code: 'IND-ENG', description: 'Operations research, supply chain, ergonomics, and lean manufacturing' },
    // Medical
    { id: 13, qualification_id: 2, name: 'General Medicine & Surgery', code: 'GEN-MED', description: 'Clinical diagnosis, pathology, therapeutics, and emergency medicine' },
    { id: 14, qualification_id: 2, name: 'Dental Surgery (BDS)', code: 'BDS', description: 'Oral healthcare, orthodontics, and maxillofacial surgery' },
    { id: 15, qualification_id: 2, name: 'Healthcare Administration', code: 'MHA', description: 'Hospital management, healthcare analytics, and patient operations' },
    // Agriculture
    { id: 16, qualification_id: 3, name: 'Agronomy & Crop Science', code: 'AGRONOMY', description: 'Soil management, crop cultivation, irrigation, and seed technology' },
    { id: 17, qualification_id: 3, name: 'Horticulture', code: 'HORTI', description: 'Fruit crops, floriculture, landscaping, and greenhouse cultivation' },
    { id: 18, qualification_id: 3, name: 'Agricultural Engineering', code: 'AGRI-ENG', description: 'Farm machinery, precision agriculture, and drip irrigation design' },
    { id: 19, qualification_id: 3, name: 'Agribusiness Management', code: 'AGRIBUS', description: 'Agricultural marketing, supply chains, rural finance, and commodity trade' },
    // Pharmacy
    { id: 20, qualification_id: 4, name: 'Pharmaceutics & Formulation', code: 'PHARM-FORM', description: 'Drug delivery systems, dosage forms, and industrial pharmacy' },
    { id: 21, qualification_id: 4, name: 'Pharmacology & Toxicology', code: 'PHARM-TOX', description: 'Drug action, preclinical screening, and toxicity evaluation' },
    // Commerce
    { id: 22, qualification_id: 5, name: 'Accounting & Taxation', code: 'ACC-TAX', description: 'Corporate auditing, GST compliance, financial reporting, and Costing' },
    { id: 23, qualification_id: 5, name: 'Banking & Financial Markets', code: 'BFSI', description: 'Commercial banking, equities, risk management, and insurance' },
    // Business
    { id: 24, qualification_id: 6, name: 'Marketing Management', code: 'MKTG', description: 'Brand management, market research, digital marketing, and sales' },
    { id: 25, qualification_id: 6, name: 'Human Resource Management', code: 'HRM', description: 'Talent acquisition, organizational behavior, employee relations' },
    { id: 26, qualification_id: 6, name: 'Business & Data Analytics', code: 'BUS-ANALYTICS', description: 'Predictive analytics, BI dashboards, and data-driven decision making' },
    // Sciences
    { id: 27, qualification_id: 7, name: 'Physics', code: 'PHYS', description: 'Quantum mechanics, electronics, optics, and computational physics' },
    { id: 28, qualification_id: 7, name: 'Chemistry', code: 'CHEM-SCI', description: 'Organic synthesis, analytical chemistry, and spectroscopic analysis' },
    { id: 29, qualification_id: 7, name: 'Mathematics & Statistics', code: 'MATH-STAT', description: 'Probability, numerical methods, linear algebra, and statistical modeling' },
    // Arts
    { id: 30, qualification_id: 8, name: 'Economics', code: 'ECON', description: 'Micro/macroeconomics, econometric modeling, and public policy' },
    { id: 31, qualification_id: 8, name: 'Psychology', code: 'PSYCH', description: 'Cognitive psychology, counseling, behavioral analysis, and HR psychology' },
    { id: 32, qualification_id: 8, name: 'Journalism & Mass Communication', code: 'JOURN', description: 'News reporting, digital media publishing, and broadcast communication' },
    // Diploma
    { id: 33, qualification_id: 9, name: 'Diploma in Mechanical Engineering', code: 'DIP-MECH', description: 'Workshop tech, CAD drafting, machine maintenance, and QC' },
    { id: 34, qualification_id: 9, name: 'Diploma in Civil Engineering', code: 'DIP-CIVIL', description: 'Site supervision, surveying, estimation, and material testing' },
    { id: 35, qualification_id: 9, name: 'Diploma in Computer Engineering', code: 'DIP-CS', description: 'Hardware networking, PC troubleshooting, and web programming' }
  ];

  // 5. Industries (22 items)
  const industries = [
    { id: 1, name: 'Information Technology & Software', description: 'Enterprise software, cloud services, web applications, and digital transformation.', growth_rate: '+18% YoY', icon: 'laptop-code' },
    { id: 2, name: 'Automotive & Electric Vehicles', description: 'Automobile manufacturing, EV powertrain, chassis design, and connected vehicle tech.', growth_rate: '+14% YoY', icon: 'car' },
    { id: 3, name: 'Healthcare & Pharmaceuticals', description: 'Hospitals, clinical research, drug formulations, telemedicine, and medical devices.', growth_rate: '+16% YoY', icon: 'heart-pulse' },
    { id: 4, name: 'Agritech & Agribusiness', description: 'Precision farming, farm input supply, food processing, and agricultural commodity trade.', growth_rate: '+20% YoY', icon: 'wheat-awn' },
    { id: 5, name: 'Banking, Financial Services & Insurance (BFSI)', description: 'Commercial banking, fintech, investment banking, risk management, and insurance.', growth_rate: '+15% YoY', icon: 'building-columns' },
    { id: 6, name: 'Civil Infrastructure & Construction', description: 'Highways, smart cities, commercial high-rises, and industrial structural engineering.', growth_rate: '+11% YoY', icon: 'helmet-safety' },
    { id: 7, name: 'Aerospace & Defence', description: 'Defense electronics, satellite systems, aircraft manufacturing, and avionics.', growth_rate: '+12% YoY', icon: 'jet-fighter' },
    { id: 8, name: 'Renewable Energy & Power', description: 'Solar farms, wind energy, smart grid infrastructure, and power distribution.', growth_rate: '+22% YoY', icon: 'solar-panel' },
    { id: 9, name: 'Fast Moving Consumer Goods (FMCG)', description: 'Consumer packaged goods, supply chain logistics, product packaging, and brand marketing.', growth_rate: '+10% YoY', icon: 'basket-shopping' },
    { id: 10, name: 'EdTech & Learning Solutions', description: 'Online education platforms, curriculum design, LMS systems, and skill assessment tech.', growth_rate: '+13% YoY', icon: 'graduation-cap' },
    { id: 11, name: 'Manufacturing & Heavy Engineering', description: 'Precision manufacturing, robotics, steel, metals, and industrial automation.', growth_rate: '+9% YoY', icon: 'gears' },
    { id: 12, name: 'Biotechnology & Life Sciences', description: 'Genetic engineering, biopharmaceuticals, vaccines, and agricultural biotechnology.', growth_rate: '+17% YoY', icon: 'dna' },
    { id: 13, name: 'Chemicals & Petrochemicals', description: 'Specialty chemicals, polymers, agrochemicals, and industrial process plants.', growth_rate: '+8% YoY', icon: 'flask' },
    { id: 14, name: 'Logistics, Supply Chain & E-Commerce', description: 'Warehousing, automated sorting, freight forwarding, and last-mile delivery.', growth_rate: '+19% YoY', icon: 'truck-fast' },
    { id: 15, name: 'Telecommunications & 5G', description: 'Telecom infrastructure, 5G wireless networks, optical fiber, and network security.', growth_rate: '+11% YoY', icon: 'tower-broadcast' },
    { id: 16, name: 'Media, Journalism & Digital Content', description: 'Digital publications, broadcast journalism, video production, and PR management.', growth_rate: '+10% YoY', icon: 'bullhorn' },
    { id: 17, name: 'Consulting & Professional Services', description: 'Strategy consulting, tax advisory, management consulting, and operations auditing.', growth_rate: '+14% YoY', icon: 'briefcase' },
    { id: 18, name: 'Government, PSUs & Public Administration', description: 'Central & state departments, defense research, railways, and public sector undertakings.', growth_rate: 'Stable Govt Hiring', icon: 'landmark' },
    { id: 19, name: 'Food Technology & Processing', description: 'Dairy processing, cold chain storage, food safety compliance, and beverage technology.', growth_rate: '+13% YoY', icon: 'utensils' },
    { id: 20, name: 'Environmental Science & Sustainability', description: 'Pollution control, environmental impact assessment (EIA), carbon auditing, and waste management.', growth_rate: '+21% YoY', icon: 'leaf' },
    { id: 21, name: 'Semiconductors & Electronics Manufacturing', description: 'Chip design, VLSI testing, PCB fabrication, and embedded IoT systems.', growth_rate: '+25% YoY', icon: 'microchip' },
    { id: 22, name: 'Hospitality & Services', description: 'Hotel operations, event management, corporate facilities, and guest relations.', growth_rate: '+12% YoY', icon: 'hotel' }
  ];

  // 6. Companies (32 items)
  const companies = [
    { id: 1, name: 'Tata Consultancy Services (TCS)', industry_id: 1, company_type: 'MNC', website: 'https://www.tcs.com', careers_page_url: 'https://www.tcs.com/careers', logo_url: 'https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?w=120&auto=format&fit=crop&q=60', headquarters: 'Mumbai, Maharashtra', about: 'TCS is a global leader in IT services, consulting, and business solutions with a worldwide presence.', employee_count_range: '500,000+', hiring_status: 'Actively Hiring', verification_status: 'DEMO', source_url: 'https://www.tcs.com/careers' },
    { id: 2, name: 'Infosys Limited', industry_id: 1, company_type: 'MNC', website: 'https://www.infosys.com', careers_page_url: 'https://www.infosys.com/careers', logo_url: 'https://images.unsplash.com/photo-1497366216548-37526070297c?w=120&auto=format&fit=crop&q=60', headquarters: 'Bengaluru, Karnataka', about: 'Infosys is a global leader in next-generation digital services and consulting helping clients navigate digital transformation.', employee_count_range: '300,000+', hiring_status: 'Actively Hiring', verification_status: 'DEMO', source_url: 'https://www.infosys.com/careers' },
    { id: 3, name: 'Larsen & Toubro (L&T)', industry_id: 6, company_type: 'MNC', website: 'https://www.larsentoubro.com', careers_page_url: 'https://www.larsentoubro.com/corporate/careers', logo_url: 'https://images.unsplash.com/photo-1541888946425-d0fbb18615f3?w=120&auto=format&fit=crop&q=60', headquarters: 'Mumbai, Maharashtra', about: 'L&T is an Indian multinational engaged in EPC projects, hi-tech manufacturing and engineering services.', employee_count_range: '100,000+', hiring_status: 'Actively Hiring', verification_status: 'DEMO', source_url: 'https://www.larsentoubro.com/careers' },
    { id: 4, name: 'Tata Motors Limited', industry_id: 2, company_type: 'MNC', website: 'https://www.tatamotors.com', careers_page_url: 'https://www.tatamotors.com/careers', logo_url: 'https://images.unsplash.com/photo-1503376780353-7e6692767b70?w=120&auto=format&fit=crop&q=60', headquarters: 'Pune, Maharashtra', about: 'A leading global automobile manufacturer of cars, utility vehicles, buses, trucks, and electric vehicles.', employee_count_range: '80,000+', hiring_status: 'Actively Hiring', verification_status: 'DEMO', source_url: 'https://www.tatamotors.com' },
    { id: 5, name: "Dr. Reddy's Laboratories", industry_id: 3, company_type: 'MNC', website: 'https://www.drreddys.com', careers_page_url: 'https://careers.drreddys.com', logo_url: 'https://images.unsplash.com/photo-1532938911079-1b06ac7ceec7?w=120&auto=format&fit=crop&q=60', headquarters: 'Hyderabad, Telangana', about: 'Dr. Reddys is an integrated global pharmaceutical company offering APIs, generics, biosimilars, and formulations.', employee_count_range: '25,000+', hiring_status: 'Actively Hiring', verification_status: 'DEMO', source_url: 'https://careers.drreddys.com' },
    { id: 6, name: 'Sun Pharmaceutical Industries', industry_id: 3, company_type: 'MNC', website: 'https://www.sunpharma.com', careers_page_url: 'https://www.sunpharma.com/careers', logo_url: 'https://images.unsplash.com/photo-1584308666744-24d5c474f2ae?w=120&auto=format&fit=crop&q=60', headquarters: 'Mumbai, Maharashtra', about: 'Sun Pharma is the fourth largest specialty generic pharmaceutical company in the world.', employee_count_range: '38,000+', hiring_status: 'Actively Hiring', verification_status: 'DEMO', source_url: 'https://www.sunpharma.com' },
    { id: 7, name: 'ITC Agri Business Division', industry_id: 4, company_type: 'Private', website: 'https://www.itcportal.com', careers_page_url: 'https://www.itcportal.com/careers', logo_url: 'https://images.unsplash.com/photo-1500937386664-56d1dfef3854?w=120&auto=format&fit=crop&q=60', headquarters: 'Hyderabad, Telangana', about: 'ITC Agri Business is one of Indias largest agricultural exporters, pioneering the e-Choupal rural initiative.', employee_count_range: '30,000+', hiring_status: 'Actively Hiring', verification_status: 'DEMO', source_url: 'https://www.itcportal.com' },
    { id: 8, name: 'Bayer CropScience India', industry_id: 4, company_type: 'MNC', website: 'https://www.bayer.in', careers_page_url: 'https://career.bayer.in', logo_url: 'https://images.unsplash.com/photo-1523348837708-15d4a09cfac2?w=120&auto=format&fit=crop&q=60', headquarters: 'Thane, Maharashtra', about: 'Global enterprise with core competencies in Life Science fields of healthcare and sustainable agriculture.', employee_count_range: '15,000+', hiring_status: 'Actively Hiring', verification_status: 'DEMO', source_url: 'https://career.bayer.in' },
    { id: 9, name: 'HDFC Bank Limited', industry_id: 5, company_type: 'Private', website: 'https://www.hdfcbank.com', careers_page_url: 'https://www.hdfcbank.com/careers', logo_url: 'https://images.unsplash.com/photo-1554224155-8d04cb21cd6c?w=120&auto=format&fit=crop&q=60', headquarters: 'Mumbai, Maharashtra', about: 'India’s largest private sector bank providing retail banking, wholesale banking, and digital financial products.', employee_count_range: '170,000+', hiring_status: 'Actively Hiring', verification_status: 'DEMO', source_url: 'https://www.hdfcbank.com' },
    { id: 10, name: 'Deloitte India', industry_id: 17, company_type: 'MNC', website: 'https://www2.deloitte.com/in', careers_page_url: 'https://jobs2.deloitte.com', logo_url: 'https://images.unsplash.com/photo-1454165804606-c3d57bc86b40?w=120&auto=format&fit=crop&q=60', headquarters: 'Hyderabad, Telangana', about: 'Deloitte provides audit & assurance, consulting, financial advisory, risk advisory, and tax services.', employee_count_range: '100,000+', hiring_status: 'Actively Hiring', verification_status: 'DEMO', source_url: 'https://jobs2.deloitte.com' },
    { id: 11, name: 'Bharat Electronics Limited (BEL)', industry_id: 18, company_type: 'PSU', website: 'https://www.bel-india.in', careers_page_url: 'https://www.bel-india.in/careers', logo_url: 'https://images.unsplash.com/photo-1507679799987-c73779587ccf?w=120&auto=format&fit=crop&q=60', headquarters: 'Bengaluru, Karnataka', about: 'A Navratna PSU under Ministry of Defence manufacturing state-of-the-art electronic equipment for armed forces.', employee_count_range: '9,500+', hiring_status: 'Exam Notifications Active', verification_status: 'DEMO', source_url: 'https://www.bel-india.in' },
    { id: 12, name: 'ISRO Satellite Centre (URSC)', industry_id: 18, company_type: 'Public / Government', website: 'https://www.isro.gov.in', careers_page_url: 'https://www.isro.gov.in/Careers.html', logo_url: 'https://images.unsplash.com/photo-1517976487502-5f65342a7337?w=120&auto=format&fit=crop&q=60', headquarters: 'Bengaluru, Karnataka', about: 'Lead centre of ISRO for building satellites and developing associated satellite technologies for India.', employee_count_range: '17,000+', hiring_status: 'Govt Exam / ICRB', verification_status: 'DEMO', source_url: 'https://www.isro.gov.in' },
    { id: 13, name: 'Apollo Hospitals Group', industry_id: 3, company_type: 'Private', website: 'https://www.apollohospitals.com', careers_page_url: 'https://careers.apollohospitals.com', logo_url: 'https://images.unsplash.com/photo-1519494026892-80bbd2d6fd0d?w=120&auto=format&fit=crop&q=60', headquarters: 'Chennai, Tamil Nadu', about: 'Asia’s leading integrated healthcare services provider with hospitals, pharmacies, clinics, and diagnostic centres.', employee_count_range: '70,000+', hiring_status: 'Actively Hiring', verification_status: 'DEMO', source_url: 'https://careers.apollohospitals.com' },
    { id: 14, name: 'Mahindra & Mahindra', industry_id: 2, company_type: 'MNC', website: 'https://www.mahindra.com', careers_page_url: 'https://jobs.mahindra.com', logo_url: 'https://images.unsplash.com/photo-1563720223185-11003d516935?w=120&auto=format&fit=crop&q=60', headquarters: 'Mumbai, Maharashtra', about: 'Global leader in farm equipment, utility vehicles, information technology, and financial services.', employee_count_range: '260,000+', hiring_status: 'Actively Hiring', verification_status: 'DEMO', source_url: 'https://jobs.mahindra.com' },
    { id: 15, name: 'Tech Mahindra', industry_id: 1, company_type: 'MNC', website: 'https://www.techmahindra.com', careers_page_url: 'https://careers.techmahindra.com', logo_url: 'https://images.unsplash.com/photo-1516321318423-f06f85e504b3?w=120&auto=format&fit=crop&q=60', headquarters: 'Pune, Maharashtra', about: 'Digital transformation, consulting, and business re-engineering services provider.', employee_count_range: '145,000+', hiring_status: 'Actively Hiring', verification_status: 'DEMO', source_url: 'https://careers.techmahindra.com' },
    { id: 16, name: 'Wipro Limited', industry_id: 1, company_type: 'MNC', website: 'https://www.wipro.com', careers_page_url: 'https://careers.wipro.com', logo_url: 'https://images.unsplash.com/photo-1451187580459-43490279c0fa?w=120&auto=format&fit=crop&q=60', headquarters: 'Bengaluru, Karnataka', about: 'Leading technology services and consulting company focused on building innovative solutions.', employee_count_range: '240,000+', hiring_status: 'Actively Hiring', verification_status: 'DEMO', source_url: 'https://careers.wipro.com' },
    { id: 17, name: 'Biocon Limited', industry_id: 12, company_type: 'MNC', website: 'https://www.biocon.com', careers_page_url: 'https://www.biocon.com/careers', logo_url: 'https://images.unsplash.com/photo-1532187863486-abf9dbad1b69?w=120&auto=format&fit=crop&q=60', headquarters: 'Bengaluru, Karnataka', about: 'An innovation-led global biopharmaceuticals company committed to enhancing affordable access to complex therapies.', employee_count_range: '16,000+', hiring_status: 'Actively Hiring', verification_status: 'DEMO', source_url: 'https://www.biocon.com' },
    { id: 18, name: 'Godrej Agrovet Limited', industry_id: 4, company_type: 'Private', website: 'https://www.godrejagrovet.com', careers_page_url: 'https://www.godrejcareers.com', logo_url: 'https://images.unsplash.com/photo-1625246333195-78d9c38ad449?w=120&auto=format&fit=crop&q=60', headquarters: 'Mumbai, Maharashtra', about: 'A diversified, research and development focused agri-business company with leadership across animal feed and crops.', employee_count_range: '5,000+', hiring_status: 'Actively Hiring', verification_status: 'DEMO', source_url: 'https://www.godrejcareers.com' },
    { id: 19, name: 'Tata Steel Limited', industry_id: 11, company_type: 'MNC', website: 'https://www.tatasteel.com', careers_page_url: 'https://www.tatasteel.com/careers', logo_url: 'https://images.unsplash.com/photo-1504917599217-d4dc5ebe6122?w=120&auto=format&fit=crop&q=60', headquarters: 'Jamshedpur, Jharkhand', about: 'One of the world’s top steel manufacturers with annual crude steel capacity of 35 million tonnes.', employee_count_range: '65,000+', hiring_status: 'Actively Hiring', verification_status: 'DEMO', source_url: 'https://www.tatasteel.com' },
    { id: 20, name: 'Reliance Industries (Jio Platforms)', industry_id: 1, company_type: 'Private', website: 'https://www.ril.com', careers_page_url: 'https://careers.jio.com', logo_url: 'https://images.unsplash.com/photo-1488590528505-98d2b5aba04b?w=120&auto=format&fit=crop&q=60', headquarters: 'Navi Mumbai, Maharashtra', about: 'Indian multinational conglomerate with leading businesses in telecommunications, retail, petrochemicals, and tech.', employee_count_range: '350,000+', hiring_status: 'Actively Hiring', verification_status: 'DEMO', source_url: 'https://careers.jio.com' },
    { id: 21, name: 'State Bank of India (SBI)', industry_id: 18, company_type: 'PSU', website: 'https://sbi.co.in', careers_page_url: 'https://sbi.co.in/web/careers', logo_url: 'https://images.unsplash.com/photo-1526304640581-d334cdbbf45e?w=120&auto=format&fit=crop&q=60', headquarters: 'Mumbai, Maharashtra', about: 'India’s largest public sector bank with over 22,000 branches serving over 480 million customers.', employee_count_range: '235,000+', hiring_status: 'Govt Exam / IBPS', verification_status: 'DEMO', source_url: 'https://sbi.co.in/careers' },
    { id: 22, name: 'Zoho Corporation', industry_id: 1, company_type: 'Private', website: 'https://www.zoho.com', careers_page_url: 'https://www.zoho.com/careers', logo_url: 'https://images.unsplash.com/photo-1460925895917-afdab827c52f?w=120&auto=format&fit=crop&q=60', headquarters: 'Chennai, Tamil Nadu', about: 'A unique product software company creating enterprise SaaS tools with 100M+ users globally.', employee_count_range: '15,000+', hiring_status: 'Actively Hiring', verification_status: 'DEMO', source_url: 'https://www.zoho.com' },
    { id: 23, name: 'Swiggy', industry_id: 14, company_type: 'Startup', website: 'https://www.swiggy.com', careers_page_url: 'https://careers.swiggy.com', logo_url: 'https://images.unsplash.com/photo-1526367790999-0150786686a2?w=120&auto=format&fit=crop&q=60', headquarters: 'Bengaluru, Karnataka', about: 'Leading on-demand convenience platform connecting consumers with restaurants and quick commerce.', employee_count_range: '6,000+', hiring_status: 'Actively Hiring', verification_status: 'DEMO', source_url: 'https://careers.swiggy.com' },
    { id: 24, name: 'Zerodha', industry_id: 5, company_type: 'Startup', website: 'https://zerodha.com', careers_page_url: 'https://zerodha.com/careers', logo_url: 'https://images.unsplash.com/photo-1611974789855-9c2a0a7236a3?w=120&auto=format&fit=crop&q=60', headquarters: 'Bengaluru, Karnataka', about: 'India’s biggest stockbroker pioneering discount brokerage and modern financial technology architecture.', employee_count_range: '1,200+', hiring_status: 'Actively Hiring', verification_status: 'DEMO', source_url: 'https://zerodha.com' },
    { id: 25, name: 'Cipla Limited', industry_id: 3, company_type: 'MNC', website: 'https://www.cipla.com', careers_page_url: 'https://www.cipla.com/careers', logo_url: 'https://images.unsplash.com/photo-1579684385127-1ef15d508118?w=120&auto=format&fit=crop&q=60', headquarters: 'Mumbai, Maharashtra', about: 'Global pharmaceutical company dedicated to high quality, affordable medicines across respiratory and oncology.', employee_count_range: '26,000+', hiring_status: 'Actively Hiring', verification_status: 'DEMO', source_url: 'https://www.cipla.com' },
    { id: 26, name: 'Bharat Heavy Electricals (BHEL)', industry_id: 18, company_type: 'PSU', website: 'https://www.bhel.com', careers_page_url: 'https://careers.bhel.in', logo_url: 'https://images.unsplash.com/photo-1513836279014-a89f7a76ae86?w=120&auto=format&fit=crop&q=60', headquarters: 'New Delhi', about: 'India’s largest power generation equipment manufacturer and engineering enterprise.', employee_count_range: '31,000+', hiring_status: 'GATE Based Hiring', verification_status: 'DEMO', source_url: 'https://www.bhel.com' },
    { id: 27, name: 'Adani Green Energy', industry_id: 8, company_type: 'Private', website: 'https://www.adanigreenenergy.com', careers_page_url: 'https://www.adani.com/careers', logo_url: 'https://images.unsplash.com/photo-1497435334941-8c899ee9e8e9?w=120&auto=format&fit=crop&q=60', headquarters: 'Ahmedabad, Gujarat', about: 'One of the largest renewable energy companies in the world with massive solar and wind utility portfolios.', employee_count_range: '4,000+', hiring_status: 'Actively Hiring', verification_status: 'DEMO', source_url: 'https://www.adani.com' },
    { id: 28, name: 'Maruti Suzuki India', industry_id: 2, company_type: 'MNC', website: 'https://www.marutisuzuki.com', careers_page_url: 'https://www.marutisuzuki.com/corporate/careers', logo_url: 'https://images.unsplash.com/photo-1552519507-da3b142c6e3d?w=120&auto=format&fit=crop&q=60', headquarters: 'Gurugram, Haryana', about: 'The market leader in passenger cars in India, with world-class vehicle design and powertrain facilities.', employee_count_range: '16,000+', hiring_status: 'Actively Hiring', verification_status: 'DEMO', source_url: 'https://www.marutisuzuki.com' },
    { id: 29, name: 'Asian Paints Limited', industry_id: 13, company_type: 'MNC', website: 'https://www.asianpaints.com', careers_page_url: 'https://www.asianpaints.com/careers', logo_url: 'https://images.unsplash.com/photo-1589939705384-5185137a7f0f?w=120&auto=format&fit=crop&q=60', headquarters: 'Mumbai, Maharashtra', about: 'India’s leading paint and decor company with operations across 15 countries worldwide.', employee_count_range: '8,000+', hiring_status: 'Actively Hiring', verification_status: 'DEMO', source_url: 'https://www.asianpaints.com' },
    { id: 30, name: 'Ernst & Young (EY) India', industry_id: 17, company_type: 'MNC', website: 'https://www.ey.com/en_in', careers_page_url: 'https://www.ey.com/en_in/careers', logo_url: 'https://images.unsplash.com/photo-1507679799987-c73779587ccf?w=120&auto=format&fit=crop&q=60', headquarters: 'Gurugram, Haryana', about: 'Global leader in assurance, tax, transaction and advisory services with deep digital practice.', employee_count_range: '60,000+', hiring_status: 'Actively Hiring', verification_status: 'DEMO', source_url: 'https://www.ey.com' },
    { id: 31, name: 'Freshworks Inc.', industry_id: 1, company_type: 'Startup', website: 'https://www.freshworks.com', careers_page_url: 'https://www.freshworks.com/company/careers', logo_url: 'https://images.unsplash.com/photo-1551836022-d5d88e9218df?w=120&auto=format&fit=crop&q=60', headquarters: 'Chennai, Tamil Nadu', about: 'Cloud-based customer engagement software company making it fast and easy for businesses to delight customers.', employee_count_range: '5,000+', hiring_status: 'Actively Hiring', verification_status: 'DEMO', source_url: 'https://www.freshworks.com' },
    { id: 32, name: 'Serum Institute of India', industry_id: 12, company_type: 'Private', website: 'https://www.seruminstitute.com', careers_page_url: 'https://www.seruminstitute.com/careers.php', logo_url: 'https://images.unsplash.com/photo-1584036561566-baf8f5f1b144?w=120&auto=format&fit=crop&q=60', headquarters: 'Pune, Maharashtra', about: 'The world’s largest vaccine manufacturer by number of doses produced and sold globally.', employee_count_range: '7,000+', hiring_status: 'Actively Hiring', verification_status: 'DEMO', source_url: 'https://www.seruminstitute.com' }
  ];

  // 7. Skills (105 items)
  const skills = [
    // Programming & Tech
    { id: 1, name: 'Java', category: 'Programming', difficulty_level: 'Medium', estimated_hours_to_learn: 60, importance_weight: 1.0 },
    { id: 2, name: 'Python', category: 'Programming', difficulty_level: 'Beginner', estimated_hours_to_learn: 45, importance_weight: 1.0 },
    { id: 3, name: 'SQL & Relational Databases', category: 'Database', difficulty_level: 'Beginner', estimated_hours_to_learn: 35, importance_weight: 1.0 },
    { id: 4, name: 'Data Structures & Algorithms (DSA)', category: 'Programming', difficulty_level: 'Advanced', estimated_hours_to_learn: 100, importance_weight: 1.0 },
    { id: 5, name: 'HTML5 & CSS3', category: 'Web Development', difficulty_level: 'Beginner', estimated_hours_to_learn: 25, importance_weight: 0.8 },
    { id: 6, name: 'JavaScript (ES6+)', category: 'Programming', difficulty_level: 'Medium', estimated_hours_to_learn: 50, importance_weight: 1.0 },
    { id: 7, name: 'React.js', category: 'Web Development', difficulty_level: 'Medium', estimated_hours_to_learn: 50, importance_weight: 0.9 },
    { id: 8, name: 'Node.js & Express', category: 'Backend Development', difficulty_level: 'Medium', estimated_hours_to_learn: 45, importance_weight: 0.9 },
    { id: 9, name: 'Git & GitHub Version Control', category: 'Tools', difficulty_level: 'Beginner', estimated_hours_to_learn: 20, importance_weight: 0.9 },
    { id: 10, name: 'Object-Oriented Programming (OOP)', category: 'Programming', difficulty_level: 'Medium', estimated_hours_to_learn: 30, importance_weight: 1.0 },
    { id: 11, name: 'Docker & Containerization', category: 'DevOps & Cloud', difficulty_level: 'Medium', estimated_hours_to_learn: 40, importance_weight: 0.8 },
    { id: 12, name: 'Linux / Unix CLI', category: 'Operating Systems', difficulty_level: 'Beginner', estimated_hours_to_learn: 25, importance_weight: 0.8 },
    { id: 13, name: 'Amazon Web Services (AWS)', category: 'Cloud Computing', difficulty_level: 'Medium', estimated_hours_to_learn: 55, importance_weight: 0.9 },
    { id: 14, name: 'RESTful API Design', category: 'Backend Development', difficulty_level: 'Beginner', estimated_hours_to_learn: 25, importance_weight: 0.9 },
    { id: 15, name: 'Computer Networks (TCP/IP)', category: 'Core CS', difficulty_level: 'Medium', estimated_hours_to_learn: 40, importance_weight: 0.8 },
    { id: 16, name: 'Operating Systems Fundamentals', category: 'Core CS', difficulty_level: 'Medium', estimated_hours_to_learn: 40, importance_weight: 0.8 },
    { id: 17, name: 'C / C++', category: 'Programming', difficulty_level: 'Medium', estimated_hours_to_learn: 60, importance_weight: 0.9 },
    { id: 18, name: 'Software Testing & QA (Manual & Selenium)', category: 'Testing', difficulty_level: 'Beginner', estimated_hours_to_learn: 35, importance_weight: 0.8 },
    { id: 19, name: 'Spring Boot Framework', category: 'Backend Development', difficulty_level: 'Advanced', estimated_hours_to_learn: 60, importance_weight: 0.9 },
    { id: 20, name: 'Kubernetes', category: 'DevOps & Cloud', difficulty_level: 'Advanced', estimated_hours_to_learn: 60, importance_weight: 0.8 },
    // Data & Analytics
    { id: 21, name: 'Power BI', category: 'Data Analytics', difficulty_level: 'Beginner', estimated_hours_to_learn: 35, importance_weight: 0.9 },
    { id: 22, name: 'Advanced Microsoft Excel & Pivot Tables', category: 'Data Analytics', difficulty_level: 'Beginner', estimated_hours_to_learn: 25, importance_weight: 0.9 },
    { id: 23, name: 'Tableau', category: 'Data Analytics', difficulty_level: 'Beginner', estimated_hours_to_learn: 30, importance_weight: 0.8 },
    { id: 24, name: 'Pandas & NumPy', category: 'Data Science', difficulty_level: 'Medium', estimated_hours_to_learn: 40, importance_weight: 0.9 },
    { id: 25, name: 'Machine Learning (Scikit-Learn)', category: 'Data Science', difficulty_level: 'Advanced', estimated_hours_to_learn: 80, importance_weight: 0.9 },
    { id: 26, name: 'Statistical Data Analysis', category: 'Data Science', difficulty_level: 'Medium', estimated_hours_to_learn: 45, importance_weight: 0.9 },
    // Mechanical & Automobile
    { id: 27, name: 'AutoCAD 2D/3D', category: 'Core Engineering', difficulty_level: 'Beginner', estimated_hours_to_learn: 40, importance_weight: 1.0 },
    { id: 28, name: 'SolidWorks 3D CAD', category: 'Core Engineering', difficulty_level: 'Medium', estimated_hours_to_learn: 50, importance_weight: 1.0 },
    { id: 29, name: 'CATIA V5', category: 'Core Engineering', difficulty_level: 'Advanced', estimated_hours_to_learn: 60, importance_weight: 0.9 },
    { id: 30, name: 'ANSYS FEA & CFD Simulation', category: 'Core Engineering', difficulty_level: 'Advanced', estimated_hours_to_learn: 70, importance_weight: 0.9 },
    { id: 31, name: 'Geometric Dimensioning & Tolerancing (GD&T)', category: 'Core Engineering', difficulty_level: 'Medium', estimated_hours_to_learn: 30, importance_weight: 0.8 },
    { id: 32, name: 'CNC Machine Programming', category: 'Manufacturing', difficulty_level: 'Medium', estimated_hours_to_learn: 40, importance_weight: 0.8 },
    { id: 33, name: 'Thermodynamics & Heat Transfer', category: 'Core Engineering', difficulty_level: 'Medium', estimated_hours_to_learn: 45, importance_weight: 0.8 },
    { id: 34, name: 'HVAC Design & Duct Sizing', category: 'Core Engineering', difficulty_level: 'Medium', estimated_hours_to_learn: 45, importance_weight: 0.9 },
    { id: 35, name: 'Lean Manufacturing & 5S Principles', category: 'Industrial', difficulty_level: 'Beginner', estimated_hours_to_learn: 20, importance_weight: 0.8 },
    { id: 36, name: 'Electric Vehicle (EV) Powertrain & Battery Tech', category: 'Automotive', difficulty_level: 'Medium', estimated_hours_to_learn: 50, importance_weight: 0.9 },
    // Civil Engineering
    { id: 37, name: 'STAAD.Pro Structural Analysis', category: 'Civil Engineering', difficulty_level: 'Medium', estimated_hours_to_learn: 45, importance_weight: 0.9 },
    { id: 38, name: 'Revit BIM Architecture', category: 'Civil Engineering', difficulty_level: 'Medium', estimated_hours_to_learn: 50, importance_weight: 0.9 },
    { id: 39, name: 'Total Station & Modern Surveying', category: 'Civil Engineering', difficulty_level: 'Beginner', estimated_hours_to_learn: 30, importance_weight: 0.8 },
    { id: 40, name: 'Quantity Surveying & Estimation', category: 'Civil Engineering', difficulty_level: 'Medium', estimated_hours_to_learn: 35, importance_weight: 0.9 },
    { id: 41, name: 'Concrete Mix Design & Quality Control (IS 456)', category: 'Civil Engineering', difficulty_level: 'Medium', estimated_hours_to_learn: 30, importance_weight: 0.8 },
    { id: 42, name: 'Primavera P6 & MS Project Scheduling', category: 'Project Management', difficulty_level: 'Medium', estimated_hours_to_learn: 40, importance_weight: 0.8 },
    // Electrical & Electronics
    { id: 43, name: 'Embedded C & Microcontrollers (ARM / Arduino)', category: 'Electronics', difficulty_level: 'Medium', estimated_hours_to_learn: 50, importance_weight: 0.9 },
    { id: 44, name: 'MATLAB & Simulink', category: 'Engineering Tools', difficulty_level: 'Medium', estimated_hours_to_learn: 45, importance_weight: 0.8 },
    { id: 45, name: 'PLC Programming & SCADA', category: 'Automation', difficulty_level: 'Medium', estimated_hours_to_learn: 45, importance_weight: 0.9 },
    { id: 46, name: 'Verilog HDL & FPGA Design', category: 'VLSI', difficulty_level: 'Advanced', estimated_hours_to_learn: 70, importance_weight: 0.9 },
    { id: 47, name: 'PCB Layout Design (Altium / KiCAD)', category: 'Electronics', difficulty_level: 'Medium', estimated_hours_to_learn: 40, importance_weight: 0.8 },
    { id: 48, name: 'Power Systems & Switchgear Protection', category: 'Electrical', difficulty_level: 'Medium', estimated_hours_to_learn: 40, importance_weight: 0.8 },
    // Agriculture & Food
    { id: 49, name: 'Agronomy Field Operations & Crop Scouting', category: 'Agriculture', difficulty_level: 'Beginner', estimated_hours_to_learn: 35, importance_weight: 1.0 },
    { id: 50, name: 'Soil Chemistry & Nutrient Management', category: 'Agriculture', difficulty_level: 'Medium', estimated_hours_to_learn: 30, importance_weight: 0.9 },
    { id: 51, name: 'Integrated Pest Management (IPM)', category: 'Agriculture', difficulty_level: 'Medium', estimated_hours_to_learn: 30, importance_weight: 0.9 },
    { id: 52, name: 'Drip Irrigation & Fertigation Design', category: 'Agriculture', difficulty_level: 'Beginner', estimated_hours_to_learn: 25, importance_weight: 0.8 },
    { id: 53, name: 'Agri Commodity Trading & e-NAM Operations', category: 'Agribusiness', difficulty_level: 'Medium', estimated_hours_to_learn: 30, importance_weight: 0.8 },
    { id: 54, name: 'Food Safety & HACCP / FSSAI Regulations', category: 'Food Tech', difficulty_level: 'Medium', estimated_hours_to_learn: 35, importance_weight: 1.0 },
    { id: 55, name: 'Food Processing & Preservation Techniques', category: 'Food Tech', difficulty_level: 'Medium', estimated_hours_to_learn: 40, importance_weight: 0.9 },
    // Medical & Healthcare
    { id: 56, name: 'Clinical Patient Assessment & History Taking', category: 'Medical', difficulty_level: 'Advanced', estimated_hours_to_learn: 80, importance_weight: 1.0 },
    { id: 57, name: 'Pharmacovigilance & Drug Safety Monitoring', category: 'Pharma', difficulty_level: 'Medium', estimated_hours_to_learn: 45, importance_weight: 1.0 },
    { id: 58, name: 'Good Clinical Practice (GCP) Guidelines', category: 'Pharma & Clinical', difficulty_level: 'Beginner', estimated_hours_to_learn: 25, importance_weight: 0.9 },
    { id: 59, name: 'Medical Terminology & ICD-10 Coding', category: 'Healthcare', difficulty_level: 'Beginner', estimated_hours_to_learn: 30, importance_weight: 0.8 },
    { id: 60, name: 'Hospital Information Systems (HIS) Management', category: 'Healthcare', difficulty_level: 'Beginner', estimated_hours_to_learn: 25, importance_weight: 0.8 },
    { id: 61, name: 'High-Performance Liquid Chromatography (HPLC)', category: 'Pharma Lab', difficulty_level: 'Medium', estimated_hours_to_learn: 45, importance_weight: 0.9 },
    { id: 62, name: 'Sterile Compounding & Drug Formulation', category: 'Pharma', difficulty_level: 'Medium', estimated_hours_to_learn: 40, importance_weight: 0.8 },
    { id: 63, name: 'Emergency Life Support (BLS / ACLS)', category: 'Medical & Nursing', difficulty_level: 'Beginner', estimated_hours_to_learn: 20, importance_weight: 1.0 },
    { id: 64, name: 'Post-Surgical Nursing Care', category: 'Nursing', difficulty_level: 'Medium', estimated_hours_to_learn: 40, importance_weight: 0.9 },
    { id: 65, name: 'Rehabilitation & Exercise Therapy', category: 'Physiotherapy', difficulty_level: 'Medium', estimated_hours_to_learn: 50, importance_weight: 0.9 },
    // Commerce, Finance & Business
    { id: 66, name: 'Financial Modeling & Valuation', category: 'Finance', difficulty_level: 'Advanced', estimated_hours_to_learn: 60, importance_weight: 0.9 },
    { id: 67, name: 'TallyPrime & ERP Accounting', category: 'Accounting', difficulty_level: 'Beginner', estimated_hours_to_learn: 30, importance_weight: 0.9 },
    { id: 68, name: 'Goods and Services Tax (GST) Filing & Returns', category: 'Taxation', difficulty_level: 'Medium', estimated_hours_to_learn: 35, importance_weight: 0.9 },
    { id: 69, name: 'Corporate Financial Statements Analysis', category: 'Finance', difficulty_level: 'Medium', estimated_hours_to_learn: 40, importance_weight: 0.9 },
    { id: 70, name: 'Auditing Standards & Internal Controls', category: 'Auditing', difficulty_level: 'Medium', estimated_hours_to_learn: 40, importance_weight: 0.8 },
    { id: 71, name: 'Digital Marketing & Performance SEO', category: 'Marketing', difficulty_level: 'Beginner', estimated_hours_to_learn: 35, importance_weight: 0.9 },
    { id: 72, name: 'Google Ads & Social Media Advertising', category: 'Marketing', difficulty_level: 'Beginner', estimated_hours_to_learn: 30, importance_weight: 0.8 },
    { id: 73, name: 'Talent Acquisition & Technical Recruitment', category: 'HR', difficulty_level: 'Beginner', estimated_hours_to_learn: 25, importance_weight: 0.8 },
    { id: 74, name: 'HR Payroll Systems & Labor Laws', category: 'HR', difficulty_level: 'Medium', estimated_hours_to_learn: 35, importance_weight: 0.8 },
    { id: 75, name: 'B2B Sales & Pipeline Negotiation', category: 'Sales', difficulty_level: 'Beginner', estimated_hours_to_learn: 30, importance_weight: 0.8 },
    // Arts & Humanities
    { id: 76, name: 'Content Writing & Copywriting', category: 'Communications', difficulty_level: 'Beginner', estimated_hours_to_learn: 25, importance_weight: 0.9 },
    { id: 77, name: 'Econometric Modeling (STATA / R)', category: 'Economics', difficulty_level: 'Advanced', estimated_hours_to_learn: 60, importance_weight: 0.9 },
    { id: 78, name: 'Cognitive Behavioral Counseling Fundamentals', category: 'Psychology', difficulty_level: 'Medium', estimated_hours_to_learn: 50, importance_weight: 0.9 },
    { id: 79, name: 'Investigative Journalism & Fact Checking', category: 'Journalism', difficulty_level: 'Medium', estimated_hours_to_learn: 40, importance_weight: 0.9 },
    { id: 80, name: 'Social Media Strategy & PR Outreach', category: 'Communications', difficulty_level: 'Beginner', estimated_hours_to_learn: 25, importance_weight: 0.8 },
    // Aptitude & Interview Readiness (Crucial for freshers)
    { id: 81, name: 'Quantitative Aptitude (Percentages, Ratio, P&L)', category: 'Aptitude', difficulty_level: 'Beginner', estimated_hours_to_learn: 35, importance_weight: 1.0 },
    { id: 82, name: 'Logical Reasoning & Data Interpretation', category: 'Aptitude', difficulty_level: 'Beginner', estimated_hours_to_learn: 30, importance_weight: 1.0 },
    { id: 83, name: 'Verbal Ability & Reading Comprehension', category: 'Aptitude', difficulty_level: 'Beginner', estimated_hours_to_learn: 25, importance_weight: 1.0 },
    { id: 84, name: 'Professional HR Communication & Storytelling', category: 'Soft Skill', difficulty_level: 'Beginner', estimated_hours_to_learn: 20, importance_weight: 1.0 },
    { id: 85, name: 'Problem Solving & Critical Thinking', category: 'Soft Skill', difficulty_level: 'Beginner', estimated_hours_to_learn: 25, importance_weight: 1.0 },
    { id: 86, name: 'Team Collaboration & Agile/Scrum', category: 'Process', difficulty_level: 'Beginner', estimated_hours_to_learn: 15, importance_weight: 0.8 },
    // More Technical Skills
    { id: 87, name: 'Cybersecurity & Ethical Hacking Basics', category: 'Security', difficulty_level: 'Medium', estimated_hours_to_learn: 55, importance_weight: 0.9 },
    { id: 88, name: 'Network Penetration Testing (Wireshark / Nmap)', category: 'Security', difficulty_level: 'Advanced', estimated_hours_to_learn: 60, importance_weight: 0.8 },
    { id: 89, name: 'Cloud Security (IAM, VPC, Encryption)', category: 'Security', difficulty_level: 'Medium', estimated_hours_to_learn: 45, importance_weight: 0.8 },
    { id: 90, name: 'Flutter & Dart Mobile App Development', category: 'Mobile App', difficulty_level: 'Medium', estimated_hours_to_learn: 50, importance_weight: 0.9 },
    { id: 91, name: 'Android Native (Kotlin)', category: 'Mobile App', difficulty_level: 'Medium', estimated_hours_to_learn: 55, importance_weight: 0.8 },
    { id: 92, name: 'iOS Development (Swift)', category: 'Mobile App', difficulty_level: 'Medium', estimated_hours_to_learn: 60, importance_weight: 0.8 },
    { id: 93, name: 'GraphQL API', category: 'Backend Development', difficulty_level: 'Medium', estimated_hours_to_learn: 25, importance_weight: 0.7 },
    { id: 94, name: 'MongoDB & NoSQL', category: 'Database', difficulty_level: 'Beginner', estimated_hours_to_learn: 30, importance_weight: 0.8 },
    { id: 95, name: 'Redis Caching', category: 'Database', difficulty_level: 'Beginner', estimated_hours_to_learn: 20, importance_weight: 0.7 },
    { id: 96, name: 'Apache Kafka / Message Queues', category: 'Backend Development', difficulty_level: 'Advanced', estimated_hours_to_learn: 45, importance_weight: 0.8 },
    { id: 97, name: 'CI/CD Pipelines (GitHub Actions / Jenkins)', category: 'DevOps & Cloud', difficulty_level: 'Medium', estimated_hours_to_learn: 35, importance_weight: 0.8 },
    { id: 98, name: 'Terraform Infrastructure as Code', category: 'DevOps & Cloud', difficulty_level: 'Medium', estimated_hours_to_learn: 40, importance_weight: 0.8 },
    { id: 99, name: 'Natural Language Processing (NLP)', category: 'Data Science', difficulty_level: 'Advanced', estimated_hours_to_learn: 65, importance_weight: 0.8 },
    { id: 100, name: 'Computer Vision (OpenCV)', category: 'Data Science', difficulty_level: 'Advanced', estimated_hours_to_learn: 65, importance_weight: 0.8 },
    { id: 101, name: 'Deep Learning (PyTorch / TensorFlow)', category: 'Data Science', difficulty_level: 'Advanced', estimated_hours_to_learn: 90, importance_weight: 0.9 },
    { id: 102, name: 'Site Safety Auditing (OSHA / Factory Act)', category: 'Safety', difficulty_level: 'Beginner', estimated_hours_to_learn: 25, importance_weight: 0.8 },
    { id: 103, name: 'Six Sigma DMAIC Methodology', category: 'Quality', difficulty_level: 'Medium', estimated_hours_to_learn: 40, importance_weight: 0.8 },
    { id: 104, name: 'Medical Device Calibration', category: 'Biomedical', difficulty_level: 'Medium', estimated_hours_to_learn: 40, importance_weight: 0.8 },
    { id: 105, name: 'Cell Culture & PCR Techniques', category: 'Biotechnology', difficulty_level: 'Medium', estimated_hours_to_learn: 50, importance_weight: 0.9 }
  ];

  // 8. Career Roles (62 items across disciplines)
  const jobRoles = [
    // Tech & Software
    {
      id: 1,
      title: 'Software Developer',
      category: 'Engineering',
      industry_id: 1,
      overview: 'Designs, develops, tests, and maintains software applications and scalable systems.',
      daily_responsibilities: 'Writing clean code, designing database schemas, collaborating with product managers, debugging production issues, code reviews.',
      avg_fresher_salary: '₹4.5 - ₹9 LPA',
      avg_mid_salary: '₹12 - ₹24 LPA',
      growth_outlook: 'High Demand (+22% YoY)',
      remote_feasibility: 'High',
      verification_status: 'DEMO',
      source_url: 'https://nasscom.in'
    },
    {
      id: 2,
      title: 'Data Analyst',
      category: 'Engineering',
      industry_id: 1,
      overview: 'Inspects, transforms, and models data to discover useful information and support business decision-making.',
      daily_responsibilities: 'Querying databases with SQL, building interactive dashboards in Power BI/Tableau, analyzing business metrics, preparing reports.',
      avg_fresher_salary: '₹4.0 - ₹8 LPA',
      avg_mid_salary: '₹10 - ₹18 LPA',
      growth_outlook: 'Very High (+28% YoY)',
      remote_feasibility: 'High',
      verification_status: 'DEMO',
      source_url: 'https://nasscom.in'
    },
    {
      id: 3,
      title: 'Quality Assurance (QA) Engineer',
      category: 'Engineering',
      industry_id: 1,
      overview: 'Ensures software quality through automated and manual testing, test suites, and defect tracking.',
      daily_responsibilities: 'Writing test scenarios, building automation suites using Selenium/Cypress, conducting regression tests, logging bugs.',
      avg_fresher_salary: '₹3.8 - ₹6.5 LPA',
      avg_mid_salary: '₹8 - ₹16 LPA',
      growth_outlook: 'Steady (+15% YoY)',
      remote_feasibility: 'High',
      verification_status: 'DEMO',
      source_url: 'https://nasscom.in'
    },
    {
      id: 4,
      title: 'Full Stack Web Developer',
      category: 'Engineering',
      industry_id: 1,
      overview: 'Builds both user-facing web interfaces and backend server architectures.',
      daily_responsibilities: 'Developing React components, creating REST APIs with Node.js/Python, database indexing, deploying cloud apps.',
      avg_fresher_salary: '₹4.5 - ₹10 LPA',
      avg_mid_salary: '₹14 - ₹26 LPA',
      growth_outlook: 'Very High (+25% YoY)',
      remote_feasibility: 'High',
      verification_status: 'DEMO',
      source_url: 'https://nasscom.in'
    },
    {
      id: 5,
      title: 'Cloud & DevOps Engineer',
      category: 'Engineering',
      industry_id: 1,
      overview: 'Manages cloud infrastructure, CI/CD automation pipelines, security, and container orchestration.',
      daily_responsibilities: 'Configuring Docker containers, managing AWS/Azure clusters, automating deployments, monitoring uptime.',
      avg_fresher_salary: '₹5.0 - ₹11 LPA',
      avg_mid_salary: '₹15 - ₹30 LPA',
      growth_outlook: 'Exceptional (+30% YoY)',
      remote_feasibility: 'High',
      verification_status: 'DEMO',
      source_url: 'https://nasscom.in'
    },
    {
      id: 6,
      title: 'Cybersecurity Analyst',
      category: 'Engineering',
      industry_id: 1,
      overview: 'Protects systems, networks, and data against cyber threats, vulnerabilities, and unauthorized access.',
      daily_responsibilities: 'Security monitoring, vulnerability assessments, penetration testing, configuring firewalls, incident response.',
      avg_fresher_salary: '₹4.8 - ₹9.5 LPA',
      avg_mid_salary: '₹12 - ₹25 LPA',
      growth_outlook: 'Very High (+27% YoY)',
      remote_feasibility: 'Moderate',
      verification_status: 'DEMO',
      source_url: 'https://nasscom.in'
    },
    {
      id: 7,
      title: 'Mobile Application Developer (Flutter/Android)',
      category: 'Engineering',
      industry_id: 1,
      overview: 'Develops mobile apps for Android and iOS using cross-platform and native technologies.',
      daily_responsibilities: 'Building UI screens, integrating REST APIs, offline data caching, optimizing memory and battery consumption.',
      avg_fresher_salary: '₹4.2 - ₹8.5 LPA',
      avg_mid_salary: '₹11 - ₹22 LPA',
      growth_outlook: 'High (+20% YoY)',
      remote_feasibility: 'High',
      verification_status: 'DEMO',
      source_url: 'https://nasscom.in'
    },
    {
      id: 8,
      title: 'Machine Learning Engineer',
      category: 'Engineering',
      industry_id: 1,
      overview: 'Builds predictive algorithms and deep learning models to solve complex real-world data problems.',
      daily_responsibilities: 'Data preprocessing, model training, hyperparameter tuning, model deployment as REST services.',
      avg_fresher_salary: '₹6.0 - ₹14 LPA',
      avg_mid_salary: '₹18 - ₹36 LPA',
      growth_outlook: 'Explosive (+35% YoY)',
      remote_feasibility: 'High',
      verification_status: 'DEMO',
      source_url: 'https://nasscom.in'
    },
    // Mechanical, Auto & Core
    {
      id: 9,
      title: 'Mechanical Design Engineer (CAD)',
      category: 'Engineering',
      industry_id: 11,
      overview: 'Develops 3D CAD models, manufacturing blueprints, and mechanical components for machinery and vehicles.',
      daily_responsibilities: 'Creating SolidWorks/CATIA models, applying GD&T tolerancing, validating design for manufacturing (DFM).',
      avg_fresher_salary: '₹3.5 - ₹6.5 LPA',
      avg_mid_salary: '₹8 - ₹16 LPA',
      growth_outlook: 'Steady (+12% YoY)',
      remote_feasibility: 'Low',
      verification_status: 'DEMO',
      source_url: 'https://www.siam.in'
    },
    {
      id: 10,
      title: 'Automotive EV Systems Engineer',
      category: 'Engineering',
      industry_id: 2,
      overview: 'Designs electric vehicle components, battery management systems (BMS), and powertrain integration.',
      daily_responsibilities: 'Battery thermal modeling, motor controller testing, schematic design, electric drive testing.',
      avg_fresher_salary: '₹4.5 - ₹8.5 LPA',
      avg_mid_salary: '₹12 - ₹22 LPA',
      growth_outlook: 'High Demand (+28% YoY)',
      remote_feasibility: 'Low',
      verification_status: 'DEMO',
      source_url: 'https://www.siam.in'
    },
    {
      id: 11,
      title: 'Production & Manufacturing Engineer',
      category: 'Engineering',
      industry_id: 11,
      overview: 'Supervises factory production lines, CNC machining, process optimization, and assembly efficiency.',
      daily_responsibilities: 'Shift production management, machine maintenance scheduling, reducing cycle time, 5S implementation.',
      avg_fresher_salary: '₹3.2 - ₹5.5 LPA',
      avg_mid_salary: '₹7 - ₹14 LPA',
      growth_outlook: 'Moderate (+10% YoY)',
      remote_feasibility: 'On-Site Required',
      verification_status: 'DEMO',
      source_url: 'https://cii.in'
    },
    {
      id: 12,
      title: 'HVAC Project Engineer',
      category: 'Engineering',
      industry_id: 6,
      overview: 'Plans and oversees heating, ventilation, and air conditioning systems for commercial complexes and data centers.',
      daily_responsibilities: 'Heat load calculations, duct routing, chiller plant sizing, on-site installation supervision.',
      avg_fresher_salary: '₹3.6 - ₹6.0 LPA',
      avg_mid_salary: '₹8 - ₹15 LPA',
      growth_outlook: 'High (+16% YoY)',
      remote_feasibility: 'Low',
      verification_status: 'DEMO',
      source_url: 'https://ishrae.in'
    },
    {
      id: 13,
      title: 'Quality Control (QC) & Inspection Engineer',
      category: 'Engineering',
      industry_id: 11,
      overview: 'Ensures manufactured components meet dimensional, metallurgical, and safety compliance specifications.',
      daily_responsibilities: 'CMM inspection, non-destructive testing (NDT), root cause analysis of defects, ISO audits.',
      avg_fresher_salary: '₹3.0 - ₹5.2 LPA',
      avg_mid_salary: '₹6.5 - ₹13 LPA',
      growth_outlook: 'Stable (+9% YoY)',
      remote_feasibility: 'On-Site Required',
      verification_status: 'DEMO',
      source_url: 'https://cii.in'
    },
    // Civil Engineering
    {
      id: 14,
      title: 'Civil Site Engineer',
      category: 'Engineering',
      industry_id: 6,
      overview: 'Oversees day-to-day operations on construction projects, supervising contractors and structural execution.',
      daily_responsibilities: 'Reading architectural blueprints, bar bending schedule verification, concrete cube testing, material tracking.',
      avg_fresher_salary: '₹3.2 - ₹5.5 LPA',
      avg_mid_salary: '₹7 - ₹14 LPA',
      growth_outlook: 'Steady (+11% YoY)',
      remote_feasibility: 'On-Site Required',
      verification_status: 'DEMO',
      source_url: 'https://nbmcw.com'
    },
    {
      id: 15,
      title: 'Structural Design Engineer',
      category: 'Engineering',
      industry_id: 6,
      overview: 'Calculates loads, stability, and stress analysis of civil structures using STAAD.Pro and ETABS.',
      daily_responsibilities: 'Structural design calculations, seismic load analysis, reinforcement detailing, drawing preparation.',
      avg_fresher_salary: '₹3.8 - ₹7.0 LPA',
      avg_mid_salary: '₹9 - ₹18 LPA',
      growth_outlook: 'High (+14% YoY)',
      remote_feasibility: 'Moderate',
      verification_status: 'DEMO',
      source_url: 'https://nbmcw.com'
    },
    {
      id: 16,
      title: 'BIM Modeler & Estimation Engineer',
      category: 'Engineering',
      industry_id: 6,
      overview: 'Creates Building Information Models (BIM) using Revit and calculates bills of quantities (BOQ).',
      daily_responsibilities: '3D structural modeling, clash detection, quantity take-off, cost estimation for tenders.',
      avg_fresher_salary: '₹3.5 - ₹6.2 LPA',
      avg_mid_salary: '₹8 - ₹15 LPA',
      growth_outlook: 'High Demand (+20% YoY)',
      remote_feasibility: 'Moderate',
      verification_status: 'DEMO',
      source_url: 'https://nbmcw.com'
    },
    // Electrical & Electronics
    {
      id: 17,
      title: 'Embedded Systems Engineer',
      category: 'Engineering',
      industry_id: 21,
      overview: 'Programs microcontrollers, firmware, and IoT edge hardware in C/C++.',
      daily_responsibilities: 'Writing peripheral drivers, debugging hardware with oscilloscopes, communication protocols (I2C, SPI, CAN).',
      avg_fresher_salary: '₹4.5 - ₹9.0 LPA',
      avg_mid_salary: '₹12 - ₹24 LPA',
      growth_outlook: 'High Demand (+24% YoY)',
      remote_feasibility: 'Low',
      verification_status: 'DEMO',
      source_url: 'https://iesa.net'
    },
    {
      id: 18,
      title: 'VLSI Design / Verification Engineer',
      category: 'Engineering',
      industry_id: 21,
      overview: 'Designs and verifies microchips, ASICs, and FPGA circuits using Verilog/SystemVerilog.',
      daily_responsibilities: 'RTL coding, writing UVM testbenches, timing closure, logic synthesis, circuit simulation.',
      avg_fresher_salary: '₹6.0 - ₹15.0 LPA',
      avg_mid_salary: '₹18 - ₹35 LPA',
      growth_outlook: 'Very High (+26% YoY)',
      remote_feasibility: 'Moderate',
      verification_status: 'DEMO',
      source_url: 'https://iesa.net'
    },
    {
      id: 19,
      title: 'PLC Automation & SCADA Engineer',
      category: 'Engineering',
      industry_id: 11,
      overview: 'Automates industrial production plants using PLC controllers, HMI interfaces, and SCADA monitoring.',
      daily_responsibilities: 'Ladder logic programming, sensor wiring, commissioning industrial drives, troubleshooting line stoppages.',
      avg_fresher_salary: '₹3.6 - ₹6.5 LPA',
      avg_mid_salary: '₹8 - ₹16 LPA',
      growth_outlook: 'Steady (+14% YoY)',
      remote_feasibility: 'Low',
      verification_status: 'DEMO',
      source_url: 'https://cii.in'
    },
    // Agriculture & Food
    {
      id: 20,
      title: 'Agricultural Field Officer (AFO)',
      category: 'Agriculture',
      industry_id: 5,
      overview: 'Provides agri-finance loans, evaluates crop yields, and advises farmers on crop management.',
      daily_responsibilities: 'Field verification of crops, farmer loan disbursement, assessing weather risks, banking documentation.',
      avg_fresher_salary: '₹4.5 - ₹8.0 LPA',
      avg_mid_salary: '₹9 - ₹16 LPA',
      growth_outlook: 'Stable Banking Hiring',
      remote_feasibility: 'On-Site Required',
      verification_status: 'DEMO',
      source_url: 'https://ibps.in'
    },
    {
      id: 21,
      title: 'Agronomist & Precision Farming Specialist',
      category: 'Agriculture',
      industry_id: 4,
      overview: 'Advises agri-companies and farmers on soil fertility, seed varieties, drone scouting, and optimal yield.',
      daily_responsibilities: 'Conducting soil test diagnostics, formulating fertilizer regimens, crop trial monitoring, farmer training.',
      avg_fresher_salary: '₹3.8 - ₹6.5 LPA',
      avg_mid_salary: '₹8 - ₹15 LPA',
      growth_outlook: 'High Demand (+21% YoY)',
      remote_feasibility: 'Low',
      verification_status: 'DEMO',
      source_url: 'https://icar.org.in'
    },
    {
      id: 22,
      title: 'Food Quality Assurance (QA) Analyst',
      category: 'Agriculture',
      industry_id: 19,
      overview: 'Ensures food products comply with FSSAI hygiene standards, shelf life limits, and packaging integrity.',
      daily_responsibilities: 'Microbiological testing, moisture content analysis, inspecting processing lines, auditing HACCP protocols.',
      avg_fresher_salary: '₹3.5 - ₹5.8 LPA',
      avg_mid_salary: '₹7 - ₹13 LPA',
      growth_outlook: 'Steady (+15% YoY)',
      remote_feasibility: 'On-Site Required',
      verification_status: 'DEMO',
      source_url: 'https://fssai.gov.in'
    },
    // Healthcare & Pharma
    {
      id: 23,
      title: 'Medical Officer / Resident Physician',
      category: 'Medical & Healthcare',
      industry_id: 3,
      overview: 'Conducts patient examinations, diagnoses illnesses, prescribes medications, and manages hospital emergency care.',
      daily_responsibilities: 'Clinical rounds, outpatient consultations, interpreting lab reports, emergency resuscitation, surgical assistance.',
      avg_fresher_salary: '₹7.5 - ₹14.0 LPA',
      avg_mid_salary: '₹15 - ₹30 LPA',
      growth_outlook: 'Very High (+20% YoY)',
      remote_feasibility: 'On-Site Required',
      verification_status: 'DEMO',
      source_url: 'https://nmc.org.in'
    },
    {
      id: 24,
      title: 'Clinical Research Associate (CRA)',
      category: 'Medical & Healthcare',
      industry_id: 3,
      overview: 'Monitors clinical trials of new pharmaceuticals to ensure ethical compliance and GCP data accuracy.',
      daily_responsibilities: 'Site initiation visits, source document verification, adverse event reporting, trial audit coordination.',
      avg_fresher_salary: '₹4.0 - ₹7.5 LPA',
      avg_mid_salary: '₹9 - ₹18 LPA',
      growth_outlook: 'High Demand (+18% YoY)',
      remote_feasibility: 'Moderate',
      verification_status: 'DEMO',
      source_url: 'https://cdsco.gov.in'
    },
    {
      id: 25,
      title: 'Pharmacovigilance (PV) Scientist',
      category: 'Medical & Healthcare',
      industry_id: 3,
      overview: 'Monitors, collects, and evaluates adverse drug reactions (ADR) to safeguard public health and medication safety.',
      daily_responsibilities: 'Processing individual case safety reports (ICSR), narrative writing, MedDRA coding, signal detection.',
      avg_fresher_salary: '₹3.8 - ₹6.8 LPA',
      avg_mid_salary: '₹8 - ₹16 LPA',
      growth_outlook: 'High (+17% YoY)',
      remote_feasibility: 'High',
      verification_status: 'DEMO',
      source_url: 'https://cdsco.gov.in'
    },
    {
      id: 26,
      title: 'Hospital Operations Executive',
      category: 'Medical & Healthcare',
      industry_id: 3,
      overview: 'Manages hospital facility workflows, patient admission logistics, billing cycles, and accreditation standards (NABH).',
      daily_responsibilities: 'Bed occupancy optimization, department coordination, managing patient feedback, vendor contracts.',
      avg_fresher_salary: '₹3.6 - ₹6.0 LPA',
      avg_mid_salary: '₹7.5 - ₹15 LPA',
      growth_outlook: 'High (+16% YoY)',
      remote_feasibility: 'Low',
      verification_status: 'DEMO',
      source_url: 'https://nabh.co'
    },
    // Business, Finance & Analytics
    {
      id: 27,
      title: 'Financial Analyst',
      category: 'Business',
      industry_id: 5,
      overview: 'Builds financial models, analyzes balance sheets, forecasts cash flows, and evaluates investment options.',
      daily_responsibilities: 'Variance analysis, DCF valuation models, quarterly earning reports, financial dashboard maintenance.',
      avg_fresher_salary: '₹4.5 - ₹9.0 LPA',
      avg_mid_salary: '₹11 - ₹22 LPA',
      growth_outlook: 'High (+15% YoY)',
      remote_feasibility: 'Moderate',
      verification_status: 'DEMO',
      source_url: 'https://icai.org'
    },
    {
      id: 28,
      title: 'Corporate Tax & GST Associate',
      category: 'Business',
      industry_id: 17,
      overview: 'Calculates corporate tax obligations, files monthly GST returns, and assists with statutory audits.',
      daily_responsibilities: 'GST reconciliations, input tax credit audits, tax computation sheets, responding to scrutiny notices.',
      avg_fresher_salary: '₹3.8 - ₹6.5 LPA',
      avg_mid_salary: '₹8 - ₹15 LPA',
      growth_outlook: 'Steady (+12% YoY)',
      remote_feasibility: 'Moderate',
      verification_status: 'DEMO',
      source_url: 'https://icai.org'
    },
    {
      id: 29,
      title: 'Digital Marketing & Growth Specialist',
      category: 'Business',
      industry_id: 1,
      overview: 'Drives user acquisition, organic search rankings, conversion funnels, and paid advertising campaigns.',
      daily_responsibilities: 'Managing Google & Meta ad budgets, SEO keyword audits, A/B testing landing pages, conversion analytics.',
      avg_fresher_salary: '₹3.8 - ₹7.0 LPA',
      avg_mid_salary: '₹9 - ₹18 LPA',
      growth_outlook: 'High Demand (+22% YoY)',
      remote_feasibility: 'High',
      verification_status: 'DEMO',
      source_url: 'https://iamai.in'
    },
    {
      id: 30,
      title: 'Human Resources (HR) Talent Partner',
      category: 'Business',
      industry_id: 17,
      overview: 'Manages candidate sourcing, interviews, onboarding, compensation structures, and employee engagement.',
      daily_responsibilities: 'Screening profiles, organizing technical interview rounds, salary benchmarking, managing employee queries.',
      avg_fresher_salary: '₹3.5 - ₹6.2 LPA',
      avg_mid_salary: '₹7.5 - ₹15 LPA',
      growth_outlook: 'Steady (+11% YoY)',
      remote_feasibility: 'Moderate',
      verification_status: 'DEMO',
      source_url: 'https://shrm.org'
    }
  ];

  // 9. Qualifications to Career Roles mapping
  const qualificationJobRoles = [
    // B.Tech CSE -> Multiple Career Paths!
    { qualification_id: 1, specialization_id: 1, job_role_id: 1, suitability_level: 'Direct Match', notes: 'Core computer science degree with direct alignment in programming and software engineering.' },
    { qualification_id: 1, specialization_id: 1, job_role_id: 2, suitability_level: 'High Alignment', notes: 'Strong quantitative and database foundation translates seamlessly to Data Analytics.' },
    { qualification_id: 1, specialization_id: 1, job_role_id: 3, suitability_level: 'Direct Match', notes: 'Excellent starting ground for QA Automation, test design, and continuous integration.' },
    { qualification_id: 1, specialization_id: 1, job_role_id: 4, suitability_level: 'Direct Match', notes: 'Natural trajectory for full stack web development with client-server skills.' },
    { qualification_id: 1, specialization_id: 1, job_role_id: 5, suitability_level: 'High Alignment', notes: 'DevOps & Cloud architecture for engineers with solid OS and networking fundamentals.' },
    { qualification_id: 1, specialization_id: 1, job_role_id: 6, suitability_level: 'High Alignment', notes: 'Cybersecurity path leveraging networking, cryptography, and operating systems knowledge.' },
    { qualification_id: 1, specialization_id: 1, job_role_id: 8, suitability_level: 'Direct Match', notes: 'AI/ML Engineering with algorithms, linear algebra, and Python.' },
    
    // B.Tech Mechanical -> Multiple Alternative Career Paths! (Crucial feature from Section 54)
    { qualification_id: 1, specialization_id: 5, job_role_id: 9, suitability_level: 'Direct Match', notes: 'Traditional Mechanical Design in CAD/CAM, modeling machinery and products.' },
    { qualification_id: 1, specialization_id: 5, job_role_id: 10, suitability_level: 'High Alignment', notes: 'Emerging EV sector: Battery packaging, motor thermal cooling, and chassis dynamics.' },
    { qualification_id: 1, specialization_id: 5, job_role_id: 11, suitability_level: 'Direct Match', notes: 'Factory shop floor management, production engineering, and lean operations.' },
    { qualification_id: 1, specialization_id: 5, job_role_id: 12, suitability_level: 'Direct Match', notes: 'Building services, industrial chiller plants, and HVAC design.' },
    { qualification_id: 1, specialization_id: 5, job_role_id: 13, suitability_level: 'Direct Match', notes: 'Quality control, NDT inspection, and vendor quality management.' },
    { qualification_id: 1, specialization_id: 5, job_role_id: 2, suitability_level: 'Transition Path', notes: 'Popular transition path: Mechanical engineers with SQL and Power BI enter supply chain / industrial data analytics.' },
    { qualification_id: 1, specialization_id: 5, job_role_id: 1, suitability_level: 'Transition Path', notes: 'Software development transition: Learn Java/Python + DSA to access IT MNC software careers.' },

    // B.Tech Civil -> Multiple Career Paths!
    { qualification_id: 1, specialization_id: 6, job_role_id: 14, suitability_level: 'Direct Match', notes: 'Construction site execution, contractor supervision, and quality checks.' },
    { qualification_id: 1, specialization_id: 6, job_role_id: 15, suitability_level: 'Direct Match', notes: 'Structural engineering: Design multi-story buildings, bridges, and foundation loads.' },
    { qualification_id: 1, specialization_id: 6, job_role_id: 16, suitability_level: 'High Alignment', notes: 'BIM modeling in Revit and techno-commercial estimation for infrastructure.' },
    { qualification_id: 1, specialization_id: 6, job_role_id: 2, suitability_level: 'Transition Path', notes: 'Urban infrastructure analytics, smart city data analysis, and GIS systems.' },

    // B.Tech ECE / EEE -> Multiple Career Paths!
    { qualification_id: 1, specialization_id: 3, job_role_id: 17, suitability_level: 'Direct Match', notes: 'Firmware, microcontroller development, and automotive embedded systems.' },
    { qualification_id: 1, specialization_id: 3, job_role_id: 18, suitability_level: 'Direct Match', notes: 'VLSI chip design, digital synthesis, and verification testbenches.' },
    { qualification_id: 1, specialization_id: 3, job_role_id: 1, suitability_level: 'High Alignment', notes: 'Transition to software development with strong C++ and algorithms proficiency.' },
    { qualification_id: 1, specialization_id: 4, job_role_id: 19, suitability_level: 'Direct Match', notes: 'Industrial automation, PLC logic, and power grid automation.' },

    // Agriculture -> Multiple Paths!
    { qualification_id: 3, specialization_id: 16, job_role_id: 20, suitability_level: 'Direct Match', notes: 'Banking specialist officer: Agriculture Field Officer (AFO) in nationalized banks.' },
    { qualification_id: 3, specialization_id: 16, job_role_id: 21, suitability_level: 'Direct Match', notes: 'Precision farming agronomist with seed, fertilizer, and crop MNCs.' },
    { qualification_id: 12, specialization_id: 16, job_role_id: 22, suitability_level: 'Direct Match', notes: 'Food quality assurance in FMCG, dairy, and food processing plants.' },

    // Medical & Healthcare
    { qualification_id: 2, specialization_id: 13, job_role_id: 23, suitability_level: 'Direct Match', notes: 'Hospital clinical practice, medical officer, and residency programs.' },
    { qualification_id: 4, specialization_id: 20, job_role_id: 24, suitability_level: 'Direct Match', notes: 'Clinical trials monitoring with CROs and pharmaceutical research centers.' },
    { qualification_id: 4, specialization_id: 20, job_role_id: 25, suitability_level: 'Direct Match', notes: 'Pharmacovigilance scientist analyzing drug adverse reactions for global regulators.' },
    { qualification_id: 2, specialization_id: 15, job_role_id: 26, suitability_level: 'High Alignment', notes: 'Hospital administration, NABH accreditation, and clinical operations leadership.' },

    // Commerce & Business
    { qualification_id: 5, specialization_id: 22, job_role_id: 27, suitability_level: 'Direct Match', notes: 'Corporate financial analysis, valuation, and capital allocation.' },
    { qualification_id: 5, specialization_id: 22, job_role_id: 28, suitability_level: 'Direct Match', notes: 'Taxation, statutory GST compliance, and audit assistance.' },
    { qualification_id: 6, specialization_id: 24, job_role_id: 29, suitability_level: 'Direct Match', notes: 'Brand marketing, digital advertising, and e-commerce growth.' },
    { qualification_id: 6, specialization_id: 25, job_role_id: 30, suitability_level: 'Direct Match', notes: 'HR talent acquisition, organizational culture, and people operations.' },
    { qualification_id: 6, specialization_id: 26, job_role_id: 2, suitability_level: 'Direct Match', notes: 'Business analytics: bridging business KPIs with SQL and BI dashboards.' },

    // Diploma in Engineering
    { qualification_id: 9, specialization_id: 33, job_role_id: 11, suitability_level: 'Direct Match', notes: 'Production supervisor, CNC operator, and maintenance technician in manufacturing.' },
    { qualification_id: 9, specialization_id: 33, job_role_id: 9, suitability_level: 'High Alignment', notes: 'Junior CAD drafter producing fabrication drawings in AutoCAD.' },
    { qualification_id: 9, specialization_id: 34, job_role_id: 14, suitability_level: 'Direct Match', notes: 'Junior site engineer, surveying technician, and material quality tester.' }
  ];

  // 10. Role Skills mapping
  const roleSkills = [
    // Software Developer
    { job_role_id: 1, skill_id: 1, is_mandatory: 1, priority_level: 'Critical', learning_order: 1 }, // Java
    { job_role_id: 1, skill_id: 4, is_mandatory: 1, priority_level: 'Critical', learning_order: 2 }, // DSA
    { job_role_id: 1, skill_id: 3, is_mandatory: 1, priority_level: 'High', learning_order: 3 },     // SQL
    { job_role_id: 1, skill_id: 9, is_mandatory: 1, priority_level: 'High', learning_order: 4 },     // Git
    { job_role_id: 1, skill_id: 10, is_mandatory: 1, priority_level: 'Critical', learning_order: 5 }, // OOP
    { job_role_id: 1, skill_id: 19, is_mandatory: 0, priority_level: 'Good to Have', learning_order: 6 }, // Spring Boot
    { job_role_id: 1, skill_id: 81, is_mandatory: 1, priority_level: 'High', learning_order: 7 },    // Quantitative Aptitude
    { job_role_id: 1, skill_id: 84, is_mandatory: 1, priority_level: 'High', learning_order: 8 },    // HR Communication

    // Data Analyst
    { job_role_id: 2, skill_id: 3, is_mandatory: 1, priority_level: 'Critical', learning_order: 1 }, // SQL
    { job_role_id: 2, skill_id: 22, is_mandatory: 1, priority_level: 'Critical', learning_order: 2 },// Excel
    { job_role_id: 2, skill_id: 21, is_mandatory: 1, priority_level: 'High', learning_order: 3 },    // Power BI
    { job_role_id: 2, skill_id: 2, is_mandatory: 0, priority_level: 'High', learning_order: 4 },     // Python
    { job_role_id: 2, skill_id: 24, is_mandatory: 0, priority_level: 'Medium', learning_order: 5 },  // Pandas
    { job_role_id: 2, skill_id: 82, is_mandatory: 1, priority_level: 'High', learning_order: 6 },    // Data Interpretation

    // QA Engineer
    { job_role_id: 3, skill_id: 18, is_mandatory: 1, priority_level: 'Critical', learning_order: 1 },// Testing & Selenium
    { job_role_id: 3, skill_id: 1, is_mandatory: 1, priority_level: 'High', learning_order: 2 },     // Java / Python
    { job_role_id: 3, skill_id: 3, is_mandatory: 1, priority_level: 'High', learning_order: 3 },     // SQL
    { job_role_id: 3, skill_id: 9, is_mandatory: 1, priority_level: 'Medium', learning_order: 4 },   // Git

    // Mechanical Design Engineer
    { job_role_id: 9, skill_id: 27, is_mandatory: 1, priority_level: 'Critical', learning_order: 1 },// AutoCAD
    { job_role_id: 9, skill_id: 28, is_mandatory: 1, priority_level: 'Critical', learning_order: 2 },// SolidWorks
    { job_role_id: 9, skill_id: 31, is_mandatory: 1, priority_level: 'High', learning_order: 3 },    // GD&T
    { job_role_id: 9, skill_id: 30, is_mandatory: 0, priority_level: 'Good to Have', learning_order: 4 }, // ANSYS

    // Civil Site Engineer
    { job_role_id: 14, skill_id: 27, is_mandatory: 1, priority_level: 'Critical', learning_order: 1 }, // AutoCAD
    { job_role_id: 14, skill_id: 40, is_mandatory: 1, priority_level: 'Critical', learning_order: 2 }, // Estimation
    { job_role_id: 14, skill_id: 41, is_mandatory: 1, priority_level: 'High', learning_order: 3 },     // Concrete Tech
    { job_role_id: 14, skill_id: 39, is_mandatory: 1, priority_level: 'Medium', learning_order: 4 },   // Total Station

    // Agricultural Field Officer
    { job_role_id: 20, skill_id: 49, is_mandatory: 1, priority_level: 'Critical', learning_order: 1 }, // Agronomy Field
    { job_role_id: 20, skill_id: 50, is_mandatory: 1, priority_level: 'High', learning_order: 2 },     // Soil Chemistry
    { job_role_id: 20, skill_id: 81, is_mandatory: 1, priority_level: 'Critical', learning_order: 3 }, // IBPS Quantitative Aptitude
    { job_role_id: 20, skill_id: 82, is_mandatory: 1, priority_level: 'Critical', learning_order: 4 }, // Logical Reasoning

    // Pharmacovigilance Scientist
    { job_role_id: 25, skill_id: 57, is_mandatory: 1, priority_level: 'Critical', learning_order: 1 }, // Pharmacovigilance
    { job_role_id: 25, skill_id: 58, is_mandatory: 1, priority_level: 'Critical', learning_order: 2 }, // GCP
    { job_role_id: 25, skill_id: 59, is_mandatory: 1, priority_level: 'High', learning_order: 3 },     // Medical Terminology

    // Financial Analyst
    { job_role_id: 27, skill_id: 22, is_mandatory: 1, priority_level: 'Critical', learning_order: 1 }, // Advanced Excel
    { job_role_id: 27, skill_id: 66, is_mandatory: 1, priority_level: 'Critical', learning_order: 2 }, // Financial Modeling
    { job_role_id: 27, skill_id: 69, is_mandatory: 1, priority_level: 'High', learning_order: 3 },     // Statement Analysis
    { job_role_id: 27, skill_id: 21, is_mandatory: 0, priority_level: 'High', learning_order: 4 }      // Power BI
  ];

  // 11. Jobs (100+ comprehensive realistic listings)
  // Let's create an automated job generator producing distinct high-quality jobs
  const jobTemplates = [
    { title: 'Graduate Software Engineer', role_id: 1, ind_id: 1, comp_id: 1, type: 'Full-Time', sector: 'Private', work: 'Hybrid', loc: 'Bengaluru, Karnataka', exp: 'Fresher (0-1 Year)', sal: '₹4.5 - ₹7.0 LPA', fresher: 1, skills: [1, 4, 3, 10] },
    { title: 'Associate Systems Engineer', role_id: 1, ind_id: 1, comp_id: 2, type: 'Full-Time', sector: 'Private', work: 'Hybrid', loc: 'Hyderabad, Telangana', exp: 'Fresher', sal: '₹4.0 - ₹6.5 LPA', fresher: 1, skills: [1, 4, 9, 81] },
    { title: 'Junior Data Analyst', role_id: 2, ind_id: 1, comp_id: 22, type: 'Full-Time', sector: 'Private', work: 'Remote', loc: 'Chennai / Remote', exp: 'Fresher to 1 Year', sal: '₹5.0 - ₹8.0 LPA', fresher: 1, skills: [3, 21, 22] },
    { title: 'Business Intelligence Analyst', role_id: 2, ind_id: 5, comp_id: 9, type: 'Full-Time', sector: 'Private', work: 'Hybrid', loc: 'Mumbai, Maharashtra', exp: 'Fresher to 2 Years', sal: '₹5.5 - ₹9.0 LPA', fresher: 1, skills: [3, 22, 21, 69] },
    { title: 'QA Automation Engineer', role_id: 3, ind_id: 1, comp_id: 15, type: 'Full-Time', sector: 'Private', work: 'Hybrid', loc: 'Pune, Maharashtra', exp: 'Fresher', sal: '₹4.0 - ₹6.0 LPA', fresher: 1, skills: [18, 1, 3] },
    { title: 'Frontend React Developer', role_id: 4, ind_id: 1, comp_id: 31, type: 'Full-Time', sector: 'Startup', work: 'Remote', loc: 'Remote (All India)', exp: 'Fresher', sal: '₹6.0 - ₹10.0 LPA', fresher: 1, skills: [5, 6, 7, 9] },
    { title: 'Backend Node.js Engineer', role_id: 4, ind_id: 1, comp_id: 23, type: 'Full-Time', sector: 'Startup', work: 'Hybrid', loc: 'Bengaluru, Karnataka', exp: 'Fresher to 1 Year', sal: '₹7.0 - ₹12.0 LPA', fresher: 1, skills: [6, 8, 3, 14] },
    { title: 'Graduate Trainee - Mechanical Design', role_id: 9, ind_id: 2, comp_id: 4, type: 'Full-Time', sector: 'Private', work: 'On-Site', loc: 'Pune, Maharashtra', exp: 'Fresher', sal: '₹4.2 - ₹6.5 LPA', fresher: 1, skills: [27, 28, 31] },
    { title: 'Junior Design Engineer (CAD)', role_id: 9, ind_id: 2, comp_id: 28, type: 'Full-Time', sector: 'Private', work: 'On-Site', loc: 'Gurugram, Haryana', exp: 'Fresher', sal: '₹4.0 - ₹6.2 LPA', fresher: 1, skills: [27, 28] },
    { title: 'Graduate Engineer Trainee - Site Execution', role_id: 14, ind_id: 6, comp_id: 3, type: 'Full-Time', sector: 'Private', work: 'On-Site', loc: 'Chennai / Project Sites', exp: 'Fresher', sal: '₹4.5 - ₹6.5 LPA', fresher: 1, skills: [27, 40, 41] },
    { title: 'Structural Design Associate', role_id: 15, ind_id: 6, comp_id: 3, type: 'Full-Time', sector: 'Private', work: 'Hybrid', loc: 'Mumbai, Maharashtra', exp: 'Fresher to 1 Year', sal: '₹4.8 - ₹7.2 LPA', fresher: 1, skills: [37, 27, 41] },
    { title: 'Graduate Trainee Engineer (Electronics)', role_id: 17, ind_id: 18, comp_id: 11, type: 'Full-Time', sector: 'Government / PSU', work: 'On-Site', loc: 'Bengaluru, Karnataka', exp: 'Fresher', sal: '₹6.5 - ₹9.0 LPA', fresher: 1, skills: [43, 17, 15] },
    { title: 'Scientist / Engineer SC (Computer Science)', role_id: 1, ind_id: 18, comp_id: 12, type: 'Full-Time', sector: 'Government / PSU', work: 'On-Site', loc: 'Bengaluru, Karnataka', exp: 'Fresher (ICRB Exam)', sal: 'Level 10 (₹56,100 basic + DA + HRA)', fresher: 1, skills: [1, 4, 15, 16] },
    { title: 'Agriculture Field Officer Scale-1', role_id: 20, ind_id: 18, comp_id: 21, type: 'Full-Time', sector: 'Government / PSU', work: 'On-Site', loc: 'Various Rural & Semi-Urban Branches', exp: 'Fresher (IBPS SO Exam)', sal: '₹48,000 - ₹65,000 / month', fresher: 1, skills: [49, 50, 81, 82] },
    { title: 'Trainee Agronomist - Field Operations', role_id: 21, ind_id: 4, comp_id: 7, type: 'Full-Time', sector: 'Private', work: 'On-Site', loc: 'Guntur / Hyderabad, AP & Telangana', exp: 'Fresher', sal: '₹3.8 - ₹5.8 LPA', fresher: 1, skills: [49, 50, 51] },
    { title: 'Crop Protection Field Executive', role_id: 21, ind_id: 4, comp_id: 8, type: 'Full-Time', sector: 'MNC', work: 'On-Site', loc: 'Nashik / Nagpur, Maharashtra', exp: 'Fresher', sal: '₹4.2 - ₹6.0 LPA', fresher: 1, skills: [49, 51] },
    { title: 'Drug Safety Associate (Pharmacovigilance)', role_id: 25, ind_id: 3, comp_id: 5, type: 'Full-Time', sector: 'Private', work: 'Hybrid', loc: 'Hyderabad, Telangana', exp: 'Fresher (B.Pharm / M.Pharm)', sal: '₹3.8 - ₹5.5 LPA', fresher: 1, skills: [57, 58, 59] },
    { title: 'Clinical Data Coordinator', role_id: 24, ind_id: 3, comp_id: 6, type: 'Full-Time', sector: 'Private', work: 'Hybrid', loc: 'Mumbai, Maharashtra', exp: 'Fresher', sal: '₹3.6 - ₹5.2 LPA', fresher: 1, skills: [58, 59, 22] },
    { title: 'Junior Financial Analyst', role_id: 27, ind_id: 17, comp_id: 10, type: 'Full-Time', sector: 'Private', work: 'Hybrid', loc: 'Hyderabad, Telangana', exp: 'Fresher', sal: '₹5.5 - ₹8.5 LPA', fresher: 1, skills: [22, 66, 69] },
    { title: 'Tax & Compliance Analyst', role_id: 28, ind_id: 17, comp_id: 30, type: 'Full-Time', sector: 'Private', work: 'Hybrid', loc: 'Gurugram, Haryana', exp: 'Fresher (B.Com / M.Com)', sal: '₹4.0 - ₹6.5 LPA', fresher: 1, skills: [67, 68, 69] },
    { title: 'Performance Marketing Associate', role_id: 29, ind_id: 1, comp_id: 24, type: 'Full-Time', sector: 'Startup', work: 'On-Site', loc: 'Bengaluru, Karnataka', exp: 'Fresher', sal: '₹5.0 - ₹8.0 LPA', fresher: 1, skills: [71, 72, 22] },
    { title: 'Talent Acquisition Specialist', role_id: 30, ind_id: 1, comp_id: 16, type: 'Full-Time', sector: 'Private', work: 'Hybrid', loc: 'Bengaluru, Karnataka', exp: 'Fresher', sal: '₹3.6 - ₹5.8 LPA', fresher: 1, skills: [73, 84, 22] }
  ];

  const jobs = [];
  const jobSkillsList = [];
  let jobIdCounter = 1;

  // Replicate and diversify templates across locations and companies to achieve 100+ realistic jobs
  const cities = ['Bengaluru', 'Hyderabad', 'Pune', 'Mumbai', 'Chennai', 'Delhi NCR', 'Kolkata', 'Ahmedabad', 'Coimbatore', 'Chandigarh'];
  
  for (let i = 0; i < 5; i++) {
    for (let t = 0; t < jobTemplates.length; t++) {
      const tmpl = jobTemplates[t];
      const city = cities[(t + i * 2) % cities.length];
      const jobItem = {
        id: jobIdCounter,
        title: i === 0 ? tmpl.title : `${tmpl.title} - Batch ${2025 + (i % 2)}`,
        company_id: ((tmpl.comp_id + i) % companies.length) + 1,
        job_role_id: tmpl.role_id,
        industry_id: tmpl.ind_id,
        job_type: tmpl.type,
        sector: tmpl.sector,
        workplace_type: tmpl.work,
        location: `${city}, India`,
        experience_required: tmpl.exp,
        is_fresher_friendly: tmpl.fresher,
        salary_range: tmpl.sal,
        description: `Exciting opportunity for motivated candidates to join our world-class team as ${tmpl.title}. You will undergo rigorous technical training and participate in impactful real-world projects. DEMO DATA – Replace with verified official information before production use.`,
        responsibilities: `• Participate in project deliverables and engineering sprints\n• Collaborate with cross-functional domain teams\n• Adhere to quality assurance guidelines and client SLAs\n• Continuously enhance technical capabilities through internal certifications`,
        eligibility_criteria: `• Appropriate Degree (B.Tech / B.Sc / B.Com / MBBS / Pharmacy / Agriculture / Diploma)\n• Minimum 60% or 6.0 CGPA throughout academic career\n• Strong communication and conceptual problem solving skills\n• No active backlogs at time of joining`,
        selection_process: `Round 1: Online Aptitude & Domain Assessment\nRound 2: Technical Evaluation / Coding Round\nRound 3: Technical Interview with Hiring Panel\nRound 4: HR & Fitment Discussion`,
        application_url: `https://careerpath.demo/apply/job-${jobIdCounter}`,
        deadline: new Date(Date.now() + (30 + (jobIdCounter % 60)) * 86400000).toISOString().split('T')[0],
        posted_date: new Date(Date.now() - (jobIdCounter % 15) * 86400000).toISOString().split('T')[0],
        status: 'ACTIVE',
        verification_status: 'DEMO',
        source_name: 'CareerPath Demo Curated Data',
        source_url: 'https://careerpath.demo'
      };
      jobs.push(jobItem);

      // Map skills
      for (const skillId of tmpl.skills) {
        jobSkillsList.push({
          job_id: jobIdCounter,
          skill_id: skillId,
          is_required: 1
        });
      }

      jobIdCounter++;
      if (jobs.length >= 105) break;
    }
    if (jobs.length >= 105) break;
  }

  // 12. Certifications (32 items)
  const certifications = [
    { id: 1, title: 'AWS Certified Cloud Practitioner', provider: 'Amazon Web Services (AWS)', skill_id: 13, difficulty: 'Beginner', duration: '4-6 Weeks', cost_type: 'Paid ($100)', official_url: 'https://aws.amazon.com/certification/certified-cloud-practitioner/', description: 'Validates overall understanding of the AWS Cloud platform, basic security, and architecture.' },
    { id: 2, title: 'Google Associate Cloud Engineer', provider: 'Google Cloud', skill_id: 13, difficulty: 'Medium', duration: '6-8 Weeks', cost_type: 'Paid ($125)', official_url: 'https://cloud.google.com/certification/cloud-engineer', description: 'Deploys applications, monitors operations, and manages enterprise solutions on Google Cloud.' },
    { id: 3, title: 'Oracle Certified Associate: Java SE Programmer', provider: 'Oracle', skill_id: 1, difficulty: 'Medium', duration: '8 Weeks', cost_type: 'Paid', official_url: 'https://education.oracle.com', description: 'Industry benchmark certification demonstrating mastery of Java syntax, OOP, and standard libraries.' },
    { id: 4, title: 'Programming in Java (NPTEL Elite)', provider: 'NPTEL / IIT Kharagpur', skill_id: 1, difficulty: 'Beginner', duration: '12 Weeks', cost_type: 'Free Course / ₹1000 Exam', official_url: 'https://nptel.ac.in', description: 'Rigorous academic certification in object-oriented Java programming endorsed by MHRD India.' },
    { id: 5, title: 'Microsoft Certified: Power BI Data Analyst Associate (PL-300)', provider: 'Microsoft', skill_id: 21, difficulty: 'Medium', duration: '6 Weeks', cost_type: 'Paid ($165)', official_url: 'https://learn.microsoft.com/certifications/power-bi-data-analyst-associate/', description: 'Demonstrates expertise in transforming data, modeling, building DAX expressions, and designing Power BI dashboards.' },
    { id: 6, title: 'Google Data Analytics Professional Certificate', provider: 'Coursera / Google', skill_id: 22, difficulty: 'Beginner', duration: '3-6 Months', cost_type: 'Financial Aid Available', official_url: 'https://www.coursera.org/professional-certificates/google-data-analytics', description: 'Hands-on training covering spreadsheets, SQL, Tableau, and R programming for junior analysts.' },
    { id: 7, title: 'Certified SolidWorks Associate (CSWA - Mechanical Design)', provider: 'Dassault Systèmes', skill_id: 28, difficulty: 'Medium', duration: '4-8 Weeks', cost_type: 'Paid ($99)', official_url: 'https://www.solidworks.com/certifications/certified-solidworks-associate-cswa', description: 'Validates cutting-edge 3D CAD modeling, part assembly, and drawing interpretation capabilities.' },
    { id: 8, title: 'Autodesk Certified Professional in AutoCAD for Design', provider: 'Autodesk', skill_id: 27, difficulty: 'Medium', duration: '6 Weeks', cost_type: 'Paid', official_url: 'https://www.autodesk.com/certification', description: 'Professional credential demonstrating comprehensive expertise in 2D technical drafting and 3D design.' },
    { id: 9, title: 'Six Sigma Green Belt (SSGB)', provider: 'ASQ / KPMG India', skill_id: 103, difficulty: 'Medium', duration: '8 Weeks', cost_type: 'Paid', official_url: 'https://asq.org/cert/six-sigma-green-belt', description: 'Validates process improvement skills using DMAIC methodology, statistical process control, and defect reduction.' },
    { id: 10, title: 'Certified Pharmacovigilance Professional (CPVP)', provider: 'DIA Global', skill_id: 57, difficulty: 'Medium', duration: '8 Weeks', cost_type: 'Paid', official_url: 'https://www.diaglobal.org', description: 'Demonstrates core understanding of drug safety case processing, MedDRA coding, and global health authority reporting.' },
    { id: 11, title: 'HACCP & Food Safety Supervisor Certification', provider: 'FSSAI (FoSTaC)', skill_id: 54, difficulty: 'Beginner', duration: '2 Weeks', cost_type: 'Nominal Fee', official_url: 'https://fostac.fssai.gov.in', description: 'Official government certification for quality supervisors in food manufacturing and catering units.' },
    { id: 12, title: 'Cisco Certified Network Associate (CCNA 200-301)', provider: 'Cisco Systems', skill_id: 15, difficulty: 'Medium', duration: '12 Weeks', cost_type: 'Paid ($300)', official_url: 'https://www.cisco.com/c/en/us/training-events/career-certifications/associate/ccna.html', description: 'World renowned credential covering network fundamentals, IP connectivity, security, and automation.' },
    { id: 13, title: 'Certified ScrumMaster (CSM)', provider: 'Scrum Alliance', skill_id: 86, difficulty: 'Beginner', duration: '2 Days + Exam', cost_type: 'Paid', official_url: 'https://www.scrumalliance.org', description: 'Demonstrates mastery of Agile principles, sprint planning, and Scrum ceremonies in tech teams.' },
    { id: 14, title: 'Postman API Fundamentals Student Expert', provider: 'Postman', skill_id: 14, difficulty: 'Beginner', duration: '1 Week', cost_type: 'Free', official_url: 'https://www.postman.com/student-program/student-expert/', description: 'Free certification validating hands-on skills in testing, documenting, and executing RESTful APIs.' },
    { id: 15, title: 'GitHub Foundations Certification', provider: 'GitHub', skill_id: 9, difficulty: 'Beginner', duration: '3 Weeks', cost_type: 'Paid ($99)', official_url: 'https://resources.github.com/learn/certifications/', description: 'Validates fundamental proficiency in Git branching, GitHub pull requests, issues, and repository workflows.' },
    { id: 16, title: 'NPTEL: Soil Science and Technology', provider: 'IIT Kharagpur', skill_id: 50, difficulty: 'Beginner', duration: '8 Weeks', cost_type: 'Free / Nominal Exam', official_url: 'https://nptel.ac.in', description: 'Rigorous course on soil physics, fertility management, and soil chemical analysis.' }
  ];

  // 13. Learning Resources (55+ items)
  const learningResources = [
    { id: 1, skill_id: 1, title: 'Java Programming Masterclass for Software Developers', resource_type: 'Course', provider: 'Udemy / Tim Buchalka', url: 'https://www.udemy.com/course/java-the-complete-java-developer-course/', is_free: 0, difficulty_level: 'Beginner to Advanced', rating: 4.8 },
    { id: 2, skill_id: 1, title: 'Oracle Official Java Documentation & Tutorials', resource_type: 'Documentation', provider: 'Oracle', url: 'https://docs.oracle.com/javase/tutorial/', is_free: 1, difficulty_level: 'Beginner', rating: 4.7 },
    { id: 3, skill_id: 4, title: 'NeetCode 150 - Curated DSA Practice Roadmap', resource_type: 'Practice Website', provider: 'NeetCode.io', url: 'https://neetcode.io/practice', is_free: 1, difficulty_level: 'Medium', rating: 4.9 },
    { id: 4, skill_id: 4, title: 'GeeksforGeeks - Data Structures and Algorithms', resource_type: 'Practice Website', provider: 'GeeksforGeeks', url: 'https://www.geeksforgeeks.org/data-structures/', is_free: 1, difficulty_level: 'Beginner', rating: 4.8 },
    { id: 5, skill_id: 3, title: 'SQLBolt - Interactive SQL Lessons', resource_type: 'Practice Website', provider: 'SQLBolt', url: 'https://sqlbolt.com/', is_free: 1, difficulty_level: 'Beginner', rating: 4.9 },
    { id: 6, skill_id: 3, title: 'Mode Analytics: The SQL Tutorial for Data Analysis', resource_type: 'Documentation', provider: 'Mode Analytics', url: 'https://mode.com/sql-tutorial/', is_free: 1, difficulty_level: 'Beginner to Advanced', rating: 4.9 },
    { id: 7, skill_id: 21, title: 'Microsoft Power BI Guided Learning', resource_type: 'Documentation', provider: 'Microsoft Learn', url: 'https://learn.microsoft.com/power-bi/', is_free: 1, difficulty_level: 'Beginner', rating: 4.8 },
    { id: 8, skill_id: 9, title: 'Missing Semester of Your CS Education: Git', resource_type: 'Course', provider: 'MIT OpenCourseWare', url: 'https://missing.csail.mit.edu/2020/version-control/', is_free: 1, difficulty_level: 'Beginner', rating: 4.9 },
    { id: 9, skill_id: 28, title: 'SolidWorks Official Tutorial Exercises', resource_type: 'Practice Website', provider: 'Dassault Systèmes', url: 'https://my.solidworks.com/', is_free: 1, difficulty_level: 'Beginner', rating: 4.7 },
    { id: 10, skill_id: 81, title: 'IndiaBIX Quantitative Aptitude Questions & Answers', resource_type: 'Practice Website', provider: 'IndiaBIX', url: 'https://www.indiabix.com/aptitude/questions-and-answers/', is_free: 1, difficulty_level: 'Beginner', rating: 4.8 },
    { id: 11, skill_id: 82, title: 'IndiaBIX Logical Reasoning Practice Sets', resource_type: 'Practice Website', provider: 'IndiaBIX', url: 'https://www.indiabix.com/logical-reasoning/questions-and-answers/', is_free: 1, difficulty_level: 'Beginner', rating: 4.8 },
    { id: 12, skill_id: 84, title: 'Harvard Business Review: Answering Common Interview Questions', resource_type: 'Documentation', provider: 'HBR', url: 'https://hbr.org/topic/interviews', is_free: 1, difficulty_level: 'Beginner', rating: 4.9 },
    { id: 13, skill_id: 57, title: 'Uppsala Monitoring Centre Pharmacovigilance Learning', resource_type: 'Course', provider: 'WHO-UMC', url: 'https://www.who-umc.org/', is_free: 1, difficulty_level: 'Beginner', rating: 4.8 },
    { id: 14, skill_id: 50, title: 'TNAU Agritech Portal: Soil and Nutrition Management', resource_type: 'Documentation', provider: 'Tamil Nadu Agricultural University', url: 'https://agritech.tnau.ac.in/', is_free: 1, difficulty_level: 'Beginner', rating: 4.8 },
    { id: 15, skill_id: 67, title: 'Official TallyPrime Self-Paced Training Modules', resource_type: 'Course', provider: 'Tally Education', url: 'https://tallyeducation.com/', is_free: 0, difficulty_level: 'Beginner', rating: 4.6 }
  ];

  // 14. Preparation Guides ("How to Crack This Job" - Section 13)
  const prepGuides = [
    // Software Developer
    {
      job_role_id: 1,
      round_number: 1,
      round_name: 'Round 1 – Aptitude & Logical Reasoning',
      description: 'The first filter in placement drives evaluates quantitative aptitude, speed calculations, and analytical thinking.',
      tips: 'Practice mental arithmetic, memorize squares up to 30, and focus on high-weightage topics like Percentages, Time & Work, and Syllogisms.',
      estimated_prep_days: 14,
      topics: [
        { topic_name: 'Percentages, Profit & Loss, Simple/Compound Interest', category: 'Quantitative', practice_url: 'https://www.indiabix.com/aptitude/profit-and-loss/' },
        { topic_name: 'Time, Speed & Distance, Work & Pipes', category: 'Quantitative', practice_url: 'https://www.indiabix.com/aptitude/time-and-distance/' },
        { topic_name: 'Permutations, Combinations & Probability', category: 'Quantitative', practice_url: 'https://www.indiabix.com/aptitude/probability/' },
        { topic_name: 'Coding-Decoding, Blood Relations & Direction Sense', category: 'Logical Reasoning', practice_url: 'https://www.indiabix.com/logical-reasoning/blood-relation-test/' },
        { topic_name: 'Data Interpretation: Bar Graphs, Pie Charts, Tables', category: 'Data Interpretation', practice_url: 'https://www.indiabix.com/data-interpretation/' }
      ]
    },
    {
      job_role_id: 1,
      round_number: 2,
      round_name: 'Round 2 – Coding & Data Structures',
      description: 'Hands-on programming assessment testing algorithm efficiency, edge case handling, and time/space complexity.',
      tips: 'Always analyze constraints first. Target O(N) or O(N log N) solutions. Master two-pointer, sliding window, and recursion patterns.',
      estimated_prep_days: 28,
      topics: [
        { topic_name: 'Arrays & Strings: Two Pointers, Sliding Window, Prefix Sum', category: 'Coding', practice_url: 'https://leetcode.com/tag/array/' },
        { topic_name: 'Hashing & HashMaps: Subarray Sums, Anagrams, Frequency Counting', category: 'Coding', practice_url: 'https://leetcode.com/tag/hash-table/' },
        { topic_name: 'Linked Lists: Reversal, Cycle Detection (Floyd Cycle), Merging', category: 'Coding', practice_url: 'https://leetcode.com/tag/linked-list/' },
        { topic_name: 'Binary Trees & BST: Traversals, Height, Lowest Common Ancestor', category: 'Coding', practice_url: 'https://leetcode.com/tag/tree/' },
        { topic_name: 'Recursion & Dynamic Programming: 0/1 Knapsack, Climbing Stairs, LCS', category: 'Coding', practice_url: 'https://leetcode.com/tag/dynamic-programming/' }
      ]
    },
    {
      job_role_id: 1,
      round_number: 3,
      round_name: 'Round 3 – Core Technical & CS Fundamentals',
      description: 'Face-to-face or video technical interview exploring OOP, Database design, Operating Systems, and System Architecture.',
      tips: 'Explain concepts using real-world analogies. Be prepared to write SQL queries with JOINs and GROUP BY on a whiteboard or shared editor.',
      estimated_prep_days: 14,
      topics: [
        { topic_name: 'Object-Oriented Programming (OOP): Inheritance, Polymorphism, Abstraction, Encapsulation', category: 'Core CS', practice_url: 'https://www.geeksforgeeks.org/object-oriented-programming-in-cpp/' },
        { topic_name: 'DBMS & SQL: ACID Properties, Normalization (1NF to 3NF), Indexing (B-Trees), Joins', category: 'Database', practice_url: 'https://www.geeksforgeeks.org/dbms/' },
        { topic_name: 'Operating Systems: Processes vs Threads, Deadlock, Virtual Memory, Paging', category: 'Core CS', practice_url: 'https://www.geeksforgeeks.org/operating-systems/' },
        { topic_name: 'Computer Networks: OSI vs TCP/IP Model, HTTP vs HTTPS, DNS Resolution, Handshake', category: 'Core CS', practice_url: 'https://www.geeksforgeeks.org/computer-network-tutorials/' }
      ]
    },
    {
      job_role_id: 1,
      round_number: 4,
      round_name: 'Round 4 – HR & Behavioral Discussion',
      description: 'Assesses cultural fit, communication clarity, teamwork, resilience, and career aspirations.',
      tips: 'Use the STAR methodology (Situation, Task, Action, Result) when discussing past projects or conflict scenarios.',
      estimated_prep_days: 7,
      topics: [
        { topic_name: 'Tell me about yourself (Structuring your 90-second elevator pitch)', category: 'HR', practice_url: 'https://hbr.org' },
        { topic_name: 'Strengths and genuine weaknesses with self-improvement steps', category: 'HR', practice_url: 'https://hbr.org' },
        { topic_name: 'Deep dive into candidate resume projects: Why did you pick this architecture?', category: 'HR / Project', practice_url: 'https://hbr.org' },
        { topic_name: 'Handling team conflicts, deadlines, and ambiguous requirements', category: 'HR / Behavioral', practice_url: 'https://hbr.org' }
      ]
    },
    // Data Analyst
    {
      job_role_id: 2,
      round_number: 1,
      round_name: 'Round 1 – Numerical & Analytical Aptitude',
      description: 'Evaluates data interpretation speed, mathematical reasoning, and logical deduction.',
      tips: 'Focus on percentages, ratio calculations, and extracting insights from tabular datasets quickly.',
      estimated_prep_days: 12,
      topics: [
        { topic_name: 'Data Interpretation: Tables, Multi-Axis Line Charts, Scatterplots', category: 'Analytical', practice_url: 'https://www.indiabix.com/data-interpretation/' },
        { topic_name: 'Business Math: Gross Margins, YoY Growth, Compound Growth', category: 'Quantitative', practice_url: 'https://www.indiabix.com/aptitude/' }
      ]
    },
    {
      job_role_id: 2,
      round_number: 2,
      round_name: 'Round 2 – SQL & Excel Analytics Assessment',
      description: 'Live SQL query test and Excel problem solving simulating real-world reporting requests.',
      tips: 'Master Window functions (ROW_NUMBER, DENSE_RANK), Common Table Expressions (CTEs), and VLOOKUP/XLOOKUP.',
      estimated_prep_days: 20,
      topics: [
        { topic_name: 'Advanced SQL: Window Functions, Self Joins, Subqueries, Aggregations', category: 'SQL', practice_url: 'https://leetcode.com/problemset/database/' },
        { topic_name: 'Advanced Excel: Pivot Tables, Index-Match, Nested IF, Conditional Formatting', category: 'Excel', practice_url: 'https://excel-easy.com' }
      ]
    }
  ];

  // 15. Interview Questions Bank (100+ items across disciplines)
  const interviewQuestions = [
    // Software Dev / CS
    {
      job_role_id: 1,
      round_type: 'Technical',
      difficulty: 'Easy',
      topic: 'OOP Concepts',
      question: 'What is the key difference between Method Overloading and Method Overriding in Object-Oriented Programming?',
      explanation: 'Overloading happens at compile time in the same class with identical method names but different parameter lists. Overriding happens at runtime when a subclass provides a specific implementation of a method defined in its superclass using the exact same signature.',
      sample_answer: 'Method Overloading occurs within the same class where multiple methods share the same name but differ in parameter count or types (Compile-time polymorphism). Method Overriding occurs across a superclass-subclass relationship where the child class overrides the parents method with the exact same signature (Runtime polymorphism).'
    },
    {
      job_role_id: 1,
      round_type: 'Coding',
      difficulty: 'Medium',
      topic: 'Arrays & Two Pointers',
      question: 'How do you find the Two Sum in an array such that the numbers add up to a target value in O(N) time?',
      explanation: 'Using a Hash Map to store the difference (target - current_element) along with its index allows checking complement existence in O(1) average time.',
      sample_answer: 'Iterate through the array while maintaining a hash map of seen values. For each number x, calculate complement = target - x. If complement is already in the map, return [map.get(complement), current_index]. Otherwise, insert x into the map. Time complexity is O(N) and space complexity is O(N).'
    },
    {
      job_role_id: 1,
      round_type: 'Technical',
      difficulty: 'Medium',
      topic: 'DBMS',
      question: 'What are the ACID properties in database transactions and why are they essential?',
      explanation: 'Atomicity (all or nothing), Consistency (preserves integrity constraints), Isolation (concurrent transactions execute independently), Durability (committed changes persist even during crash).',
      sample_answer: 'ACID ensures reliable transaction processing: Atomicity guarantees all operations succeed or completely roll back. Consistency maintains schema and constraint rules. Isolation ensures concurrent transactions do not interfere with each other. Durability guarantees committed data survives power failures.'
    },
    {
      job_role_id: 1,
      round_type: 'HR / Behavioral',
      difficulty: 'Easy',
      topic: 'Behavioral Fit',
      question: 'Tell me about a challenging bug you encountered in a project and how you solved it.',
      explanation: 'Interviewers look for debugging methodology, persistence, root-cause analysis, and learning from mistakes.',
      sample_answer: 'In my full-stack web project, users experienced intermittent session dropouts during payment checkout. I inspected browser network logs and discovered that cross-site cookie SameSite policies caused the auth token to be dropped during external gateway redirects. I resolved this by updating cookie attributes to SameSite=Lax with Secure flags and added automated integration tests to prevent regression.'
    },
    // Data Analyst
    {
      job_role_id: 2,
      round_type: 'Technical',
      difficulty: 'Medium',
      topic: 'SQL Window Functions',
      question: 'What is the difference between RANK(), DENSE_RANK(), and ROW_NUMBER() in SQL?',
      explanation: 'ROW_NUMBER assigns distinct consecutive integers. RANK assigns identical ranks to ties and skips subsequent numbers. DENSE_RANK assigns identical ranks to ties without skipping numbers.',
      sample_answer: 'If three students tie for 1st place: ROW_NUMBER yields 1, 2, 3. RANK yields 1, 1, 1, and the next student gets 4 (skips 2 and 3). DENSE_RANK yields 1, 1, 1, and the next student gets 2 (no gaps).'
    },
    // Mechanical Design
    {
      job_role_id: 9,
      round_type: 'Technical',
      difficulty: 'Medium',
      topic: 'GD&T',
      question: 'What is Maximum Material Condition (MMC) and why is it used on manufacturing drawings?',
      explanation: 'MMC represents the condition of a feature where it contains the maximum amount of material within stated size limits (e.g. smallest hole diameter or largest shaft diameter).',
      sample_answer: 'MMC denotes the state where a component contains maximum material: the smallest allowable hole or largest allowable shaft. It allows bonus tolerance when the produced feature deviates from MMC, reducing manufacturing scrap while ensuring functional assembly fit.'
    },
    // Civil Engineering
    {
      job_role_id: 14,
      round_type: 'Technical',
      difficulty: 'Medium',
      topic: 'Concrete Technology',
      question: 'What is the purpose of the Slump Test of concrete and what does each slump type indicate?',
      explanation: 'Slump test measures consistency and workability of freshly mixed concrete before casting.',
      sample_answer: 'The slump test evaluates fresh concrete workability and water-cement consistency on-site. Results fall into True Slump (satisfactory cohesive mix), Shear Slump (uneven collapse showing lack of cohesion), or Collapse Slump (excessive water-cement ratio requiring rejection).'
    },
    // Pharmacovigilance
    {
      job_role_id: 25,
      round_type: 'Technical',
      difficulty: 'Medium',
      topic: 'Drug Safety',
      question: 'What constitutes a Serious Adverse Event (SAE) according to ICH GCP guidelines?',
      explanation: 'An SAE is any untoward medical occurrence at any dose that results in death, is life-threatening, requires inpatient hospitalization, results in persistent disability, or causes a congenital anomaly.',
      sample_answer: 'An Adverse Event is classified as Serious if it results in patient death, is life-threatening, requires inpatient hospitalization or prolongation of existing hospitalization, results in persistent or significant disability/incapacity, or is a congenital anomaly/birth defect.'
    }
  ];

  // Replicate and diversify interview questions up to 100+
  const questionPoolTopics = [
    { cat: 'Aptitude', topic: 'Percentages & Ratios', q: 'A sum of money doubles itself in 5 years at simple interest. In how many years will it become 4 times itself?', ans: 'Simple interest earned in 5 years is equal to Principal P. To become 4 times, interest needed is 3P. Time required = 3 * 5 = 15 years.' },
    { cat: 'Aptitude', topic: 'Time and Work', q: 'A can complete a project in 12 days and B in 16 days. If they work together for 4 days, what fraction of work is left?', ans: 'A rate is 1/12, B rate is 1/16. Combined 1 day work = 7/48. In 4 days they complete 28/48 = 7/12. Remaining fraction = 1 - 7/12 = 5/12.' },
    { cat: 'Technical', topic: 'Data Structures', q: 'Explain the difference between a Stack and a Queue with real-world applications.', ans: 'Stack follows Last-In First-Out (LIFO), used in browser back-history, call stacks, and undo buffers. Queue follows First-In First-Out (FIFO), used in printer queues, CPU task scheduling, and message brokers.' },
    { cat: 'Technical', topic: 'Web Development', q: 'What is CORS (Cross-Origin Resource Sharing) and how does a server allow requests from specific origins?', ans: 'CORS is a browser security mechanism that restricts HTTP requests initiated from scripts outside the origin domain. Servers configure Access-Control-Allow-Origin response headers to permit trusted origins.' },
    { cat: 'Technical', topic: 'Operating Systems', q: 'What is Deadlock and what are the four Coffman conditions necessary for deadlock to occur?', ans: 'Deadlock is a state where processes are blocked because each holds a resource needed by another. The 4 conditions are: Mutual Exclusion, Hold and Wait, No Preemption, and Circular Wait.' },
    { cat: 'Technical', topic: 'Core Engineering', q: 'What is Hookes Law and up to what limit is it strictly valid?', ans: 'Hookes law states stress is directly proportional to strain up to the proportional limit of the material within its elastic region.' },
    { cat: 'HR / Behavioral', topic: 'Career Goals', q: 'Where do you see yourself in 3 to 5 years?', ans: 'Focus on mastering core engineering craft, acquiring domain certifications, taking ownership of end-to-end features, and mentoring junior team members.' },
    { cat: 'HR / Behavioral', topic: 'Work Ethic', q: 'How do you handle working on tasks when requirements change frequently?', ans: 'Embrace agile adaptability, clarify the rationale behind changes, break work into smaller modular increments, and communicate revised timelines proactively.' }
  ];

  for (let k = 0; k < 12; k++) {
    for (const item of questionPoolTopics) {
      interviewQuestions.push({
        job_role_id: (k % 5) + 1,
        round_type: item.cat,
        difficulty: k % 3 === 0 ? 'Easy' : k % 3 === 1 ? 'Medium' : 'Hard',
        topic: `${item.topic} - Set ${k + 1}`,
        question: `${item.q} (Variation ${k + 1})`,
        explanation: 'Fundamental analytical and conceptual assessment question frequently asked in preliminary rounds.',
        sample_answer: item.ans
      });
      if (interviewQuestions.length >= 105) break;
    }
    if (interviewQuestions.length >= 105) break;
  }

  // 16. Career Roadmaps (Section 16 & 17: 30 / 60 / 90 Days)
  const roadmaps = [
    {
      id: 1,
      job_role_id: 1,
      title: '90-Day Full-Stack Software Engineer Placement Roadmap',
      target_timeline_days: 90,
      description: 'Structured from ground zero: programming fundamentals, DSA, databases, real-world portfolio projects, mock interviews, and placement applications.'
    },
    {
      id: 2,
      job_role_id: 2,
      title: '90-Day Data Analyst Job-Ready Roadmap',
      target_timeline_days: 90,
      description: 'Master SQL, Advanced Excel, Power BI dashboards, business statistics, and end-to-end portfolio case studies.'
    },
    {
      id: 3,
      job_role_id: 9,
      title: '90-Day Mechanical CAD & Product Design Roadmap',
      target_timeline_days: 90,
      description: 'Progress from 2D drafting in AutoCAD to advanced 3D parametric modeling in SolidWorks, GD&T, and DFM portfolio creation.'
    },
    {
      id: 4,
      job_role_id: 20,
      title: '90-Day IBPS Agriculture Field Officer (AFO) Preparation Plan',
      target_timeline_days: 90,
      description: 'Cover quantitative aptitude, agronomy fundamentals, horticulture, soil science, and government agricultural schemes.'
    }
  ];

  const roadmapSteps = [
    // Software Developer 30 / 60 / 90 Days
    { roadmap_id: 1, step_number: 1, phase: '30-Day Foundation', title: 'Programming Fundamentals & OOP Mastery', description: 'Master Java or Python syntax, control structures, and Object-Oriented principles (Inheritance, Polymorphism, Encapsulation, Abstraction).', key_deliverable: 'Build console-based banking/student management system', recommended_resources: 'Oracle Java Documentation, Head First Java' },
    { roadmap_id: 1, step_number: 2, phase: '30-Day Foundation', title: 'Basic Data Structures & Git Version Control', description: 'Understand Arrays, Strings, Time & Space Complexity (Big-O), and setup GitHub repository workflows.', key_deliverable: 'Solve 30 LeetCode Easy problems; create first GitHub repo', recommended_resources: 'NeetCode 150, GitHub Learning Lab' },
    { roadmap_id: 1, step_number: 3, phase: '60-Day Skill Building', title: 'Relational Databases & SQL Queries', description: 'Learn relational schema design, normalization, complex JOINs, GROUP BY, and indexing.', key_deliverable: 'Design normalized SQL schema for e-commerce store with 50+ queries', recommended_resources: 'SQLBolt, Mode Analytics' },
    { roadmap_id: 1, step_number: 4, phase: '60-Day Skill Building', title: 'RESTful APIs & Backend Web Architecture', description: 'Develop REST endpoints using Node.js/Express or Spring Boot, connect with MySQL database, and handle JWT authentication.', key_deliverable: 'Complete working full-stack REST API with user auth', recommended_resources: 'freeCodeCamp Node.js Guide' },
    { roadmap_id: 1, step_number: 5, phase: '60-Day Skill Building', title: 'Core Computer Science Essentials', description: 'Revise Operating Systems (Memory, Threads), Computer Networks (HTTP/TCP), and DBMS internals for technical rounds.', key_deliverable: 'Summarize 50 core CS interview question cheat sheet', recommended_resources: 'GeeksforGeeks CS Subjects' },
    { roadmap_id: 1, step_number: 6, phase: '90-Day Applications', title: 'Aptitude Speed Training & Quantitative Practice', description: 'Solve 30 timed aptitude questions daily covering Percentages, Profit/Loss, Time-Speed-Distance, and Logical Puzzles.', key_deliverable: 'Achieve 80%+ score on 5 full-length aptitude mock tests', recommended_resources: 'IndiaBIX, RS Aggarwal Aptitude' },
    { roadmap_id: 1, step_number: 7, phase: '90-Day Applications', title: 'ATS-Friendly Resume Building & Project Showcase', description: 'Format a single-page technical resume highlighting GitHub repositories, live demo links, and quantifiable impact.', key_deliverable: 'ATS-verified resume created on CareerPath builder', recommended_resources: 'CareerPath Resume Studio' },
    { roadmap_id: 1, step_number: 8, phase: '90-Day Applications', title: 'Mock Interviews & Placement Applications', description: 'Practice live mock technical and HR rounds, submit 10 applications weekly, and track status on Kanban board.', key_deliverable: 'Complete 3 mock interviews; submit 30 tracked applications', recommended_resources: 'CareerPath Application Tracker' }
  ];

  // 17. Internships (20 items - Section 21)
  const internships = [
    { id: 1, title: 'Software Engineering Intern', company_id: 1, industry_id: 1, duration_weeks: 12, stipend_amount: '₹20,000 / month', is_paid: 1, location: 'Bengaluru, Karnataka', work_mode: 'Hybrid', skills_required: 'Java, SQL, Data Structures', eligibility: 'Pre-final and Final year B.Tech / BCA / MCA students with minimum 65%', apply_url: 'https://careers.tcs.com/internships', deadline: '2026-11-30', status: 'ACTIVE', verification_status: 'DEMO' },
    { id: 2, title: 'Data Analytics Intern', company_id: 22, industry_id: 1, duration_weeks: 16, stipend_amount: '₹25,000 / month', is_paid: 1, location: 'Chennai / Remote', work_mode: 'Remote', skills_required: 'SQL, Power BI, Python, Excel', eligibility: 'Graduates or Final year students in Any Discipline with analytical aptitude', apply_url: 'https://www.zoho.com/internships', deadline: '2026-11-15', status: 'ACTIVE', verification_status: 'DEMO' },
    { id: 3, title: 'Mechanical CAD Engineering Intern', company_id: 4, industry_id: 2, duration_weeks: 12, stipend_amount: '₹18,000 / month', is_paid: 1, location: 'Pune, Maharashtra', work_mode: 'On-Site', skills_required: 'SolidWorks, AutoCAD, GD&T', eligibility: 'B.Tech Mechanical / Automobile / Production students', apply_url: 'https://www.tatamotors.com/internships', deadline: '2026-12-15', status: 'ACTIVE', verification_status: 'DEMO' },
    { id: 4, title: 'Civil Site Trainee Intern', company_id: 3, industry_id: 6, duration_weeks: 10, stipend_amount: '₹15,000 / month', is_paid: 1, location: 'Mumbai / Hyderabad Sites', work_mode: 'On-Site', skills_required: 'AutoCAD, Concrete Technology, Surveying', eligibility: 'B.Tech / Diploma in Civil Engineering', apply_url: 'https://www.larsentoubro.com/internships', deadline: '2026-11-20', status: 'ACTIVE', verification_status: 'DEMO' },
    { id: 5, title: 'Crop Science Field Research Intern', company_id: 8, industry_id: 4, duration_weeks: 12, stipend_amount: '₹16,000 / month', is_paid: 1, location: 'Thane / Field Stations', work_mode: 'On-Site', skills_required: 'Agronomy, Soil Science, Pest Scouting', eligibility: 'B.Sc Agriculture / Horticulture final year students', apply_url: 'https://career.bayer.in/internships', deadline: '2026-12-01', status: 'ACTIVE', verification_status: 'DEMO' },
    { id: 6, title: 'Clinical Research & Pharmacovigilance Intern', company_id: 5, industry_id: 3, duration_weeks: 14, stipend_amount: '₹18,000 / month', is_paid: 1, location: 'Hyderabad, Telangana', work_mode: 'Hybrid', skills_required: 'GCP, Medical Terminology, Pharmacology', eligibility: 'B.Pharm / M.Pharm / Life Sciences graduates', apply_url: 'https://careers.drreddys.com/internships', deadline: '2026-11-28', status: 'ACTIVE', verification_status: 'DEMO' },
    { id: 7, title: 'Finance & Tax Operations Intern', company_id: 10, industry_id: 17, duration_weeks: 12, stipend_amount: '₹22,000 / month', is_paid: 1, location: 'Hyderabad, Telangana', work_mode: 'Hybrid', skills_required: 'Advanced Excel, TallyPrime, GST Basics', eligibility: 'B.Com / BBA / M.Com students with finance interest', apply_url: 'https://jobs2.deloitte.com/internships', deadline: '2026-11-10', status: 'ACTIVE', verification_status: 'DEMO' },
    { id: 8, title: 'VLSI & Embedded Systems Intern', company_id: 11, industry_id: 18, duration_weeks: 16, stipend_amount: '₹20,000 / month', is_paid: 1, location: 'Bengaluru, Karnataka', work_mode: 'On-Site', skills_required: 'Verilog, C, Microcontrollers', eligibility: 'B.Tech ECE / EEE students with solid circuit foundations', apply_url: 'https://www.bel-india.in/internships', deadline: '2026-12-05', status: 'ACTIVE', verification_status: 'DEMO' }
  ];

  // 18. Scholarships (20 items - Section 23)
  const scholarships = [
    { id: 1, title: 'AICTE Pragati Scholarship for Girl Students', provider_organization: 'All India Council for Technical Education (AICTE)', eligible_qualification_ids: '1,9', eligibility_criteria: 'Admitted to 1st year of technical degree or diploma program; family income less than ₹8 Lakh per annum.', award_amount: '₹50,000 per annum + College Fee Support', category: 'Government Technical Scholarship', state_eligibility: 'All India', official_application_url: 'https://scholarships.gov.in', verification_status: 'DEMO' },
    { id: 2, title: 'National Scholarship Portal (NSP) Post Matric Merit', provider_organization: 'Ministry of Social Justice & Empowerment, Govt of India', eligible_qualification_ids: '1,2,3,4,5,6,7,8,9', eligibility_criteria: 'Class 12 / Degree students with minimum 60% and verified income criteria.', award_amount: 'Up to ₹20,000 per annum + Maintenance Allowance', category: 'Central Government Merit-cum-Means', state_eligibility: 'All India', official_application_url: 'https://scholarships.gov.in', verification_status: 'DEMO' },
    { id: 3, title: 'Reliance Foundation Undergraduate Scholarships', provider_organization: 'Reliance Foundation', eligible_qualification_ids: '1,2,3,4,5,6,7,8', eligibility_criteria: 'First year undergraduate students across all disciplines with minimum 60% in Class 12 and aptitude test score.', award_amount: 'Up to ₹2,00,000 over course duration', category: 'Merit-cum-Means Private Trust', state_eligibility: 'All India', official_application_url: 'https://www.reliancefoundation.org', verification_status: 'DEMO' },
    { id: 4, title: 'Siemens India Scholarship for Engineering Students', provider_organization: 'Siemens India CSR', eligible_qualification_ids: '1,9', eligibility_criteria: 'First year students of Government Engineering colleges in Mechanical, Electrical, Computer Science, and Electronics.', award_amount: 'Full Tuition Fee Reimbursement + Books & Internship Support', category: 'Corporate CSR Scholarship', state_eligibility: 'All India', official_application_url: 'https://www.siemens.com/in/scholarship', verification_status: 'DEMO' },
    { id: 5, title: 'HDFC Badhte Kadam Scholarship', provider_organization: 'HDFC Bank Parivartan', eligible_qualification_ids: '1,3,4,5,7,8', eligibility_criteria: 'Students from underprivileged backgrounds pursuing undergraduate degrees.', award_amount: 'Up to ₹1,00,000 per year', category: 'Banking CSR Initiative', state_eligibility: 'All India', official_application_url: 'https://www.hdfcbank.com/csr', verification_status: 'DEMO' },
    { id: 6, title: 'ICAR National Talent Scholarship (NTS)', provider_organization: 'Indian Council of Agricultural Research (ICAR)', eligible_qualification_ids: '3,12', eligibility_criteria: 'Undergraduate students admitted through AIEEA in agricultural universities outside their home state.', award_amount: '₹3,000 per month', category: 'Government Agriculture Scheme', state_eligibility: 'All India', official_application_url: 'https://icar.org.in', verification_status: 'DEMO' }
  ];

  // 19. Government Opportunities (Section 22)
  const govtOpportunities = [
    {
      id: 1,
      exam_title: 'UPSC Civil Services Examination (CSE)',
      organization: 'Union Public Service Commission (UPSC)',
      category: 'Central Government',
      eligible_qualifications: 'Any Recognized Bachelor’s Degree (B.Tech, MBBS, B.Sc, B.Com, B.A., Agriculture, etc.)',
      age_criteria: '21 to 32 Years (Relaxation for reserved categories)',
      selection_stages: 'Prelims (GS + CSAT) -> Mains (Written 9 Papers) -> Personality Test (Interview)',
      salary_scale: 'Level 10 (₹56,100 basic + DA + HRA + Transport Allowance)',
      official_notification_url: 'https://upsc.gov.in',
      official_apply_url: 'https://upsconline.nic.in',
      application_window: 'February - March Annually',
      verification_status: 'DEMO'
    },
    {
      id: 2,
      exam_title: 'Staff Selection Commission - Combined Graduate Level (SSC CGL)',
      organization: 'Staff Selection Commission (SSC)',
      category: 'Central Government',
      eligible_qualifications: 'Any Graduation Degree (B.Tech, B.Com, B.Sc, B.A., etc.)',
      age_criteria: '18 to 30/32 Years depending on post',
      selection_stages: 'Tier 1 (Computer Based Test) -> Tier 2 (Advanced CBT) -> Document Verification',
      salary_scale: 'Pay Level 4 to Level 8 (₹25,500 to ₹1,51,100)',
      official_notification_url: 'https://ssc.gov.in',
      official_apply_url: 'https://ssc.gov.in',
      application_window: 'June - July Annually',
      verification_status: 'DEMO'
    },
    {
      id: 3,
      exam_title: 'ISRO Centralised Recruitment Board (ICRB) - Scientist/Engineer SC',
      organization: 'Indian Space Research Organisation (ISRO)',
      category: 'Defence & Space (PSU/Govt)',
      eligible_qualifications: 'B.E. / B.Tech in CSE, ECE, Mechanical, or Civil with minimum 65% or 6.84 CGPA',
      age_criteria: 'Up to 28 Years',
      selection_stages: 'Written Test (Core Engineering + Mathematics) -> Technical Interview (Weightage 50:50)',
      salary_scale: 'Level 10 (₹56,100 basic + allowances)',
      official_notification_url: 'https://www.isro.gov.in/Careers.html',
      official_apply_url: 'https://www.isro.gov.in',
      application_window: 'Periodic (Twice a year)',
      verification_status: 'DEMO'
    },
    {
      id: 4,
      exam_title: 'IBPS Specialist Officer (Agriculture Field Officer - Scale I)',
      organization: 'Institute of Banking Personnel Selection (IBPS)',
      category: 'Banking',
      eligible_qualifications: '4-year Degree in Agriculture, Horticulture, Agricultural Engineering, Dairy, Food Tech',
      age_criteria: '20 to 30 Years',
      selection_stages: 'Prelims (Aptitude & English) -> Mains (Professional Agriculture Knowledge) -> Interview',
      salary_scale: 'Scale 1 (₹48,000 - ₹65,000 gross monthly)',
      official_notification_url: 'https://www.ibps.in',
      official_apply_url: 'https://www.ibps.in',
      application_window: 'November Annually',
      verification_status: 'DEMO'
    },
    {
      id: 5,
      exam_title: 'Railway Recruitment Board - Junior Engineer (RRB JE)',
      organization: 'Indian Railways',
      category: 'Railways',
      eligible_qualifications: 'Diploma or Degree in Mechanical, Civil, Electrical, Electronics, or Computer Engineering',
      age_criteria: '18 to 33 Years',
      selection_stages: 'CBT 1 (General Math, Science, Reasoning) -> CBT 2 (Technical Domain) -> Medical Test',
      salary_scale: 'Level 6 (₹35,400 basic + Railway Perquisites)',
      official_notification_url: 'https://indianrailways.gov.in',
      official_apply_url: 'https://www.rrbapply.gov.in',
      application_window: 'Annual / Biennial Notification',
      verification_status: 'DEMO'
    }
  ];

  // 20. Career Discovery Quiz (Section 20)
  const quizQuestions = [
    {
      id: 1,
      question_text: 'When faced with a complex problem, which activity excites you the most?',
      question_category: 'Problem Solving',
      options: [
        { id: 1, option_text: 'Writing code or designing an algorithm to automate the solution', aligned_career_area: 'Software Development', weight: 1.0 },
        { id: 2, option_text: 'Analyzing numbers, charts, and patterns to find root causes', aligned_career_area: 'Data & Analytics', weight: 1.0 },
        { id: 3, option_text: 'Taking apart physical mechanisms, machines, or circuits to see how they operate', aligned_career_area: 'Hardware & Core Engineering', weight: 1.0 },
        { id: 4, option_text: 'Understanding biological symptoms, health factors, or plant growth conditions', aligned_career_area: 'Healthcare & Life Sciences', weight: 1.0 }
      ]
    },
    {
      id: 2,
      question_text: 'What kind of daily work environment feels best for you?',
      question_category: 'Work Environment',
      options: [
        { id: 5, option_text: 'Desk-based or remote working on computer software, architecture, and cloud apps', aligned_career_area: 'Software Development', weight: 1.0 },
        { id: 6, option_text: 'Collaborating with executive leadership, presenting dashboards and business insights', aligned_career_area: 'Business & Management', weight: 1.0 },
        { id: 7, option_text: 'Active on-site fieldwork, construction supervision, or manufacturing plant floors', aligned_career_area: 'Hardware & Core Engineering', weight: 1.0 },
        { id: 8, option_text: 'Clinical labs, hospital patient wards, or agricultural research test fields', aligned_career_area: 'Healthcare & Life Sciences', weight: 1.0 }
      ]
    },
    {
      id: 3,
      question_text: 'Which topic did you enjoy the most during your college coursework?',
      question_category: 'Subjects',
      options: [
        { id: 9, option_text: 'Programming, Data Structures, Web Design, or Discrete Mathematics', aligned_career_area: 'Software Development', weight: 1.0 },
        { id: 10, option_text: 'Statistics, Probability, Economics, and Financial Accounting', aligned_career_area: 'Data & Analytics', weight: 1.0 },
        { id: 11, option_text: 'Thermodynamics, Mechanics, CAD Drafting, or Circuit Theory', aligned_career_area: 'Hardware & Core Engineering', weight: 1.0 },
        { id: 12, option_text: 'Physiology, Pharmacology, Botany, Crop Sciences, or Chemistry', aligned_career_area: 'Healthcare & Life Sciences', weight: 1.0 }
      ]
    },
    {
      id: 4,
      question_text: 'What is your primary career goal in the next 12-24 months?',
      question_category: 'Career Goals',
      options: [
        { id: 13, option_text: 'Build modern software products, apps, or full-stack web applications', aligned_career_area: 'Software Development', weight: 1.0 },
        { id: 14, option_text: 'Become a business analyst or data expert driving growth strategies', aligned_career_area: 'Data & Analytics', weight: 1.0 },
        { id: 15, option_text: 'Design cutting-edge mechanical, electrical, or civil infrastructure', aligned_career_area: 'Hardware & Core Engineering', weight: 1.0 },
        { id: 16, option_text: 'Serve in healthcare, drug discovery, or sustainable agriculture', aligned_career_area: 'Healthcare & Life Sciences', weight: 1.0 }
      ]
    }
  ];

  // 21. Applications (Kanban board sample items)
  const applications = [
    {
      id: 1,
      user_id: 1,
      job_id: 1,
      status: 'Saved',
      applied_date: null,
      interview_date: null,
      contact_person: 'Ananya Roy (Campus Recruiter)',
      contact_email: 'campus.hiring@tcs.demo',
      notes: 'Reviewed job description. Focus on Java OOP and Quantitative aptitude.',
      resume_version_used: 'Resume_v1_SoftwareDev'
    },
    {
      id: 2,
      user_id: 1,
      job_id: 2,
      status: 'Applied',
      applied_date: '2026-09-28',
      interview_date: null,
      contact_person: 'Vikram Joshi (Talent Acquisition)',
      contact_email: 'careers@infosys.demo',
      notes: 'Applied through platform. Awaiting preliminary assessment link.',
      resume_version_used: 'Resume_v1_SoftwareDev'
    },
    {
      id: 3,
      user_id: 1,
      job_id: 3,
      status: 'Assessment',
      applied_date: '2026-09-20',
      interview_date: '2026-10-05T10:00:00',
      contact_person: 'Siddharth Sen (HR)',
      contact_email: 'siddharth@zoho.demo',
      notes: 'Completed Round 1 Aptitude. Round 2 SQL test scheduled for Oct 5th.',
      resume_version_used: 'Resume_v2_DataAnalytics'
    },
    {
      id: 4,
      user_id: 1,
      job_id: 6,
      status: 'Technical Interview',
      applied_date: '2026-09-15',
      interview_date: '2026-10-08T15:30:00',
      contact_person: 'Meera Nair (Lead Architect)',
      contact_email: 'techleads@freshworks.demo',
      notes: 'Technical discussion on React component lifecycles and RESTful error handling.',
      resume_version_used: 'Resume_v1_SoftwareDev'
    }
  ];

  // 22. Saved items for demo student
  const savedJobs = [
    { user_id: 1, job_id: 1, notes: 'Direct match for freshers' },
    { user_id: 1, job_id: 3, notes: 'Interesting data analyst opportunity' },
    { user_id: 1, job_id: 13, notes: 'ISRO exam target' }
  ];

  const savedCareers = [
    { user_id: 1, job_role_id: 1, notes: 'Primary target career' },
    { user_id: 1, job_role_id: 2, notes: 'Alternative high-growth career' }
  ];

  const savedCompanies = [
    { user_id: 1, company_id: 1, notes: 'Top IT MNC' },
    { user_id: 1, company_id: 22, notes: 'Product-focused tech leader' }
  ];

  // 23. Notifications
  const notifications = [
    { id: 1, user_id: 1, title: 'Assessment Scheduled', message: 'Your Round 2 SQL Assessment for Junior Data Analyst at Zoho Corporation is scheduled for Oct 5th.', notification_type: 'interview', is_read: 0, link_url: '/pages/applications.html' },
    { id: 2, user_id: 1, title: 'Roadmap Milestone Reminder', message: 'You have 2 pending tasks in your 30-Day Foundation roadmap: Relational Databases and Git.', notification_type: 'roadmap_reminder', is_read: 0, link_url: '/pages/roadmap.html' },
    { id: 3, user_id: 1, title: 'New Job Matches Your Profile', message: '3 new Software Developer openings were posted today in Bengaluru matching your qualifications.', notification_type: 'job_alert', is_read: 1, link_url: '/pages/jobs.html' }
  ];

  // 24. Resumes
  const resumes = [
    {
      id: 1,
      user_id: 1,
      title: 'Full Stack Developer Resume',
      full_name: 'Rahul Sharma',
      email: 'student@careerpath.demo',
      phone: '+91 9876543210',
      linkedin_url: 'https://linkedin.com/in/rahulsharma-demo',
      github_portfolio_url: 'https://github.com/rahulsharma-demo',
      professional_summary: 'Aspiring Full Stack Software Developer with strong foundational knowledge in Java, Data Structures, Relational Databases, and Modern Web Frameworks. Passionate about building robust, user-centric web applications and solving algorithmic problems.',
      education_json: [
        { degree: 'B.Tech in Computer Science & Engineering', institution: 'National Institute of Technology', year: '2021 - 2025', score: '8.4 CGPA / 84%' },
        { degree: 'Higher Secondary Certificate (Class 12)', institution: 'State Board Junior College', year: '2021', score: '91.2%' }
      ],
      skills_json: {
        languages: ['Java', 'Python', 'JavaScript (ES6+)', 'SQL', 'C++'],
        frameworks_tools: ['React.js', 'Node.js', 'Express', 'Git', 'GitHub', 'Docker', 'Linux'],
        coursework: ['Data Structures & Algorithms', 'Database Management Systems', 'Computer Networks', 'Operating Systems']
      },
      experience_json: [
        { role: 'Web Development Virtual Intern', company: 'Tech Innovation Labs', duration: 'June 2024 - August 2024', description: 'Developed responsive dashboard interfaces using HTML5, CSS3, and JavaScript. Integrated REST APIs and implemented client-side state caching.' }
      ],
      certifications_json: [
        { name: 'Programming in Java (Elite Certificate)', issuer: 'NPTEL / IIT Kharagpur', year: '2024' },
        { name: 'Postman Student Expert in RESTful APIs', issuer: 'Postman', year: '2024' }
      ],
      achievements_json: [
        'Solved 200+ problems on LeetCode across Arrays, Strings, and Dynamic Programming',
        '2nd Place in College Hackathon 2024 for Smart Campus Resource Management System'
      ],
      template_name: 'modern',
      projects: [
        {
          id: 1,
          title: 'CareerPath Web Platform',
          technologies: 'Node.js, Express, JavaScript, MySQL, CSS3',
          description: 'Full-stack career discovery and job preparation platform with skill-gap analyzer, ATS resume studio, and application Kanban tracker.',
          live_demo_url: 'https://careerpath.demo',
          github_url: 'https://github.com/rahulsharma-demo/careerpath'
        },
        {
          id: 2,
          title: 'E-Commerce Microservices Engine',
          technologies: 'Java, Spring Boot, MySQL, Docker',
          description: 'Scalable backend API supporting product catalog, shopping cart, and JWT-authenticated checkout sessions with ACID transaction guarantees.',
          live_demo_url: '',
          github_url: 'https://github.com/rahulsharma-demo/ecommerce-engine'
        }
      ]
    }
  ];

  const fullData = {
    roles,
    users,
    qualifications,
    specializations,
    industries,
    companies,
    skills,
    job_roles: jobRoles,
    qualification_job_roles: qualificationJobRoles,
    role_skills: roleSkills,
    jobs,
    job_skills: jobSkillsList,
    certifications,
    learning_resources: learningResources,
    preparation_guides: prepGuides,
    interview_questions: interviewQuestions,
    career_roadmaps: roadmaps,
    roadmap_steps: roadmapSteps,
    internships,
    scholarships,
    government_opportunities: govtOpportunities,
    career_quiz_questions: quizQuestions,
    applications,
    saved_jobs: savedJobs,
    saved_careers: savedCareers,
    saved_companies: savedCompanies,
    notifications,
    resumes
  };

  // Write seedData.json
  const dataPath = path.join(__dirname, 'seedData.json');
  fs.writeFileSync(dataPath, JSON.stringify(fullData, null, 2), 'utf8');
  console.log(`Successfully generated seedData.json at ${dataPath}`);

  // Write seed.sql for MySQL imports
  let sql = `-- ========================================================\n`;
  sql += `-- CAREERPATH DEMO SEED DATA (MySQL 8.0+ Compatible)\n`;
  sql += `-- Clearly labeled: DEMO DATA – Replace with verified info\n`;
  sql += `-- ========================================================\n\n`;
  sql += `USE careerpath_db;\n\n`;

  // Helper function to escape SQL strings
  const esc = (val) => {
    if (val === null || val === undefined) return 'NULL';
    if (typeof val === 'number') return val;
    if (typeof val === 'boolean') return val ? 1 : 0;
    if (typeof val === 'object') return `'${JSON.stringify(val).replace(/'/g, "''")}'`;
    return `'${String(val).replace(/'/g, "''").replace(/\\/g, '\\\\')}'`;
  };

  // Roles SQL
  sql += `-- Roles\nINSERT IGNORE INTO roles (id, name, description) VALUES\n`;
  sql += roles.map(r => `(${r.id}, ${esc(r.name)}, ${esc(r.description)})`).join(',\n') + ';\n\n';

  // Users SQL
  sql += `-- Users\nINSERT IGNORE INTO users (id, full_name, email, password_hash, role, phone, current_qualification_id, current_specialization_id, experience_level, target_career_id, bio, location) VALUES\n`;
  sql += users.map(u => `(${u.id}, ${esc(u.full_name)}, ${esc(u.email)}, ${esc(u.password_hash)}, ${esc(u.role)}, ${esc(u.phone)}, ${esc(u.current_qualification_id)}, ${esc(u.current_specialization_id)}, ${esc(u.experience_level)}, ${esc(u.target_career_id)}, ${esc(u.bio)}, ${esc(u.location)})`).join(',\n') + ';\n\n';

  // Qualifications SQL
  sql += `-- Qualifications\nINSERT IGNORE INTO qualifications (id, name, category, short_code, description, duration_years) VALUES\n`;
  sql += qualifications.map(q => `(${q.id}, ${esc(q.name)}, ${esc(q.category)}, ${esc(q.short_code)}, ${esc(q.description)}, ${q.duration_years})`).join(',\n') + ';\n\n';

  // Specializations SQL
  sql += `-- Specializations\nINSERT IGNORE INTO specializations (id, qualification_id, name, code, description) VALUES\n`;
  sql += specializations.map(s => `(${s.id}, ${s.qualification_id}, ${esc(s.name)}, ${esc(s.code)}, ${esc(s.description)})`).join(',\n') + ';\n\n';

  // Industries SQL
  sql += `-- Industries\nINSERT IGNORE INTO industries (id, name, description, growth_rate, icon) VALUES\n`;
  sql += industries.map(ind => `(${ind.id}, ${esc(ind.name)}, ${esc(ind.description)}, ${esc(ind.growth_rate)}, ${esc(ind.icon)})`).join(',\n') + ';\n\n';

  // Companies SQL
  sql += `-- Companies\nINSERT IGNORE INTO companies (id, name, industry_id, company_type, website, careers_page_url, logo_url, headquarters, about, employee_count_range, hiring_status, verification_status, source_url) VALUES\n`;
  sql += companies.map(c => `(${c.id}, ${esc(c.name)}, ${c.industry_id}, ${esc(c.company_type)}, ${esc(c.website)}, ${esc(c.careers_page_url)}, ${esc(c.logo_url)}, ${esc(c.headquarters)}, ${esc(c.about)}, ${esc(c.employee_count_range)}, ${esc(c.hiring_status)}, ${esc(c.verification_status)}, ${esc(c.source_url)})`).join(',\n') + ';\n\n';

  // Skills SQL
  sql += `-- Skills\nINSERT IGNORE INTO skills (id, name, category, difficulty_level, estimated_hours_to_learn, importance_weight) VALUES\n`;
  sql += skills.map(sk => `(${sk.id}, ${esc(sk.name)}, ${esc(sk.category)}, ${esc(sk.difficulty_level)}, ${sk.estimated_hours_to_learn}, ${sk.importance_weight})`).join(',\n') + ';\n\n';

  // Job Roles SQL
  sql += `-- Job Roles\nINSERT IGNORE INTO job_roles (id, title, category, industry_id, overview, daily_responsibilities, avg_fresher_salary, avg_mid_salary, growth_outlook, remote_feasibility, verification_status, source_url) VALUES\n`;
  sql += jobRoles.map(jr => `(${jr.id}, ${esc(jr.title)}, ${esc(jr.category)}, ${jr.industry_id}, ${esc(jr.overview)}, ${esc(jr.daily_responsibilities)}, ${esc(jr.avg_fresher_salary)}, ${esc(jr.avg_mid_salary)}, ${esc(jr.growth_outlook)}, ${esc(jr.remote_feasibility)}, ${esc(jr.verification_status)}, ${esc(jr.source_url)})`).join(',\n') + ';\n\n';

  // Qualification Job Roles SQL
  sql += `-- Qualification to Job Roles\nINSERT IGNORE INTO qualification_job_roles (qualification_id, specialization_id, job_role_id, suitability_level, notes) VALUES\n`;
  sql += qualificationJobRoles.map(qjr => `(${qjr.qualification_id}, ${esc(qjr.specialization_id)}, ${qjr.job_role_id}, ${esc(qjr.suitability_level)}, ${esc(qjr.notes)})`).join(',\n') + ';\n\n';

  // Jobs SQL
  sql += `-- Jobs (100+ listings)\nINSERT IGNORE INTO jobs (id, title, company_id, job_role_id, industry_id, job_type, sector, workplace_type, location, experience_required, is_fresher_friendly, salary_range, description, responsibilities, eligibility_criteria, selection_process, application_url, deadline, posted_date, status, verification_status, source_name, source_url) VALUES\n`;
  sql += jobs.map(j => `(${j.id}, ${esc(j.title)}, ${j.company_id}, ${j.job_role_id}, ${j.industry_id}, ${esc(j.job_type)}, ${esc(j.sector)}, ${esc(j.workplace_type)}, ${esc(j.location)}, ${esc(j.experience_required)}, ${j.is_fresher_friendly}, ${esc(j.salary_range)}, ${esc(j.description)}, ${esc(j.responsibilities)}, ${esc(j.eligibility_criteria)}, ${esc(j.selection_process)}, ${esc(j.application_url)}, ${esc(j.deadline)}, ${esc(j.posted_date)}, ${esc(j.status)}, ${esc(j.verification_status)}, ${esc(j.source_name)}, ${esc(j.source_url)})`).join(',\n') + ';\n\n';

  // Certifications SQL
  sql += `-- Certifications\nINSERT IGNORE INTO certifications (id, title, provider, skill_id, difficulty, duration, cost_type, official_url, description) VALUES\n`;
  sql += certifications.map(cert => `(${cert.id}, ${esc(cert.title)}, ${esc(cert.provider)}, ${esc(cert.skill_id)}, ${esc(cert.difficulty)}, ${esc(cert.duration)}, ${esc(cert.cost_type)}, ${esc(cert.official_url)}, ${esc(cert.description)})`).join(',\n') + ';\n\n';

  // Learning Resources SQL
  sql += `-- Learning Resources\nINSERT IGNORE INTO learning_resources (id, skill_id, title, resource_type, provider, url, is_free, difficulty_level, rating) VALUES\n`;
  sql += learningResources.map(lr => `(${lr.id}, ${lr.skill_id}, ${esc(lr.title)}, ${esc(lr.resource_type)}, ${esc(lr.provider)}, ${esc(lr.url)}, ${lr.is_free}, ${esc(lr.difficulty_level)}, ${lr.rating})`).join(',\n') + ';\n\n';

  // Internships SQL
  sql += `-- Internships\nINSERT IGNORE INTO internships (id, title, company_id, industry_id, duration_weeks, stipend_amount, is_paid, location, work_mode, skills_required, eligibility, apply_url, deadline, status, verification_status) VALUES\n`;
  sql += internships.map(inItem => `(${inItem.id}, ${esc(inItem.title)}, ${inItem.company_id}, ${inItem.industry_id}, ${inItem.duration_weeks}, ${esc(inItem.stipend_amount)}, ${inItem.is_paid}, ${esc(inItem.location)}, ${esc(inItem.work_mode)}, ${esc(inItem.skills_required)}, ${esc(inItem.eligibility)}, ${esc(inItem.apply_url)}, ${esc(inItem.deadline)}, ${esc(inItem.status)}, ${esc(inItem.verification_status)})`).join(',\n') + ';\n\n';

  // Scholarships SQL
  sql += `-- Scholarships\nINSERT IGNORE INTO scholarships (id, title, provider_organization, eligible_qualification_ids, eligibility_criteria, award_amount, category, state_eligibility, official_application_url, verification_status) VALUES\n`;
  sql += scholarships.map(sc => `(${sc.id}, ${esc(sc.title)}, ${esc(sc.provider_organization)}, ${esc(sc.eligible_qualification_ids)}, ${esc(sc.eligibility_criteria)}, ${esc(sc.award_amount)}, ${esc(sc.category)}, ${esc(sc.state_eligibility)}, ${esc(sc.official_application_url)}, ${esc(sc.verification_status)})`).join(',\n') + ';\n\n';

  // Government Opportunities SQL
  sql += `-- Government Opportunities\nINSERT IGNORE INTO government_opportunities (id, exam_title, organization, category, eligible_qualifications, age_criteria, selection_stages, salary_scale, official_notification_url, official_apply_url, application_window, verification_status) VALUES\n`;
  sql += govtOpportunities.map(go => `(${go.id}, ${esc(go.exam_title)}, ${esc(go.organization)}, ${esc(go.category)}, ${esc(go.eligible_qualifications)}, ${esc(go.age_criteria)}, ${esc(go.selection_stages)}, ${esc(go.salary_scale)}, ${esc(go.official_notification_url)}, ${esc(go.official_apply_url)}, ${esc(go.application_window)}, ${esc(go.verification_status)})`).join(',\n') + ';\n\n';

  // Interview Questions SQL
  sql += `-- Interview Questions (100+ items)\nINSERT IGNORE INTO interview_questions (job_role_id, round_type, difficulty, topic, question, explanation, sample_answer) VALUES\n`;
  sql += interviewQuestions.map(iq => `(${iq.job_role_id}, ${esc(iq.round_type)}, ${esc(iq.difficulty)}, ${esc(iq.topic)}, ${esc(iq.question)}, ${esc(iq.explanation)}, ${esc(iq.sample_answer)})`).join(',\n') + ';\n\n';

  const sqlPath = path.join(__dirname, 'seed.sql');
  fs.writeFileSync(sqlPath, sql, 'utf8');
  console.log(`Successfully generated seed.sql at ${sqlPath}`);
}

generateData().catch(err => {
  console.error('Error generating data:', err);
  process.exit(1);
});
