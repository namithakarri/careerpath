-- ========================================================
-- CAREERPATH DEMO SEED DATA (MySQL 8.0+ Compatible)
-- Clearly labeled: DEMO DATA – Replace with verified info
-- ========================================================

USE careerpath_db;

-- Roles
INSERT IGNORE INTO roles (id, name, description) VALUES
(1, 'STUDENT', 'Student or job seeker exploring careers and opportunities'),
(2, 'ADMIN', 'Platform administrator with full management access'),
(3, 'CONTENT_MANAGER', 'Curator managing jobs, career paths, and guides');

-- Users
INSERT IGNORE INTO users (id, full_name, email, password_hash, role, phone, current_qualification_id, current_specialization_id, experience_level, target_career_id, bio, location) VALUES
(1, 'Rahul Sharma', 'student@careerpath.demo', '$2a$10$W2WWleon/iMjFaZO0IMdB.7U8/vulaB8LGTjNWTiqyfiv2lRlIJZ.', 'STUDENT', '+91 9876543210', 1, 1, 'Fresher', 1, 'B.Tech CSE Fresher passionate about software development and scalable web systems.', 'Bengaluru, Karnataka'),
(2, 'Dr. Priya Deshmukh', 'admin@careerpath.demo', '$2a$10$W2WWleon/iMjFaZO0IMdB.J2Jtgmk257.ypfmMD80c4pu9b9NrvYu', 'ADMIN', '+91 9876500000', 2, 13, '5+ Years', 22, 'Platform Lead & Career Mentor at CareerPath.', 'Hyderabad, Telangana');

-- Qualifications
INSERT IGNORE INTO qualifications (id, name, category, short_code, description, duration_years) VALUES
(1, 'B.Tech / B.E.', 'Engineering', 'BTECH', 'Bachelor of Technology / Engineering across multiple technical domains.', 4),
(2, 'MBBS / Medical', 'Medical & Healthcare', 'MBBS', 'Bachelor of Medicine and Bachelor of Surgery and healthcare disciplines.', 5.5),
(3, 'B.Sc Agriculture', 'Agriculture', 'BSC-AGRI', 'Agricultural Sciences, agronomy, farm technology, and sustainable farming.', 4),
(4, 'B.Pharm / M.Pharm', 'Medical & Healthcare', 'BPHARM', 'Pharmaceutical sciences, drug design, pharmacology, and clinical research.', 4),
(5, 'B.Com / M.Com', 'Business', 'BCOM', 'Commerce, accounting, financial reporting, taxation, and business laws.', 3),
(6, 'BBA / MBA', 'Business', 'BBA-MBA', 'Business administration, leadership, marketing, HR, operations, and analytics.', 3),
(7, 'B.Sc Sciences', 'Science', 'BSC-SCI', 'Pure & Applied Sciences including Physics, Chemistry, Mathematics, and Statistics.', 3),
(8, 'B.A. Arts & Humanities', 'Arts & Humanities', 'BA-ARTS', 'Humanities, Economics, Psychology, English Literature, and Journalism.', 3),
(9, 'Diploma in Engineering', 'Diploma', 'DIPLOMA', '3-year polytechnic engineering diplomas focusing on hands-on practical skills.', 3),
(10, 'BCA / MCA', 'Engineering', 'BCA-MCA', 'Computer Applications, software engineering, and database systems.', 3),
(11, 'B.Sc Nursing', 'Medical & Healthcare', 'NURSING', 'Patient care, clinical management, hospital emergency, and surgical assistance.', 4),
(12, 'B.Tech Food Technology', 'Agriculture', 'FOODTECH', 'Food processing, quality assurance, nutrition, preservation, and dairy technology.', 4);

-- Specializations
INSERT IGNORE INTO specializations (id, qualification_id, name, code, description) VALUES
(1, 1, 'Computer Science & Engineering', 'CSE', 'Algorithms, OS, Cloud, Web, and Software Engineering'),
(2, 1, 'Information Technology', 'IT', 'Network administration, enterprise applications, and IT systems'),
(3, 1, 'Electronics & Communication', 'ECE', 'Microcontrollers, signal processing, VLSI, and communication systems'),
(4, 1, 'Electrical & Electronics', 'EEE', 'Power systems, machines, renewable energy, and control instrumentation'),
(5, 1, 'Mechanical Engineering', 'MECH', 'Thermodynamics, mechanics, CAD/CAM, robotics, and manufacturing'),
(6, 1, 'Civil Engineering', 'CIVIL', 'Structural engineering, construction management, and surveying'),
(7, 1, 'Chemical Engineering', 'CHEM', 'Process engineering, polymers, petrochemicals, and reactors'),
(8, 1, 'Aerospace Engineering', 'AERO', 'Aerodynamics, propulsion systems, aircraft structures, and avionics'),
(9, 1, 'Automobile Engineering', 'AUTO', 'Vehicle design, IC engines, EV powertrains, and chassis systems'),
(10, 1, 'Biotechnology', 'BIOTECH', 'Molecular biology, genetics, bioprocess, and bioinformatics'),
(11, 1, 'Biomedical Engineering', 'BIOMED', 'Medical imaging, prosthetic design, and clinical instrumentation'),
(12, 1, 'Industrial & Production Engineering', 'IND-ENG', 'Operations research, supply chain, ergonomics, and lean manufacturing'),
(13, 2, 'General Medicine & Surgery', 'GEN-MED', 'Clinical diagnosis, pathology, therapeutics, and emergency medicine'),
(14, 2, 'Dental Surgery (BDS)', 'BDS', 'Oral healthcare, orthodontics, and maxillofacial surgery'),
(15, 2, 'Healthcare Administration', 'MHA', 'Hospital management, healthcare analytics, and patient operations'),
(16, 3, 'Agronomy & Crop Science', 'AGRONOMY', 'Soil management, crop cultivation, irrigation, and seed technology'),
(17, 3, 'Horticulture', 'HORTI', 'Fruit crops, floriculture, landscaping, and greenhouse cultivation'),
(18, 3, 'Agricultural Engineering', 'AGRI-ENG', 'Farm machinery, precision agriculture, and drip irrigation design'),
(19, 3, 'Agribusiness Management', 'AGRIBUS', 'Agricultural marketing, supply chains, rural finance, and commodity trade'),
(20, 4, 'Pharmaceutics & Formulation', 'PHARM-FORM', 'Drug delivery systems, dosage forms, and industrial pharmacy'),
(21, 4, 'Pharmacology & Toxicology', 'PHARM-TOX', 'Drug action, preclinical screening, and toxicity evaluation'),
(22, 5, 'Accounting & Taxation', 'ACC-TAX', 'Corporate auditing, GST compliance, financial reporting, and Costing'),
(23, 5, 'Banking & Financial Markets', 'BFSI', 'Commercial banking, equities, risk management, and insurance'),
(24, 6, 'Marketing Management', 'MKTG', 'Brand management, market research, digital marketing, and sales'),
(25, 6, 'Human Resource Management', 'HRM', 'Talent acquisition, organizational behavior, employee relations'),
(26, 6, 'Business & Data Analytics', 'BUS-ANALYTICS', 'Predictive analytics, BI dashboards, and data-driven decision making'),
(27, 7, 'Physics', 'PHYS', 'Quantum mechanics, electronics, optics, and computational physics'),
(28, 7, 'Chemistry', 'CHEM-SCI', 'Organic synthesis, analytical chemistry, and spectroscopic analysis'),
(29, 7, 'Mathematics & Statistics', 'MATH-STAT', 'Probability, numerical methods, linear algebra, and statistical modeling'),
(30, 8, 'Economics', 'ECON', 'Micro/macroeconomics, econometric modeling, and public policy'),
(31, 8, 'Psychology', 'PSYCH', 'Cognitive psychology, counseling, behavioral analysis, and HR psychology'),
(32, 8, 'Journalism & Mass Communication', 'JOURN', 'News reporting, digital media publishing, and broadcast communication'),
(33, 9, 'Diploma in Mechanical Engineering', 'DIP-MECH', 'Workshop tech, CAD drafting, machine maintenance, and QC'),
(34, 9, 'Diploma in Civil Engineering', 'DIP-CIVIL', 'Site supervision, surveying, estimation, and material testing'),
(35, 9, 'Diploma in Computer Engineering', 'DIP-CS', 'Hardware networking, PC troubleshooting, and web programming');

-- Industries
INSERT IGNORE INTO industries (id, name, description, growth_rate, icon) VALUES
(1, 'Information Technology & Software', 'Enterprise software, cloud services, web applications, and digital transformation.', '+18% YoY', 'laptop-code'),
(2, 'Automotive & Electric Vehicles', 'Automobile manufacturing, EV powertrain, chassis design, and connected vehicle tech.', '+14% YoY', 'car'),
(3, 'Healthcare & Pharmaceuticals', 'Hospitals, clinical research, drug formulations, telemedicine, and medical devices.', '+16% YoY', 'heart-pulse'),
(4, 'Agritech & Agribusiness', 'Precision farming, farm input supply, food processing, and agricultural commodity trade.', '+20% YoY', 'wheat-awn'),
(5, 'Banking, Financial Services & Insurance (BFSI)', 'Commercial banking, fintech, investment banking, risk management, and insurance.', '+15% YoY', 'building-columns'),
(6, 'Civil Infrastructure & Construction', 'Highways, smart cities, commercial high-rises, and industrial structural engineering.', '+11% YoY', 'helmet-safety'),
(7, 'Aerospace & Defence', 'Defense electronics, satellite systems, aircraft manufacturing, and avionics.', '+12% YoY', 'jet-fighter'),
(8, 'Renewable Energy & Power', 'Solar farms, wind energy, smart grid infrastructure, and power distribution.', '+22% YoY', 'solar-panel'),
(9, 'Fast Moving Consumer Goods (FMCG)', 'Consumer packaged goods, supply chain logistics, product packaging, and brand marketing.', '+10% YoY', 'basket-shopping'),
(10, 'EdTech & Learning Solutions', 'Online education platforms, curriculum design, LMS systems, and skill assessment tech.', '+13% YoY', 'graduation-cap'),
(11, 'Manufacturing & Heavy Engineering', 'Precision manufacturing, robotics, steel, metals, and industrial automation.', '+9% YoY', 'gears'),
(12, 'Biotechnology & Life Sciences', 'Genetic engineering, biopharmaceuticals, vaccines, and agricultural biotechnology.', '+17% YoY', 'dna'),
(13, 'Chemicals & Petrochemicals', 'Specialty chemicals, polymers, agrochemicals, and industrial process plants.', '+8% YoY', 'flask'),
(14, 'Logistics, Supply Chain & E-Commerce', 'Warehousing, automated sorting, freight forwarding, and last-mile delivery.', '+19% YoY', 'truck-fast'),
(15, 'Telecommunications & 5G', 'Telecom infrastructure, 5G wireless networks, optical fiber, and network security.', '+11% YoY', 'tower-broadcast'),
(16, 'Media, Journalism & Digital Content', 'Digital publications, broadcast journalism, video production, and PR management.', '+10% YoY', 'bullhorn'),
(17, 'Consulting & Professional Services', 'Strategy consulting, tax advisory, management consulting, and operations auditing.', '+14% YoY', 'briefcase'),
(18, 'Government, PSUs & Public Administration', 'Central & state departments, defense research, railways, and public sector undertakings.', 'Stable Govt Hiring', 'landmark'),
(19, 'Food Technology & Processing', 'Dairy processing, cold chain storage, food safety compliance, and beverage technology.', '+13% YoY', 'utensils'),
(20, 'Environmental Science & Sustainability', 'Pollution control, environmental impact assessment (EIA), carbon auditing, and waste management.', '+21% YoY', 'leaf'),
(21, 'Semiconductors & Electronics Manufacturing', 'Chip design, VLSI testing, PCB fabrication, and embedded IoT systems.', '+25% YoY', 'microchip'),
(22, 'Hospitality & Services', 'Hotel operations, event management, corporate facilities, and guest relations.', '+12% YoY', 'hotel');

-- Companies
INSERT IGNORE INTO companies (id, name, industry_id, company_type, website, careers_page_url, logo_url, headquarters, about, employee_count_range, hiring_status, verification_status, source_url) VALUES
(1, 'Tata Consultancy Services (TCS)', 1, 'MNC', 'https://www.tcs.com', 'https://www.tcs.com/careers', 'https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?w=120&auto=format&fit=crop&q=60', 'Mumbai, Maharashtra', 'TCS is a global leader in IT services, consulting, and business solutions with a worldwide presence.', '500,000+', 'Actively Hiring', 'DEMO', 'https://www.tcs.com/careers'),
(2, 'Infosys Limited', 1, 'MNC', 'https://www.infosys.com', 'https://www.infosys.com/careers', 'https://images.unsplash.com/photo-1497366216548-37526070297c?w=120&auto=format&fit=crop&q=60', 'Bengaluru, Karnataka', 'Infosys is a global leader in next-generation digital services and consulting helping clients navigate digital transformation.', '300,000+', 'Actively Hiring', 'DEMO', 'https://www.infosys.com/careers'),
(3, 'Larsen & Toubro (L&T)', 6, 'MNC', 'https://www.larsentoubro.com', 'https://www.larsentoubro.com/corporate/careers', 'https://images.unsplash.com/photo-1541888946425-d0fbb18615f3?w=120&auto=format&fit=crop&q=60', 'Mumbai, Maharashtra', 'L&T is an Indian multinational engaged in EPC projects, hi-tech manufacturing and engineering services.', '100,000+', 'Actively Hiring', 'DEMO', 'https://www.larsentoubro.com/careers'),
(4, 'Tata Motors Limited', 2, 'MNC', 'https://www.tatamotors.com', 'https://www.tatamotors.com/careers', 'https://images.unsplash.com/photo-1503376780353-7e6692767b70?w=120&auto=format&fit=crop&q=60', 'Pune, Maharashtra', 'A leading global automobile manufacturer of cars, utility vehicles, buses, trucks, and electric vehicles.', '80,000+', 'Actively Hiring', 'DEMO', 'https://www.tatamotors.com'),
(5, 'Dr. Reddy''s Laboratories', 3, 'MNC', 'https://www.drreddys.com', 'https://careers.drreddys.com', 'https://images.unsplash.com/photo-1532938911079-1b06ac7ceec7?w=120&auto=format&fit=crop&q=60', 'Hyderabad, Telangana', 'Dr. Reddys is an integrated global pharmaceutical company offering APIs, generics, biosimilars, and formulations.', '25,000+', 'Actively Hiring', 'DEMO', 'https://careers.drreddys.com'),
(6, 'Sun Pharmaceutical Industries', 3, 'MNC', 'https://www.sunpharma.com', 'https://www.sunpharma.com/careers', 'https://images.unsplash.com/photo-1584308666744-24d5c474f2ae?w=120&auto=format&fit=crop&q=60', 'Mumbai, Maharashtra', 'Sun Pharma is the fourth largest specialty generic pharmaceutical company in the world.', '38,000+', 'Actively Hiring', 'DEMO', 'https://www.sunpharma.com'),
(7, 'ITC Agri Business Division', 4, 'Private', 'https://www.itcportal.com', 'https://www.itcportal.com/careers', 'https://images.unsplash.com/photo-1500937386664-56d1dfef3854?w=120&auto=format&fit=crop&q=60', 'Hyderabad, Telangana', 'ITC Agri Business is one of Indias largest agricultural exporters, pioneering the e-Choupal rural initiative.', '30,000+', 'Actively Hiring', 'DEMO', 'https://www.itcportal.com'),
(8, 'Bayer CropScience India', 4, 'MNC', 'https://www.bayer.in', 'https://career.bayer.in', 'https://images.unsplash.com/photo-1523348837708-15d4a09cfac2?w=120&auto=format&fit=crop&q=60', 'Thane, Maharashtra', 'Global enterprise with core competencies in Life Science fields of healthcare and sustainable agriculture.', '15,000+', 'Actively Hiring', 'DEMO', 'https://career.bayer.in'),
(9, 'HDFC Bank Limited', 5, 'Private', 'https://www.hdfcbank.com', 'https://www.hdfcbank.com/careers', 'https://images.unsplash.com/photo-1554224155-8d04cb21cd6c?w=120&auto=format&fit=crop&q=60', 'Mumbai, Maharashtra', 'India’s largest private sector bank providing retail banking, wholesale banking, and digital financial products.', '170,000+', 'Actively Hiring', 'DEMO', 'https://www.hdfcbank.com'),
(10, 'Deloitte India', 17, 'MNC', 'https://www2.deloitte.com/in', 'https://jobs2.deloitte.com', 'https://images.unsplash.com/photo-1454165804606-c3d57bc86b40?w=120&auto=format&fit=crop&q=60', 'Hyderabad, Telangana', 'Deloitte provides audit & assurance, consulting, financial advisory, risk advisory, and tax services.', '100,000+', 'Actively Hiring', 'DEMO', 'https://jobs2.deloitte.com'),
(11, 'Bharat Electronics Limited (BEL)', 18, 'PSU', 'https://www.bel-india.in', 'https://www.bel-india.in/careers', 'https://images.unsplash.com/photo-1507679799987-c73779587ccf?w=120&auto=format&fit=crop&q=60', 'Bengaluru, Karnataka', 'A Navratna PSU under Ministry of Defence manufacturing state-of-the-art electronic equipment for armed forces.', '9,500+', 'Exam Notifications Active', 'DEMO', 'https://www.bel-india.in'),
(12, 'ISRO Satellite Centre (URSC)', 18, 'Public / Government', 'https://www.isro.gov.in', 'https://www.isro.gov.in/Careers.html', 'https://images.unsplash.com/photo-1517976487502-5f65342a7337?w=120&auto=format&fit=crop&q=60', 'Bengaluru, Karnataka', 'Lead centre of ISRO for building satellites and developing associated satellite technologies for India.', '17,000+', 'Govt Exam / ICRB', 'DEMO', 'https://www.isro.gov.in'),
(13, 'Apollo Hospitals Group', 3, 'Private', 'https://www.apollohospitals.com', 'https://careers.apollohospitals.com', 'https://images.unsplash.com/photo-1519494026892-80bbd2d6fd0d?w=120&auto=format&fit=crop&q=60', 'Chennai, Tamil Nadu', 'Asia’s leading integrated healthcare services provider with hospitals, pharmacies, clinics, and diagnostic centres.', '70,000+', 'Actively Hiring', 'DEMO', 'https://careers.apollohospitals.com'),
(14, 'Mahindra & Mahindra', 2, 'MNC', 'https://www.mahindra.com', 'https://jobs.mahindra.com', 'https://images.unsplash.com/photo-1563720223185-11003d516935?w=120&auto=format&fit=crop&q=60', 'Mumbai, Maharashtra', 'Global leader in farm equipment, utility vehicles, information technology, and financial services.', '260,000+', 'Actively Hiring', 'DEMO', 'https://jobs.mahindra.com'),
(15, 'Tech Mahindra', 1, 'MNC', 'https://www.techmahindra.com', 'https://careers.techmahindra.com', 'https://images.unsplash.com/photo-1516321318423-f06f85e504b3?w=120&auto=format&fit=crop&q=60', 'Pune, Maharashtra', 'Digital transformation, consulting, and business re-engineering services provider.', '145,000+', 'Actively Hiring', 'DEMO', 'https://careers.techmahindra.com'),
(16, 'Wipro Limited', 1, 'MNC', 'https://www.wipro.com', 'https://careers.wipro.com', 'https://images.unsplash.com/photo-1451187580459-43490279c0fa?w=120&auto=format&fit=crop&q=60', 'Bengaluru, Karnataka', 'Leading technology services and consulting company focused on building innovative solutions.', '240,000+', 'Actively Hiring', 'DEMO', 'https://careers.wipro.com'),
(17, 'Biocon Limited', 12, 'MNC', 'https://www.biocon.com', 'https://www.biocon.com/careers', 'https://images.unsplash.com/photo-1532187863486-abf9dbad1b69?w=120&auto=format&fit=crop&q=60', 'Bengaluru, Karnataka', 'An innovation-led global biopharmaceuticals company committed to enhancing affordable access to complex therapies.', '16,000+', 'Actively Hiring', 'DEMO', 'https://www.biocon.com'),
(18, 'Godrej Agrovet Limited', 4, 'Private', 'https://www.godrejagrovet.com', 'https://www.godrejcareers.com', 'https://images.unsplash.com/photo-1625246333195-78d9c38ad449?w=120&auto=format&fit=crop&q=60', 'Mumbai, Maharashtra', 'A diversified, research and development focused agri-business company with leadership across animal feed and crops.', '5,000+', 'Actively Hiring', 'DEMO', 'https://www.godrejcareers.com'),
(19, 'Tata Steel Limited', 11, 'MNC', 'https://www.tatasteel.com', 'https://www.tatasteel.com/careers', 'https://images.unsplash.com/photo-1504917599217-d4dc5ebe6122?w=120&auto=format&fit=crop&q=60', 'Jamshedpur, Jharkhand', 'One of the world’s top steel manufacturers with annual crude steel capacity of 35 million tonnes.', '65,000+', 'Actively Hiring', 'DEMO', 'https://www.tatasteel.com'),
(20, 'Reliance Industries (Jio Platforms)', 1, 'Private', 'https://www.ril.com', 'https://careers.jio.com', 'https://images.unsplash.com/photo-1488590528505-98d2b5aba04b?w=120&auto=format&fit=crop&q=60', 'Navi Mumbai, Maharashtra', 'Indian multinational conglomerate with leading businesses in telecommunications, retail, petrochemicals, and tech.', '350,000+', 'Actively Hiring', 'DEMO', 'https://careers.jio.com'),
(21, 'State Bank of India (SBI)', 18, 'PSU', 'https://sbi.co.in', 'https://sbi.co.in/web/careers', 'https://images.unsplash.com/photo-1526304640581-d334cdbbf45e?w=120&auto=format&fit=crop&q=60', 'Mumbai, Maharashtra', 'India’s largest public sector bank with over 22,000 branches serving over 480 million customers.', '235,000+', 'Govt Exam / IBPS', 'DEMO', 'https://sbi.co.in/careers'),
(22, 'Zoho Corporation', 1, 'Private', 'https://www.zoho.com', 'https://www.zoho.com/careers', 'https://images.unsplash.com/photo-1460925895917-afdab827c52f?w=120&auto=format&fit=crop&q=60', 'Chennai, Tamil Nadu', 'A unique product software company creating enterprise SaaS tools with 100M+ users globally.', '15,000+', 'Actively Hiring', 'DEMO', 'https://www.zoho.com'),
(23, 'Swiggy', 14, 'Startup', 'https://www.swiggy.com', 'https://careers.swiggy.com', 'https://images.unsplash.com/photo-1526367790999-0150786686a2?w=120&auto=format&fit=crop&q=60', 'Bengaluru, Karnataka', 'Leading on-demand convenience platform connecting consumers with restaurants and quick commerce.', '6,000+', 'Actively Hiring', 'DEMO', 'https://careers.swiggy.com'),
(24, 'Zerodha', 5, 'Startup', 'https://zerodha.com', 'https://zerodha.com/careers', 'https://images.unsplash.com/photo-1611974789855-9c2a0a7236a3?w=120&auto=format&fit=crop&q=60', 'Bengaluru, Karnataka', 'India’s biggest stockbroker pioneering discount brokerage and modern financial technology architecture.', '1,200+', 'Actively Hiring', 'DEMO', 'https://zerodha.com'),
(25, 'Cipla Limited', 3, 'MNC', 'https://www.cipla.com', 'https://www.cipla.com/careers', 'https://images.unsplash.com/photo-1579684385127-1ef15d508118?w=120&auto=format&fit=crop&q=60', 'Mumbai, Maharashtra', 'Global pharmaceutical company dedicated to high quality, affordable medicines across respiratory and oncology.', '26,000+', 'Actively Hiring', 'DEMO', 'https://www.cipla.com'),
(26, 'Bharat Heavy Electricals (BHEL)', 18, 'PSU', 'https://www.bhel.com', 'https://careers.bhel.in', 'https://images.unsplash.com/photo-1513836279014-a89f7a76ae86?w=120&auto=format&fit=crop&q=60', 'New Delhi', 'India’s largest power generation equipment manufacturer and engineering enterprise.', '31,000+', 'GATE Based Hiring', 'DEMO', 'https://www.bhel.com'),
(27, 'Adani Green Energy', 8, 'Private', 'https://www.adanigreenenergy.com', 'https://www.adani.com/careers', 'https://images.unsplash.com/photo-1497435334941-8c899ee9e8e9?w=120&auto=format&fit=crop&q=60', 'Ahmedabad, Gujarat', 'One of the largest renewable energy companies in the world with massive solar and wind utility portfolios.', '4,000+', 'Actively Hiring', 'DEMO', 'https://www.adani.com'),
(28, 'Maruti Suzuki India', 2, 'MNC', 'https://www.marutisuzuki.com', 'https://www.marutisuzuki.com/corporate/careers', 'https://images.unsplash.com/photo-1552519507-da3b142c6e3d?w=120&auto=format&fit=crop&q=60', 'Gurugram, Haryana', 'The market leader in passenger cars in India, with world-class vehicle design and powertrain facilities.', '16,000+', 'Actively Hiring', 'DEMO', 'https://www.marutisuzuki.com'),
(29, 'Asian Paints Limited', 13, 'MNC', 'https://www.asianpaints.com', 'https://www.asianpaints.com/careers', 'https://images.unsplash.com/photo-1589939705384-5185137a7f0f?w=120&auto=format&fit=crop&q=60', 'Mumbai, Maharashtra', 'India’s leading paint and decor company with operations across 15 countries worldwide.', '8,000+', 'Actively Hiring', 'DEMO', 'https://www.asianpaints.com'),
(30, 'Ernst & Young (EY) India', 17, 'MNC', 'https://www.ey.com/en_in', 'https://www.ey.com/en_in/careers', 'https://images.unsplash.com/photo-1507679799987-c73779587ccf?w=120&auto=format&fit=crop&q=60', 'Gurugram, Haryana', 'Global leader in assurance, tax, transaction and advisory services with deep digital practice.', '60,000+', 'Actively Hiring', 'DEMO', 'https://www.ey.com'),
(31, 'Freshworks Inc.', 1, 'Startup', 'https://www.freshworks.com', 'https://www.freshworks.com/company/careers', 'https://images.unsplash.com/photo-1551836022-d5d88e9218df?w=120&auto=format&fit=crop&q=60', 'Chennai, Tamil Nadu', 'Cloud-based customer engagement software company making it fast and easy for businesses to delight customers.', '5,000+', 'Actively Hiring', 'DEMO', 'https://www.freshworks.com'),
(32, 'Serum Institute of India', 12, 'Private', 'https://www.seruminstitute.com', 'https://www.seruminstitute.com/careers.php', 'https://images.unsplash.com/photo-1584036561566-baf8f5f1b144?w=120&auto=format&fit=crop&q=60', 'Pune, Maharashtra', 'The world’s largest vaccine manufacturer by number of doses produced and sold globally.', '7,000+', 'Actively Hiring', 'DEMO', 'https://www.seruminstitute.com');

-- Skills
INSERT IGNORE INTO skills (id, name, category, difficulty_level, estimated_hours_to_learn, importance_weight) VALUES
(1, 'Java', 'Programming', 'Medium', 60, 1),
(2, 'Python', 'Programming', 'Beginner', 45, 1),
(3, 'SQL & Relational Databases', 'Database', 'Beginner', 35, 1),
(4, 'Data Structures & Algorithms (DSA)', 'Programming', 'Advanced', 100, 1),
(5, 'HTML5 & CSS3', 'Web Development', 'Beginner', 25, 0.8),
(6, 'JavaScript (ES6+)', 'Programming', 'Medium', 50, 1),
(7, 'React.js', 'Web Development', 'Medium', 50, 0.9),
(8, 'Node.js & Express', 'Backend Development', 'Medium', 45, 0.9),
(9, 'Git & GitHub Version Control', 'Tools', 'Beginner', 20, 0.9),
(10, 'Object-Oriented Programming (OOP)', 'Programming', 'Medium', 30, 1),
(11, 'Docker & Containerization', 'DevOps & Cloud', 'Medium', 40, 0.8),
(12, 'Linux / Unix CLI', 'Operating Systems', 'Beginner', 25, 0.8),
(13, 'Amazon Web Services (AWS)', 'Cloud Computing', 'Medium', 55, 0.9),
(14, 'RESTful API Design', 'Backend Development', 'Beginner', 25, 0.9),
(15, 'Computer Networks (TCP/IP)', 'Core CS', 'Medium', 40, 0.8),
(16, 'Operating Systems Fundamentals', 'Core CS', 'Medium', 40, 0.8),
(17, 'C / C++', 'Programming', 'Medium', 60, 0.9),
(18, 'Software Testing & QA (Manual & Selenium)', 'Testing', 'Beginner', 35, 0.8),
(19, 'Spring Boot Framework', 'Backend Development', 'Advanced', 60, 0.9),
(20, 'Kubernetes', 'DevOps & Cloud', 'Advanced', 60, 0.8),
(21, 'Power BI', 'Data Analytics', 'Beginner', 35, 0.9),
(22, 'Advanced Microsoft Excel & Pivot Tables', 'Data Analytics', 'Beginner', 25, 0.9),
(23, 'Tableau', 'Data Analytics', 'Beginner', 30, 0.8),
(24, 'Pandas & NumPy', 'Data Science', 'Medium', 40, 0.9),
(25, 'Machine Learning (Scikit-Learn)', 'Data Science', 'Advanced', 80, 0.9),
(26, 'Statistical Data Analysis', 'Data Science', 'Medium', 45, 0.9),
(27, 'AutoCAD 2D/3D', 'Core Engineering', 'Beginner', 40, 1),
(28, 'SolidWorks 3D CAD', 'Core Engineering', 'Medium', 50, 1),
(29, 'CATIA V5', 'Core Engineering', 'Advanced', 60, 0.9),
(30, 'ANSYS FEA & CFD Simulation', 'Core Engineering', 'Advanced', 70, 0.9),
(31, 'Geometric Dimensioning & Tolerancing (GD&T)', 'Core Engineering', 'Medium', 30, 0.8),
(32, 'CNC Machine Programming', 'Manufacturing', 'Medium', 40, 0.8),
(33, 'Thermodynamics & Heat Transfer', 'Core Engineering', 'Medium', 45, 0.8),
(34, 'HVAC Design & Duct Sizing', 'Core Engineering', 'Medium', 45, 0.9),
(35, 'Lean Manufacturing & 5S Principles', 'Industrial', 'Beginner', 20, 0.8),
(36, 'Electric Vehicle (EV) Powertrain & Battery Tech', 'Automotive', 'Medium', 50, 0.9),
(37, 'STAAD.Pro Structural Analysis', 'Civil Engineering', 'Medium', 45, 0.9),
(38, 'Revit BIM Architecture', 'Civil Engineering', 'Medium', 50, 0.9),
(39, 'Total Station & Modern Surveying', 'Civil Engineering', 'Beginner', 30, 0.8),
(40, 'Quantity Surveying & Estimation', 'Civil Engineering', 'Medium', 35, 0.9),
(41, 'Concrete Mix Design & Quality Control (IS 456)', 'Civil Engineering', 'Medium', 30, 0.8),
(42, 'Primavera P6 & MS Project Scheduling', 'Project Management', 'Medium', 40, 0.8),
(43, 'Embedded C & Microcontrollers (ARM / Arduino)', 'Electronics', 'Medium', 50, 0.9),
(44, 'MATLAB & Simulink', 'Engineering Tools', 'Medium', 45, 0.8),
(45, 'PLC Programming & SCADA', 'Automation', 'Medium', 45, 0.9),
(46, 'Verilog HDL & FPGA Design', 'VLSI', 'Advanced', 70, 0.9),
(47, 'PCB Layout Design (Altium / KiCAD)', 'Electronics', 'Medium', 40, 0.8),
(48, 'Power Systems & Switchgear Protection', 'Electrical', 'Medium', 40, 0.8),
(49, 'Agronomy Field Operations & Crop Scouting', 'Agriculture', 'Beginner', 35, 1),
(50, 'Soil Chemistry & Nutrient Management', 'Agriculture', 'Medium', 30, 0.9),
(51, 'Integrated Pest Management (IPM)', 'Agriculture', 'Medium', 30, 0.9),
(52, 'Drip Irrigation & Fertigation Design', 'Agriculture', 'Beginner', 25, 0.8),
(53, 'Agri Commodity Trading & e-NAM Operations', 'Agribusiness', 'Medium', 30, 0.8),
(54, 'Food Safety & HACCP / FSSAI Regulations', 'Food Tech', 'Medium', 35, 1),
(55, 'Food Processing & Preservation Techniques', 'Food Tech', 'Medium', 40, 0.9),
(56, 'Clinical Patient Assessment & History Taking', 'Medical', 'Advanced', 80, 1),
(57, 'Pharmacovigilance & Drug Safety Monitoring', 'Pharma', 'Medium', 45, 1),
(58, 'Good Clinical Practice (GCP) Guidelines', 'Pharma & Clinical', 'Beginner', 25, 0.9),
(59, 'Medical Terminology & ICD-10 Coding', 'Healthcare', 'Beginner', 30, 0.8),
(60, 'Hospital Information Systems (HIS) Management', 'Healthcare', 'Beginner', 25, 0.8),
(61, 'High-Performance Liquid Chromatography (HPLC)', 'Pharma Lab', 'Medium', 45, 0.9),
(62, 'Sterile Compounding & Drug Formulation', 'Pharma', 'Medium', 40, 0.8),
(63, 'Emergency Life Support (BLS / ACLS)', 'Medical & Nursing', 'Beginner', 20, 1),
(64, 'Post-Surgical Nursing Care', 'Nursing', 'Medium', 40, 0.9),
(65, 'Rehabilitation & Exercise Therapy', 'Physiotherapy', 'Medium', 50, 0.9),
(66, 'Financial Modeling & Valuation', 'Finance', 'Advanced', 60, 0.9),
(67, 'TallyPrime & ERP Accounting', 'Accounting', 'Beginner', 30, 0.9),
(68, 'Goods and Services Tax (GST) Filing & Returns', 'Taxation', 'Medium', 35, 0.9),
(69, 'Corporate Financial Statements Analysis', 'Finance', 'Medium', 40, 0.9),
(70, 'Auditing Standards & Internal Controls', 'Auditing', 'Medium', 40, 0.8),
(71, 'Digital Marketing & Performance SEO', 'Marketing', 'Beginner', 35, 0.9),
(72, 'Google Ads & Social Media Advertising', 'Marketing', 'Beginner', 30, 0.8),
(73, 'Talent Acquisition & Technical Recruitment', 'HR', 'Beginner', 25, 0.8),
(74, 'HR Payroll Systems & Labor Laws', 'HR', 'Medium', 35, 0.8),
(75, 'B2B Sales & Pipeline Negotiation', 'Sales', 'Beginner', 30, 0.8),
(76, 'Content Writing & Copywriting', 'Communications', 'Beginner', 25, 0.9),
(77, 'Econometric Modeling (STATA / R)', 'Economics', 'Advanced', 60, 0.9),
(78, 'Cognitive Behavioral Counseling Fundamentals', 'Psychology', 'Medium', 50, 0.9),
(79, 'Investigative Journalism & Fact Checking', 'Journalism', 'Medium', 40, 0.9),
(80, 'Social Media Strategy & PR Outreach', 'Communications', 'Beginner', 25, 0.8),
(81, 'Quantitative Aptitude (Percentages, Ratio, P&L)', 'Aptitude', 'Beginner', 35, 1),
(82, 'Logical Reasoning & Data Interpretation', 'Aptitude', 'Beginner', 30, 1),
(83, 'Verbal Ability & Reading Comprehension', 'Aptitude', 'Beginner', 25, 1),
(84, 'Professional HR Communication & Storytelling', 'Soft Skill', 'Beginner', 20, 1),
(85, 'Problem Solving & Critical Thinking', 'Soft Skill', 'Beginner', 25, 1),
(86, 'Team Collaboration & Agile/Scrum', 'Process', 'Beginner', 15, 0.8),
(87, 'Cybersecurity & Ethical Hacking Basics', 'Security', 'Medium', 55, 0.9),
(88, 'Network Penetration Testing (Wireshark / Nmap)', 'Security', 'Advanced', 60, 0.8),
(89, 'Cloud Security (IAM, VPC, Encryption)', 'Security', 'Medium', 45, 0.8),
(90, 'Flutter & Dart Mobile App Development', 'Mobile App', 'Medium', 50, 0.9),
(91, 'Android Native (Kotlin)', 'Mobile App', 'Medium', 55, 0.8),
(92, 'iOS Development (Swift)', 'Mobile App', 'Medium', 60, 0.8),
(93, 'GraphQL API', 'Backend Development', 'Medium', 25, 0.7),
(94, 'MongoDB & NoSQL', 'Database', 'Beginner', 30, 0.8),
(95, 'Redis Caching', 'Database', 'Beginner', 20, 0.7),
(96, 'Apache Kafka / Message Queues', 'Backend Development', 'Advanced', 45, 0.8),
(97, 'CI/CD Pipelines (GitHub Actions / Jenkins)', 'DevOps & Cloud', 'Medium', 35, 0.8),
(98, 'Terraform Infrastructure as Code', 'DevOps & Cloud', 'Medium', 40, 0.8),
(99, 'Natural Language Processing (NLP)', 'Data Science', 'Advanced', 65, 0.8),
(100, 'Computer Vision (OpenCV)', 'Data Science', 'Advanced', 65, 0.8),
(101, 'Deep Learning (PyTorch / TensorFlow)', 'Data Science', 'Advanced', 90, 0.9),
(102, 'Site Safety Auditing (OSHA / Factory Act)', 'Safety', 'Beginner', 25, 0.8),
(103, 'Six Sigma DMAIC Methodology', 'Quality', 'Medium', 40, 0.8),
(104, 'Medical Device Calibration', 'Biomedical', 'Medium', 40, 0.8),
(105, 'Cell Culture & PCR Techniques', 'Biotechnology', 'Medium', 50, 0.9);

-- Job Roles
INSERT IGNORE INTO job_roles (id, title, category, industry_id, overview, daily_responsibilities, avg_fresher_salary, avg_mid_salary, growth_outlook, remote_feasibility, verification_status, source_url) VALUES
(1, 'Software Developer', 'Engineering', 1, 'Designs, develops, tests, and maintains software applications and scalable systems.', 'Writing clean code, designing database schemas, collaborating with product managers, debugging production issues, code reviews.', '₹4.5 - ₹9 LPA', '₹12 - ₹24 LPA', 'High Demand (+22% YoY)', 'High', 'DEMO', 'https://nasscom.in'),
(2, 'Data Analyst', 'Engineering', 1, 'Inspects, transforms, and models data to discover useful information and support business decision-making.', 'Querying databases with SQL, building interactive dashboards in Power BI/Tableau, analyzing business metrics, preparing reports.', '₹4.0 - ₹8 LPA', '₹10 - ₹18 LPA', 'Very High (+28% YoY)', 'High', 'DEMO', 'https://nasscom.in'),
(3, 'Quality Assurance (QA) Engineer', 'Engineering', 1, 'Ensures software quality through automated and manual testing, test suites, and defect tracking.', 'Writing test scenarios, building automation suites using Selenium/Cypress, conducting regression tests, logging bugs.', '₹3.8 - ₹6.5 LPA', '₹8 - ₹16 LPA', 'Steady (+15% YoY)', 'High', 'DEMO', 'https://nasscom.in'),
(4, 'Full Stack Web Developer', 'Engineering', 1, 'Builds both user-facing web interfaces and backend server architectures.', 'Developing React components, creating REST APIs with Node.js/Python, database indexing, deploying cloud apps.', '₹4.5 - ₹10 LPA', '₹14 - ₹26 LPA', 'Very High (+25% YoY)', 'High', 'DEMO', 'https://nasscom.in'),
(5, 'Cloud & DevOps Engineer', 'Engineering', 1, 'Manages cloud infrastructure, CI/CD automation pipelines, security, and container orchestration.', 'Configuring Docker containers, managing AWS/Azure clusters, automating deployments, monitoring uptime.', '₹5.0 - ₹11 LPA', '₹15 - ₹30 LPA', 'Exceptional (+30% YoY)', 'High', 'DEMO', 'https://nasscom.in'),
(6, 'Cybersecurity Analyst', 'Engineering', 1, 'Protects systems, networks, and data against cyber threats, vulnerabilities, and unauthorized access.', 'Security monitoring, vulnerability assessments, penetration testing, configuring firewalls, incident response.', '₹4.8 - ₹9.5 LPA', '₹12 - ₹25 LPA', 'Very High (+27% YoY)', 'Moderate', 'DEMO', 'https://nasscom.in'),
(7, 'Mobile Application Developer (Flutter/Android)', 'Engineering', 1, 'Develops mobile apps for Android and iOS using cross-platform and native technologies.', 'Building UI screens, integrating REST APIs, offline data caching, optimizing memory and battery consumption.', '₹4.2 - ₹8.5 LPA', '₹11 - ₹22 LPA', 'High (+20% YoY)', 'High', 'DEMO', 'https://nasscom.in'),
(8, 'Machine Learning Engineer', 'Engineering', 1, 'Builds predictive algorithms and deep learning models to solve complex real-world data problems.', 'Data preprocessing, model training, hyperparameter tuning, model deployment as REST services.', '₹6.0 - ₹14 LPA', '₹18 - ₹36 LPA', 'Explosive (+35% YoY)', 'High', 'DEMO', 'https://nasscom.in'),
(9, 'Mechanical Design Engineer (CAD)', 'Engineering', 11, 'Develops 3D CAD models, manufacturing blueprints, and mechanical components for machinery and vehicles.', 'Creating SolidWorks/CATIA models, applying GD&T tolerancing, validating design for manufacturing (DFM).', '₹3.5 - ₹6.5 LPA', '₹8 - ₹16 LPA', 'Steady (+12% YoY)', 'Low', 'DEMO', 'https://www.siam.in'),
(10, 'Automotive EV Systems Engineer', 'Engineering', 2, 'Designs electric vehicle components, battery management systems (BMS), and powertrain integration.', 'Battery thermal modeling, motor controller testing, schematic design, electric drive testing.', '₹4.5 - ₹8.5 LPA', '₹12 - ₹22 LPA', 'High Demand (+28% YoY)', 'Low', 'DEMO', 'https://www.siam.in'),
(11, 'Production & Manufacturing Engineer', 'Engineering', 11, 'Supervises factory production lines, CNC machining, process optimization, and assembly efficiency.', 'Shift production management, machine maintenance scheduling, reducing cycle time, 5S implementation.', '₹3.2 - ₹5.5 LPA', '₹7 - ₹14 LPA', 'Moderate (+10% YoY)', 'On-Site Required', 'DEMO', 'https://cii.in'),
(12, 'HVAC Project Engineer', 'Engineering', 6, 'Plans and oversees heating, ventilation, and air conditioning systems for commercial complexes and data centers.', 'Heat load calculations, duct routing, chiller plant sizing, on-site installation supervision.', '₹3.6 - ₹6.0 LPA', '₹8 - ₹15 LPA', 'High (+16% YoY)', 'Low', 'DEMO', 'https://ishrae.in'),
(13, 'Quality Control (QC) & Inspection Engineer', 'Engineering', 11, 'Ensures manufactured components meet dimensional, metallurgical, and safety compliance specifications.', 'CMM inspection, non-destructive testing (NDT), root cause analysis of defects, ISO audits.', '₹3.0 - ₹5.2 LPA', '₹6.5 - ₹13 LPA', 'Stable (+9% YoY)', 'On-Site Required', 'DEMO', 'https://cii.in'),
(14, 'Civil Site Engineer', 'Engineering', 6, 'Oversees day-to-day operations on construction projects, supervising contractors and structural execution.', 'Reading architectural blueprints, bar bending schedule verification, concrete cube testing, material tracking.', '₹3.2 - ₹5.5 LPA', '₹7 - ₹14 LPA', 'Steady (+11% YoY)', 'On-Site Required', 'DEMO', 'https://nbmcw.com'),
(15, 'Structural Design Engineer', 'Engineering', 6, 'Calculates loads, stability, and stress analysis of civil structures using STAAD.Pro and ETABS.', 'Structural design calculations, seismic load analysis, reinforcement detailing, drawing preparation.', '₹3.8 - ₹7.0 LPA', '₹9 - ₹18 LPA', 'High (+14% YoY)', 'Moderate', 'DEMO', 'https://nbmcw.com'),
(16, 'BIM Modeler & Estimation Engineer', 'Engineering', 6, 'Creates Building Information Models (BIM) using Revit and calculates bills of quantities (BOQ).', '3D structural modeling, clash detection, quantity take-off, cost estimation for tenders.', '₹3.5 - ₹6.2 LPA', '₹8 - ₹15 LPA', 'High Demand (+20% YoY)', 'Moderate', 'DEMO', 'https://nbmcw.com'),
(17, 'Embedded Systems Engineer', 'Engineering', 21, 'Programs microcontrollers, firmware, and IoT edge hardware in C/C++.', 'Writing peripheral drivers, debugging hardware with oscilloscopes, communication protocols (I2C, SPI, CAN).', '₹4.5 - ₹9.0 LPA', '₹12 - ₹24 LPA', 'High Demand (+24% YoY)', 'Low', 'DEMO', 'https://iesa.net'),
(18, 'VLSI Design / Verification Engineer', 'Engineering', 21, 'Designs and verifies microchips, ASICs, and FPGA circuits using Verilog/SystemVerilog.', 'RTL coding, writing UVM testbenches, timing closure, logic synthesis, circuit simulation.', '₹6.0 - ₹15.0 LPA', '₹18 - ₹35 LPA', 'Very High (+26% YoY)', 'Moderate', 'DEMO', 'https://iesa.net'),
(19, 'PLC Automation & SCADA Engineer', 'Engineering', 11, 'Automates industrial production plants using PLC controllers, HMI interfaces, and SCADA monitoring.', 'Ladder logic programming, sensor wiring, commissioning industrial drives, troubleshooting line stoppages.', '₹3.6 - ₹6.5 LPA', '₹8 - ₹16 LPA', 'Steady (+14% YoY)', 'Low', 'DEMO', 'https://cii.in'),
(20, 'Agricultural Field Officer (AFO)', 'Agriculture', 5, 'Provides agri-finance loans, evaluates crop yields, and advises farmers on crop management.', 'Field verification of crops, farmer loan disbursement, assessing weather risks, banking documentation.', '₹4.5 - ₹8.0 LPA', '₹9 - ₹16 LPA', 'Stable Banking Hiring', 'On-Site Required', 'DEMO', 'https://ibps.in'),
(21, 'Agronomist & Precision Farming Specialist', 'Agriculture', 4, 'Advises agri-companies and farmers on soil fertility, seed varieties, drone scouting, and optimal yield.', 'Conducting soil test diagnostics, formulating fertilizer regimens, crop trial monitoring, farmer training.', '₹3.8 - ₹6.5 LPA', '₹8 - ₹15 LPA', 'High Demand (+21% YoY)', 'Low', 'DEMO', 'https://icar.org.in'),
(22, 'Food Quality Assurance (QA) Analyst', 'Agriculture', 19, 'Ensures food products comply with FSSAI hygiene standards, shelf life limits, and packaging integrity.', 'Microbiological testing, moisture content analysis, inspecting processing lines, auditing HACCP protocols.', '₹3.5 - ₹5.8 LPA', '₹7 - ₹13 LPA', 'Steady (+15% YoY)', 'On-Site Required', 'DEMO', 'https://fssai.gov.in'),
(23, 'Medical Officer / Resident Physician', 'Medical & Healthcare', 3, 'Conducts patient examinations, diagnoses illnesses, prescribes medications, and manages hospital emergency care.', 'Clinical rounds, outpatient consultations, interpreting lab reports, emergency resuscitation, surgical assistance.', '₹7.5 - ₹14.0 LPA', '₹15 - ₹30 LPA', 'Very High (+20% YoY)', 'On-Site Required', 'DEMO', 'https://nmc.org.in'),
(24, 'Clinical Research Associate (CRA)', 'Medical & Healthcare', 3, 'Monitors clinical trials of new pharmaceuticals to ensure ethical compliance and GCP data accuracy.', 'Site initiation visits, source document verification, adverse event reporting, trial audit coordination.', '₹4.0 - ₹7.5 LPA', '₹9 - ₹18 LPA', 'High Demand (+18% YoY)', 'Moderate', 'DEMO', 'https://cdsco.gov.in'),
(25, 'Pharmacovigilance (PV) Scientist', 'Medical & Healthcare', 3, 'Monitors, collects, and evaluates adverse drug reactions (ADR) to safeguard public health and medication safety.', 'Processing individual case safety reports (ICSR), narrative writing, MedDRA coding, signal detection.', '₹3.8 - ₹6.8 LPA', '₹8 - ₹16 LPA', 'High (+17% YoY)', 'High', 'DEMO', 'https://cdsco.gov.in'),
(26, 'Hospital Operations Executive', 'Medical & Healthcare', 3, 'Manages hospital facility workflows, patient admission logistics, billing cycles, and accreditation standards (NABH).', 'Bed occupancy optimization, department coordination, managing patient feedback, vendor contracts.', '₹3.6 - ₹6.0 LPA', '₹7.5 - ₹15 LPA', 'High (+16% YoY)', 'Low', 'DEMO', 'https://nabh.co'),
(27, 'Financial Analyst', 'Business', 5, 'Builds financial models, analyzes balance sheets, forecasts cash flows, and evaluates investment options.', 'Variance analysis, DCF valuation models, quarterly earning reports, financial dashboard maintenance.', '₹4.5 - ₹9.0 LPA', '₹11 - ₹22 LPA', 'High (+15% YoY)', 'Moderate', 'DEMO', 'https://icai.org'),
(28, 'Corporate Tax & GST Associate', 'Business', 17, 'Calculates corporate tax obligations, files monthly GST returns, and assists with statutory audits.', 'GST reconciliations, input tax credit audits, tax computation sheets, responding to scrutiny notices.', '₹3.8 - ₹6.5 LPA', '₹8 - ₹15 LPA', 'Steady (+12% YoY)', 'Moderate', 'DEMO', 'https://icai.org'),
(29, 'Digital Marketing & Growth Specialist', 'Business', 1, 'Drives user acquisition, organic search rankings, conversion funnels, and paid advertising campaigns.', 'Managing Google & Meta ad budgets, SEO keyword audits, A/B testing landing pages, conversion analytics.', '₹3.8 - ₹7.0 LPA', '₹9 - ₹18 LPA', 'High Demand (+22% YoY)', 'High', 'DEMO', 'https://iamai.in'),
(30, 'Human Resources (HR) Talent Partner', 'Business', 17, 'Manages candidate sourcing, interviews, onboarding, compensation structures, and employee engagement.', 'Screening profiles, organizing technical interview rounds, salary benchmarking, managing employee queries.', '₹3.5 - ₹6.2 LPA', '₹7.5 - ₹15 LPA', 'Steady (+11% YoY)', 'Moderate', 'DEMO', 'https://shrm.org');

-- Qualification to Job Roles
INSERT IGNORE INTO qualification_job_roles (qualification_id, specialization_id, job_role_id, suitability_level, notes) VALUES
(1, 1, 1, 'Direct Match', 'Core computer science degree with direct alignment in programming and software engineering.'),
(1, 1, 2, 'High Alignment', 'Strong quantitative and database foundation translates seamlessly to Data Analytics.'),
(1, 1, 3, 'Direct Match', 'Excellent starting ground for QA Automation, test design, and continuous integration.'),
(1, 1, 4, 'Direct Match', 'Natural trajectory for full stack web development with client-server skills.'),
(1, 1, 5, 'High Alignment', 'DevOps & Cloud architecture for engineers with solid OS and networking fundamentals.'),
(1, 1, 6, 'High Alignment', 'Cybersecurity path leveraging networking, cryptography, and operating systems knowledge.'),
(1, 1, 8, 'Direct Match', 'AI/ML Engineering with algorithms, linear algebra, and Python.'),
(1, 5, 9, 'Direct Match', 'Traditional Mechanical Design in CAD/CAM, modeling machinery and products.'),
(1, 5, 10, 'High Alignment', 'Emerging EV sector: Battery packaging, motor thermal cooling, and chassis dynamics.'),
(1, 5, 11, 'Direct Match', 'Factory shop floor management, production engineering, and lean operations.'),
(1, 5, 12, 'Direct Match', 'Building services, industrial chiller plants, and HVAC design.'),
(1, 5, 13, 'Direct Match', 'Quality control, NDT inspection, and vendor quality management.'),
(1, 5, 2, 'Transition Path', 'Popular transition path: Mechanical engineers with SQL and Power BI enter supply chain / industrial data analytics.'),
(1, 5, 1, 'Transition Path', 'Software development transition: Learn Java/Python + DSA to access IT MNC software careers.'),
(1, 6, 14, 'Direct Match', 'Construction site execution, contractor supervision, and quality checks.'),
(1, 6, 15, 'Direct Match', 'Structural engineering: Design multi-story buildings, bridges, and foundation loads.'),
(1, 6, 16, 'High Alignment', 'BIM modeling in Revit and techno-commercial estimation for infrastructure.'),
(1, 6, 2, 'Transition Path', 'Urban infrastructure analytics, smart city data analysis, and GIS systems.'),
(1, 3, 17, 'Direct Match', 'Firmware, microcontroller development, and automotive embedded systems.'),
(1, 3, 18, 'Direct Match', 'VLSI chip design, digital synthesis, and verification testbenches.'),
(1, 3, 1, 'High Alignment', 'Transition to software development with strong C++ and algorithms proficiency.'),
(1, 4, 19, 'Direct Match', 'Industrial automation, PLC logic, and power grid automation.'),
(3, 16, 20, 'Direct Match', 'Banking specialist officer: Agriculture Field Officer (AFO) in nationalized banks.'),
(3, 16, 21, 'Direct Match', 'Precision farming agronomist with seed, fertilizer, and crop MNCs.'),
(12, 16, 22, 'Direct Match', 'Food quality assurance in FMCG, dairy, and food processing plants.'),
(2, 13, 23, 'Direct Match', 'Hospital clinical practice, medical officer, and residency programs.'),
(4, 20, 24, 'Direct Match', 'Clinical trials monitoring with CROs and pharmaceutical research centers.'),
(4, 20, 25, 'Direct Match', 'Pharmacovigilance scientist analyzing drug adverse reactions for global regulators.'),
(2, 15, 26, 'High Alignment', 'Hospital administration, NABH accreditation, and clinical operations leadership.'),
(5, 22, 27, 'Direct Match', 'Corporate financial analysis, valuation, and capital allocation.'),
(5, 22, 28, 'Direct Match', 'Taxation, statutory GST compliance, and audit assistance.'),
(6, 24, 29, 'Direct Match', 'Brand marketing, digital advertising, and e-commerce growth.'),
(6, 25, 30, 'Direct Match', 'HR talent acquisition, organizational culture, and people operations.'),
(6, 26, 2, 'Direct Match', 'Business analytics: bridging business KPIs with SQL and BI dashboards.'),
(9, 33, 11, 'Direct Match', 'Production supervisor, CNC operator, and maintenance technician in manufacturing.'),
(9, 33, 9, 'High Alignment', 'Junior CAD drafter producing fabrication drawings in AutoCAD.'),
(9, 34, 14, 'Direct Match', 'Junior site engineer, surveying technician, and material quality tester.');

-- Jobs (100+ listings)
INSERT IGNORE INTO jobs (id, title, company_id, job_role_id, industry_id, job_type, sector, workplace_type, location, experience_required, is_fresher_friendly, salary_range, description, responsibilities, eligibility_criteria, selection_process, application_url, deadline, posted_date, status, verification_status, source_name, source_url) VALUES
(1, 'Graduate Software Engineer', 2, 1, 1, 'Full-Time', 'Private', 'Hybrid', 'Bengaluru, India', 'Fresher (0-1 Year)', 1, '₹4.5 - ₹7.0 LPA', 'Exciting opportunity for motivated candidates to join our world-class team as Graduate Software Engineer. You will undergo rigorous technical training and participate in impactful real-world projects. DEMO DATA – Replace with verified official information before production use.', '• Participate in project deliverables and engineering sprints
• Collaborate with cross-functional domain teams
• Adhere to quality assurance guidelines and client SLAs
• Continuously enhance technical capabilities through internal certifications', '• Appropriate Degree (B.Tech / B.Sc / B.Com / MBBS / Pharmacy / Agriculture / Diploma)
• Minimum 60% or 6.0 CGPA throughout academic career
• Strong communication and conceptual problem solving skills
• No active backlogs at time of joining', 'Round 1: Online Aptitude & Domain Assessment
Round 2: Technical Evaluation / Coding Round
Round 3: Technical Interview with Hiring Panel
Round 4: HR & Fitment Discussion', 'https://careerpath.demo/apply/job-1', '2026-11-02', '2026-10-01', 'ACTIVE', 'DEMO', 'CareerPath Demo Curated Data', 'https://careerpath.demo'),
(2, 'Associate Systems Engineer', 3, 1, 1, 'Full-Time', 'Private', 'Hybrid', 'Hyderabad, India', 'Fresher', 1, '₹4.0 - ₹6.5 LPA', 'Exciting opportunity for motivated candidates to join our world-class team as Associate Systems Engineer. You will undergo rigorous technical training and participate in impactful real-world projects. DEMO DATA – Replace with verified official information before production use.', '• Participate in project deliverables and engineering sprints
• Collaborate with cross-functional domain teams
• Adhere to quality assurance guidelines and client SLAs
• Continuously enhance technical capabilities through internal certifications', '• Appropriate Degree (B.Tech / B.Sc / B.Com / MBBS / Pharmacy / Agriculture / Diploma)
• Minimum 60% or 6.0 CGPA throughout academic career
• Strong communication and conceptual problem solving skills
• No active backlogs at time of joining', 'Round 1: Online Aptitude & Domain Assessment
Round 2: Technical Evaluation / Coding Round
Round 3: Technical Interview with Hiring Panel
Round 4: HR & Fitment Discussion', 'https://careerpath.demo/apply/job-2', '2026-11-03', '2026-09-30', 'ACTIVE', 'DEMO', 'CareerPath Demo Curated Data', 'https://careerpath.demo'),
(3, 'Junior Data Analyst', 23, 2, 1, 'Full-Time', 'Private', 'Remote', 'Pune, India', 'Fresher to 1 Year', 1, '₹5.0 - ₹8.0 LPA', 'Exciting opportunity for motivated candidates to join our world-class team as Junior Data Analyst. You will undergo rigorous technical training and participate in impactful real-world projects. DEMO DATA – Replace with verified official information before production use.', '• Participate in project deliverables and engineering sprints
• Collaborate with cross-functional domain teams
• Adhere to quality assurance guidelines and client SLAs
• Continuously enhance technical capabilities through internal certifications', '• Appropriate Degree (B.Tech / B.Sc / B.Com / MBBS / Pharmacy / Agriculture / Diploma)
• Minimum 60% or 6.0 CGPA throughout academic career
• Strong communication and conceptual problem solving skills
• No active backlogs at time of joining', 'Round 1: Online Aptitude & Domain Assessment
Round 2: Technical Evaluation / Coding Round
Round 3: Technical Interview with Hiring Panel
Round 4: HR & Fitment Discussion', 'https://careerpath.demo/apply/job-3', '2026-11-04', '2026-09-29', 'ACTIVE', 'DEMO', 'CareerPath Demo Curated Data', 'https://careerpath.demo'),
(4, 'Business Intelligence Analyst', 10, 2, 5, 'Full-Time', 'Private', 'Hybrid', 'Mumbai, India', 'Fresher to 2 Years', 1, '₹5.5 - ₹9.0 LPA', 'Exciting opportunity for motivated candidates to join our world-class team as Business Intelligence Analyst. You will undergo rigorous technical training and participate in impactful real-world projects. DEMO DATA – Replace with verified official information before production use.', '• Participate in project deliverables and engineering sprints
• Collaborate with cross-functional domain teams
• Adhere to quality assurance guidelines and client SLAs
• Continuously enhance technical capabilities through internal certifications', '• Appropriate Degree (B.Tech / B.Sc / B.Com / MBBS / Pharmacy / Agriculture / Diploma)
• Minimum 60% or 6.0 CGPA throughout academic career
• Strong communication and conceptual problem solving skills
• No active backlogs at time of joining', 'Round 1: Online Aptitude & Domain Assessment
Round 2: Technical Evaluation / Coding Round
Round 3: Technical Interview with Hiring Panel
Round 4: HR & Fitment Discussion', 'https://careerpath.demo/apply/job-4', '2026-11-05', '2026-09-28', 'ACTIVE', 'DEMO', 'CareerPath Demo Curated Data', 'https://careerpath.demo'),
(5, 'QA Automation Engineer', 16, 3, 1, 'Full-Time', 'Private', 'Hybrid', 'Chennai, India', 'Fresher', 1, '₹4.0 - ₹6.0 LPA', 'Exciting opportunity for motivated candidates to join our world-class team as QA Automation Engineer. You will undergo rigorous technical training and participate in impactful real-world projects. DEMO DATA – Replace with verified official information before production use.', '• Participate in project deliverables and engineering sprints
• Collaborate with cross-functional domain teams
• Adhere to quality assurance guidelines and client SLAs
• Continuously enhance technical capabilities through internal certifications', '• Appropriate Degree (B.Tech / B.Sc / B.Com / MBBS / Pharmacy / Agriculture / Diploma)
• Minimum 60% or 6.0 CGPA throughout academic career
• Strong communication and conceptual problem solving skills
• No active backlogs at time of joining', 'Round 1: Online Aptitude & Domain Assessment
Round 2: Technical Evaluation / Coding Round
Round 3: Technical Interview with Hiring Panel
Round 4: HR & Fitment Discussion', 'https://careerpath.demo/apply/job-5', '2026-11-06', '2026-09-27', 'ACTIVE', 'DEMO', 'CareerPath Demo Curated Data', 'https://careerpath.demo'),
(6, 'Frontend React Developer', 32, 4, 1, 'Full-Time', 'Startup', 'Remote', 'Delhi NCR, India', 'Fresher', 1, '₹6.0 - ₹10.0 LPA', 'Exciting opportunity for motivated candidates to join our world-class team as Frontend React Developer. You will undergo rigorous technical training and participate in impactful real-world projects. DEMO DATA – Replace with verified official information before production use.', '• Participate in project deliverables and engineering sprints
• Collaborate with cross-functional domain teams
• Adhere to quality assurance guidelines and client SLAs
• Continuously enhance technical capabilities through internal certifications', '• Appropriate Degree (B.Tech / B.Sc / B.Com / MBBS / Pharmacy / Agriculture / Diploma)
• Minimum 60% or 6.0 CGPA throughout academic career
• Strong communication and conceptual problem solving skills
• No active backlogs at time of joining', 'Round 1: Online Aptitude & Domain Assessment
Round 2: Technical Evaluation / Coding Round
Round 3: Technical Interview with Hiring Panel
Round 4: HR & Fitment Discussion', 'https://careerpath.demo/apply/job-6', '2026-11-07', '2026-09-26', 'ACTIVE', 'DEMO', 'CareerPath Demo Curated Data', 'https://careerpath.demo'),
(7, 'Backend Node.js Engineer', 24, 4, 1, 'Full-Time', 'Startup', 'Hybrid', 'Kolkata, India', 'Fresher to 1 Year', 1, '₹7.0 - ₹12.0 LPA', 'Exciting opportunity for motivated candidates to join our world-class team as Backend Node.js Engineer. You will undergo rigorous technical training and participate in impactful real-world projects. DEMO DATA – Replace with verified official information before production use.', '• Participate in project deliverables and engineering sprints
• Collaborate with cross-functional domain teams
• Adhere to quality assurance guidelines and client SLAs
• Continuously enhance technical capabilities through internal certifications', '• Appropriate Degree (B.Tech / B.Sc / B.Com / MBBS / Pharmacy / Agriculture / Diploma)
• Minimum 60% or 6.0 CGPA throughout academic career
• Strong communication and conceptual problem solving skills
• No active backlogs at time of joining', 'Round 1: Online Aptitude & Domain Assessment
Round 2: Technical Evaluation / Coding Round
Round 3: Technical Interview with Hiring Panel
Round 4: HR & Fitment Discussion', 'https://careerpath.demo/apply/job-7', '2026-11-08', '2026-09-25', 'ACTIVE', 'DEMO', 'CareerPath Demo Curated Data', 'https://careerpath.demo'),
(8, 'Graduate Trainee - Mechanical Design', 5, 9, 2, 'Full-Time', 'Private', 'On-Site', 'Ahmedabad, India', 'Fresher', 1, '₹4.2 - ₹6.5 LPA', 'Exciting opportunity for motivated candidates to join our world-class team as Graduate Trainee - Mechanical Design. You will undergo rigorous technical training and participate in impactful real-world projects. DEMO DATA – Replace with verified official information before production use.', '• Participate in project deliverables and engineering sprints
• Collaborate with cross-functional domain teams
• Adhere to quality assurance guidelines and client SLAs
• Continuously enhance technical capabilities through internal certifications', '• Appropriate Degree (B.Tech / B.Sc / B.Com / MBBS / Pharmacy / Agriculture / Diploma)
• Minimum 60% or 6.0 CGPA throughout academic career
• Strong communication and conceptual problem solving skills
• No active backlogs at time of joining', 'Round 1: Online Aptitude & Domain Assessment
Round 2: Technical Evaluation / Coding Round
Round 3: Technical Interview with Hiring Panel
Round 4: HR & Fitment Discussion', 'https://careerpath.demo/apply/job-8', '2026-11-09', '2026-09-24', 'ACTIVE', 'DEMO', 'CareerPath Demo Curated Data', 'https://careerpath.demo'),
(9, 'Junior Design Engineer (CAD)', 29, 9, 2, 'Full-Time', 'Private', 'On-Site', 'Coimbatore, India', 'Fresher', 1, '₹4.0 - ₹6.2 LPA', 'Exciting opportunity for motivated candidates to join our world-class team as Junior Design Engineer (CAD). You will undergo rigorous technical training and participate in impactful real-world projects. DEMO DATA – Replace with verified official information before production use.', '• Participate in project deliverables and engineering sprints
• Collaborate with cross-functional domain teams
• Adhere to quality assurance guidelines and client SLAs
• Continuously enhance technical capabilities through internal certifications', '• Appropriate Degree (B.Tech / B.Sc / B.Com / MBBS / Pharmacy / Agriculture / Diploma)
• Minimum 60% or 6.0 CGPA throughout academic career
• Strong communication and conceptual problem solving skills
• No active backlogs at time of joining', 'Round 1: Online Aptitude & Domain Assessment
Round 2: Technical Evaluation / Coding Round
Round 3: Technical Interview with Hiring Panel
Round 4: HR & Fitment Discussion', 'https://careerpath.demo/apply/job-9', '2026-11-10', '2026-09-23', 'ACTIVE', 'DEMO', 'CareerPath Demo Curated Data', 'https://careerpath.demo'),
(10, 'Graduate Engineer Trainee - Site Execution', 4, 14, 6, 'Full-Time', 'Private', 'On-Site', 'Chandigarh, India', 'Fresher', 1, '₹4.5 - ₹6.5 LPA', 'Exciting opportunity for motivated candidates to join our world-class team as Graduate Engineer Trainee - Site Execution. You will undergo rigorous technical training and participate in impactful real-world projects. DEMO DATA – Replace with verified official information before production use.', '• Participate in project deliverables and engineering sprints
• Collaborate with cross-functional domain teams
• Adhere to quality assurance guidelines and client SLAs
• Continuously enhance technical capabilities through internal certifications', '• Appropriate Degree (B.Tech / B.Sc / B.Com / MBBS / Pharmacy / Agriculture / Diploma)
• Minimum 60% or 6.0 CGPA throughout academic career
• Strong communication and conceptual problem solving skills
• No active backlogs at time of joining', 'Round 1: Online Aptitude & Domain Assessment
Round 2: Technical Evaluation / Coding Round
Round 3: Technical Interview with Hiring Panel
Round 4: HR & Fitment Discussion', 'https://careerpath.demo/apply/job-10', '2026-11-11', '2026-09-22', 'ACTIVE', 'DEMO', 'CareerPath Demo Curated Data', 'https://careerpath.demo'),
(11, 'Structural Design Associate', 4, 15, 6, 'Full-Time', 'Private', 'Hybrid', 'Bengaluru, India', 'Fresher to 1 Year', 1, '₹4.8 - ₹7.2 LPA', 'Exciting opportunity for motivated candidates to join our world-class team as Structural Design Associate. You will undergo rigorous technical training and participate in impactful real-world projects. DEMO DATA – Replace with verified official information before production use.', '• Participate in project deliverables and engineering sprints
• Collaborate with cross-functional domain teams
• Adhere to quality assurance guidelines and client SLAs
• Continuously enhance technical capabilities through internal certifications', '• Appropriate Degree (B.Tech / B.Sc / B.Com / MBBS / Pharmacy / Agriculture / Diploma)
• Minimum 60% or 6.0 CGPA throughout academic career
• Strong communication and conceptual problem solving skills
• No active backlogs at time of joining', 'Round 1: Online Aptitude & Domain Assessment
Round 2: Technical Evaluation / Coding Round
Round 3: Technical Interview with Hiring Panel
Round 4: HR & Fitment Discussion', 'https://careerpath.demo/apply/job-11', '2026-11-12', '2026-09-21', 'ACTIVE', 'DEMO', 'CareerPath Demo Curated Data', 'https://careerpath.demo'),
(12, 'Graduate Trainee Engineer (Electronics)', 12, 17, 18, 'Full-Time', 'Government / PSU', 'On-Site', 'Hyderabad, India', 'Fresher', 1, '₹6.5 - ₹9.0 LPA', 'Exciting opportunity for motivated candidates to join our world-class team as Graduate Trainee Engineer (Electronics). You will undergo rigorous technical training and participate in impactful real-world projects. DEMO DATA – Replace with verified official information before production use.', '• Participate in project deliverables and engineering sprints
• Collaborate with cross-functional domain teams
• Adhere to quality assurance guidelines and client SLAs
• Continuously enhance technical capabilities through internal certifications', '• Appropriate Degree (B.Tech / B.Sc / B.Com / MBBS / Pharmacy / Agriculture / Diploma)
• Minimum 60% or 6.0 CGPA throughout academic career
• Strong communication and conceptual problem solving skills
• No active backlogs at time of joining', 'Round 1: Online Aptitude & Domain Assessment
Round 2: Technical Evaluation / Coding Round
Round 3: Technical Interview with Hiring Panel
Round 4: HR & Fitment Discussion', 'https://careerpath.demo/apply/job-12', '2026-11-13', '2026-09-20', 'ACTIVE', 'DEMO', 'CareerPath Demo Curated Data', 'https://careerpath.demo'),
(13, 'Scientist / Engineer SC (Computer Science)', 13, 1, 18, 'Full-Time', 'Government / PSU', 'On-Site', 'Pune, India', 'Fresher (ICRB Exam)', 1, 'Level 10 (₹56,100 basic + DA + HRA)', 'Exciting opportunity for motivated candidates to join our world-class team as Scientist / Engineer SC (Computer Science). You will undergo rigorous technical training and participate in impactful real-world projects. DEMO DATA – Replace with verified official information before production use.', '• Participate in project deliverables and engineering sprints
• Collaborate with cross-functional domain teams
• Adhere to quality assurance guidelines and client SLAs
• Continuously enhance technical capabilities through internal certifications', '• Appropriate Degree (B.Tech / B.Sc / B.Com / MBBS / Pharmacy / Agriculture / Diploma)
• Minimum 60% or 6.0 CGPA throughout academic career
• Strong communication and conceptual problem solving skills
• No active backlogs at time of joining', 'Round 1: Online Aptitude & Domain Assessment
Round 2: Technical Evaluation / Coding Round
Round 3: Technical Interview with Hiring Panel
Round 4: HR & Fitment Discussion', 'https://careerpath.demo/apply/job-13', '2026-11-14', '2026-09-19', 'ACTIVE', 'DEMO', 'CareerPath Demo Curated Data', 'https://careerpath.demo'),
(14, 'Agriculture Field Officer Scale-1', 22, 20, 18, 'Full-Time', 'Government / PSU', 'On-Site', 'Mumbai, India', 'Fresher (IBPS SO Exam)', 1, '₹48,000 - ₹65,000 / month', 'Exciting opportunity for motivated candidates to join our world-class team as Agriculture Field Officer Scale-1. You will undergo rigorous technical training and participate in impactful real-world projects. DEMO DATA – Replace with verified official information before production use.', '• Participate in project deliverables and engineering sprints
• Collaborate with cross-functional domain teams
• Adhere to quality assurance guidelines and client SLAs
• Continuously enhance technical capabilities through internal certifications', '• Appropriate Degree (B.Tech / B.Sc / B.Com / MBBS / Pharmacy / Agriculture / Diploma)
• Minimum 60% or 6.0 CGPA throughout academic career
• Strong communication and conceptual problem solving skills
• No active backlogs at time of joining', 'Round 1: Online Aptitude & Domain Assessment
Round 2: Technical Evaluation / Coding Round
Round 3: Technical Interview with Hiring Panel
Round 4: HR & Fitment Discussion', 'https://careerpath.demo/apply/job-14', '2026-11-15', '2026-09-18', 'ACTIVE', 'DEMO', 'CareerPath Demo Curated Data', 'https://careerpath.demo'),
(15, 'Trainee Agronomist - Field Operations', 8, 21, 4, 'Full-Time', 'Private', 'On-Site', 'Chennai, India', 'Fresher', 1, '₹3.8 - ₹5.8 LPA', 'Exciting opportunity for motivated candidates to join our world-class team as Trainee Agronomist - Field Operations. You will undergo rigorous technical training and participate in impactful real-world projects. DEMO DATA – Replace with verified official information before production use.', '• Participate in project deliverables and engineering sprints
• Collaborate with cross-functional domain teams
• Adhere to quality assurance guidelines and client SLAs
• Continuously enhance technical capabilities through internal certifications', '• Appropriate Degree (B.Tech / B.Sc / B.Com / MBBS / Pharmacy / Agriculture / Diploma)
• Minimum 60% or 6.0 CGPA throughout academic career
• Strong communication and conceptual problem solving skills
• No active backlogs at time of joining', 'Round 1: Online Aptitude & Domain Assessment
Round 2: Technical Evaluation / Coding Round
Round 3: Technical Interview with Hiring Panel
Round 4: HR & Fitment Discussion', 'https://careerpath.demo/apply/job-15', '2026-11-16', '2026-10-02', 'ACTIVE', 'DEMO', 'CareerPath Demo Curated Data', 'https://careerpath.demo'),
(16, 'Crop Protection Field Executive', 9, 21, 4, 'Full-Time', 'MNC', 'On-Site', 'Delhi NCR, India', 'Fresher', 1, '₹4.2 - ₹6.0 LPA', 'Exciting opportunity for motivated candidates to join our world-class team as Crop Protection Field Executive. You will undergo rigorous technical training and participate in impactful real-world projects. DEMO DATA – Replace with verified official information before production use.', '• Participate in project deliverables and engineering sprints
• Collaborate with cross-functional domain teams
• Adhere to quality assurance guidelines and client SLAs
• Continuously enhance technical capabilities through internal certifications', '• Appropriate Degree (B.Tech / B.Sc / B.Com / MBBS / Pharmacy / Agriculture / Diploma)
• Minimum 60% or 6.0 CGPA throughout academic career
• Strong communication and conceptual problem solving skills
• No active backlogs at time of joining', 'Round 1: Online Aptitude & Domain Assessment
Round 2: Technical Evaluation / Coding Round
Round 3: Technical Interview with Hiring Panel
Round 4: HR & Fitment Discussion', 'https://careerpath.demo/apply/job-16', '2026-11-17', '2026-10-01', 'ACTIVE', 'DEMO', 'CareerPath Demo Curated Data', 'https://careerpath.demo'),
(17, 'Drug Safety Associate (Pharmacovigilance)', 6, 25, 3, 'Full-Time', 'Private', 'Hybrid', 'Kolkata, India', 'Fresher (B.Pharm / M.Pharm)', 1, '₹3.8 - ₹5.5 LPA', 'Exciting opportunity for motivated candidates to join our world-class team as Drug Safety Associate (Pharmacovigilance). You will undergo rigorous technical training and participate in impactful real-world projects. DEMO DATA – Replace with verified official information before production use.', '• Participate in project deliverables and engineering sprints
• Collaborate with cross-functional domain teams
• Adhere to quality assurance guidelines and client SLAs
• Continuously enhance technical capabilities through internal certifications', '• Appropriate Degree (B.Tech / B.Sc / B.Com / MBBS / Pharmacy / Agriculture / Diploma)
• Minimum 60% or 6.0 CGPA throughout academic career
• Strong communication and conceptual problem solving skills
• No active backlogs at time of joining', 'Round 1: Online Aptitude & Domain Assessment
Round 2: Technical Evaluation / Coding Round
Round 3: Technical Interview with Hiring Panel
Round 4: HR & Fitment Discussion', 'https://careerpath.demo/apply/job-17', '2026-11-18', '2026-09-30', 'ACTIVE', 'DEMO', 'CareerPath Demo Curated Data', 'https://careerpath.demo'),
(18, 'Clinical Data Coordinator', 7, 24, 3, 'Full-Time', 'Private', 'Hybrid', 'Ahmedabad, India', 'Fresher', 1, '₹3.6 - ₹5.2 LPA', 'Exciting opportunity for motivated candidates to join our world-class team as Clinical Data Coordinator. You will undergo rigorous technical training and participate in impactful real-world projects. DEMO DATA – Replace with verified official information before production use.', '• Participate in project deliverables and engineering sprints
• Collaborate with cross-functional domain teams
• Adhere to quality assurance guidelines and client SLAs
• Continuously enhance technical capabilities through internal certifications', '• Appropriate Degree (B.Tech / B.Sc / B.Com / MBBS / Pharmacy / Agriculture / Diploma)
• Minimum 60% or 6.0 CGPA throughout academic career
• Strong communication and conceptual problem solving skills
• No active backlogs at time of joining', 'Round 1: Online Aptitude & Domain Assessment
Round 2: Technical Evaluation / Coding Round
Round 3: Technical Interview with Hiring Panel
Round 4: HR & Fitment Discussion', 'https://careerpath.demo/apply/job-18', '2026-11-19', '2026-09-29', 'ACTIVE', 'DEMO', 'CareerPath Demo Curated Data', 'https://careerpath.demo'),
(19, 'Junior Financial Analyst', 11, 27, 17, 'Full-Time', 'Private', 'Hybrid', 'Coimbatore, India', 'Fresher', 1, '₹5.5 - ₹8.5 LPA', 'Exciting opportunity for motivated candidates to join our world-class team as Junior Financial Analyst. You will undergo rigorous technical training and participate in impactful real-world projects. DEMO DATA – Replace with verified official information before production use.', '• Participate in project deliverables and engineering sprints
• Collaborate with cross-functional domain teams
• Adhere to quality assurance guidelines and client SLAs
• Continuously enhance technical capabilities through internal certifications', '• Appropriate Degree (B.Tech / B.Sc / B.Com / MBBS / Pharmacy / Agriculture / Diploma)
• Minimum 60% or 6.0 CGPA throughout academic career
• Strong communication and conceptual problem solving skills
• No active backlogs at time of joining', 'Round 1: Online Aptitude & Domain Assessment
Round 2: Technical Evaluation / Coding Round
Round 3: Technical Interview with Hiring Panel
Round 4: HR & Fitment Discussion', 'https://careerpath.demo/apply/job-19', '2026-11-20', '2026-09-28', 'ACTIVE', 'DEMO', 'CareerPath Demo Curated Data', 'https://careerpath.demo'),
(20, 'Tax & Compliance Analyst', 31, 28, 17, 'Full-Time', 'Private', 'Hybrid', 'Chandigarh, India', 'Fresher (B.Com / M.Com)', 1, '₹4.0 - ₹6.5 LPA', 'Exciting opportunity for motivated candidates to join our world-class team as Tax & Compliance Analyst. You will undergo rigorous technical training and participate in impactful real-world projects. DEMO DATA – Replace with verified official information before production use.', '• Participate in project deliverables and engineering sprints
• Collaborate with cross-functional domain teams
• Adhere to quality assurance guidelines and client SLAs
• Continuously enhance technical capabilities through internal certifications', '• Appropriate Degree (B.Tech / B.Sc / B.Com / MBBS / Pharmacy / Agriculture / Diploma)
• Minimum 60% or 6.0 CGPA throughout academic career
• Strong communication and conceptual problem solving skills
• No active backlogs at time of joining', 'Round 1: Online Aptitude & Domain Assessment
Round 2: Technical Evaluation / Coding Round
Round 3: Technical Interview with Hiring Panel
Round 4: HR & Fitment Discussion', 'https://careerpath.demo/apply/job-20', '2026-11-21', '2026-09-27', 'ACTIVE', 'DEMO', 'CareerPath Demo Curated Data', 'https://careerpath.demo'),
(21, 'Performance Marketing Associate', 25, 29, 1, 'Full-Time', 'Startup', 'On-Site', 'Bengaluru, India', 'Fresher', 1, '₹5.0 - ₹8.0 LPA', 'Exciting opportunity for motivated candidates to join our world-class team as Performance Marketing Associate. You will undergo rigorous technical training and participate in impactful real-world projects. DEMO DATA – Replace with verified official information before production use.', '• Participate in project deliverables and engineering sprints
• Collaborate with cross-functional domain teams
• Adhere to quality assurance guidelines and client SLAs
• Continuously enhance technical capabilities through internal certifications', '• Appropriate Degree (B.Tech / B.Sc / B.Com / MBBS / Pharmacy / Agriculture / Diploma)
• Minimum 60% or 6.0 CGPA throughout academic career
• Strong communication and conceptual problem solving skills
• No active backlogs at time of joining', 'Round 1: Online Aptitude & Domain Assessment
Round 2: Technical Evaluation / Coding Round
Round 3: Technical Interview with Hiring Panel
Round 4: HR & Fitment Discussion', 'https://careerpath.demo/apply/job-21', '2026-11-22', '2026-09-26', 'ACTIVE', 'DEMO', 'CareerPath Demo Curated Data', 'https://careerpath.demo'),
(22, 'Talent Acquisition Specialist', 17, 30, 1, 'Full-Time', 'Private', 'Hybrid', 'Hyderabad, India', 'Fresher', 1, '₹3.6 - ₹5.8 LPA', 'Exciting opportunity for motivated candidates to join our world-class team as Talent Acquisition Specialist. You will undergo rigorous technical training and participate in impactful real-world projects. DEMO DATA – Replace with verified official information before production use.', '• Participate in project deliverables and engineering sprints
• Collaborate with cross-functional domain teams
• Adhere to quality assurance guidelines and client SLAs
• Continuously enhance technical capabilities through internal certifications', '• Appropriate Degree (B.Tech / B.Sc / B.Com / MBBS / Pharmacy / Agriculture / Diploma)
• Minimum 60% or 6.0 CGPA throughout academic career
• Strong communication and conceptual problem solving skills
• No active backlogs at time of joining', 'Round 1: Online Aptitude & Domain Assessment
Round 2: Technical Evaluation / Coding Round
Round 3: Technical Interview with Hiring Panel
Round 4: HR & Fitment Discussion', 'https://careerpath.demo/apply/job-22', '2026-11-23', '2026-09-25', 'ACTIVE', 'DEMO', 'CareerPath Demo Curated Data', 'https://careerpath.demo'),
(23, 'Graduate Software Engineer - Batch 2026', 3, 1, 1, 'Full-Time', 'Private', 'Hybrid', 'Pune, India', 'Fresher (0-1 Year)', 1, '₹4.5 - ₹7.0 LPA', 'Exciting opportunity for motivated candidates to join our world-class team as Graduate Software Engineer. You will undergo rigorous technical training and participate in impactful real-world projects. DEMO DATA – Replace with verified official information before production use.', '• Participate in project deliverables and engineering sprints
• Collaborate with cross-functional domain teams
• Adhere to quality assurance guidelines and client SLAs
• Continuously enhance technical capabilities through internal certifications', '• Appropriate Degree (B.Tech / B.Sc / B.Com / MBBS / Pharmacy / Agriculture / Diploma)
• Minimum 60% or 6.0 CGPA throughout academic career
• Strong communication and conceptual problem solving skills
• No active backlogs at time of joining', 'Round 1: Online Aptitude & Domain Assessment
Round 2: Technical Evaluation / Coding Round
Round 3: Technical Interview with Hiring Panel
Round 4: HR & Fitment Discussion', 'https://careerpath.demo/apply/job-23', '2026-11-24', '2026-09-24', 'ACTIVE', 'DEMO', 'CareerPath Demo Curated Data', 'https://careerpath.demo'),
(24, 'Associate Systems Engineer - Batch 2026', 4, 1, 1, 'Full-Time', 'Private', 'Hybrid', 'Mumbai, India', 'Fresher', 1, '₹4.0 - ₹6.5 LPA', 'Exciting opportunity for motivated candidates to join our world-class team as Associate Systems Engineer. You will undergo rigorous technical training and participate in impactful real-world projects. DEMO DATA – Replace with verified official information before production use.', '• Participate in project deliverables and engineering sprints
• Collaborate with cross-functional domain teams
• Adhere to quality assurance guidelines and client SLAs
• Continuously enhance technical capabilities through internal certifications', '• Appropriate Degree (B.Tech / B.Sc / B.Com / MBBS / Pharmacy / Agriculture / Diploma)
• Minimum 60% or 6.0 CGPA throughout academic career
• Strong communication and conceptual problem solving skills
• No active backlogs at time of joining', 'Round 1: Online Aptitude & Domain Assessment
Round 2: Technical Evaluation / Coding Round
Round 3: Technical Interview with Hiring Panel
Round 4: HR & Fitment Discussion', 'https://careerpath.demo/apply/job-24', '2026-11-25', '2026-09-23', 'ACTIVE', 'DEMO', 'CareerPath Demo Curated Data', 'https://careerpath.demo'),
(25, 'Junior Data Analyst - Batch 2026', 24, 2, 1, 'Full-Time', 'Private', 'Remote', 'Chennai, India', 'Fresher to 1 Year', 1, '₹5.0 - ₹8.0 LPA', 'Exciting opportunity for motivated candidates to join our world-class team as Junior Data Analyst. You will undergo rigorous technical training and participate in impactful real-world projects. DEMO DATA – Replace with verified official information before production use.', '• Participate in project deliverables and engineering sprints
• Collaborate with cross-functional domain teams
• Adhere to quality assurance guidelines and client SLAs
• Continuously enhance technical capabilities through internal certifications', '• Appropriate Degree (B.Tech / B.Sc / B.Com / MBBS / Pharmacy / Agriculture / Diploma)
• Minimum 60% or 6.0 CGPA throughout academic career
• Strong communication and conceptual problem solving skills
• No active backlogs at time of joining', 'Round 1: Online Aptitude & Domain Assessment
Round 2: Technical Evaluation / Coding Round
Round 3: Technical Interview with Hiring Panel
Round 4: HR & Fitment Discussion', 'https://careerpath.demo/apply/job-25', '2026-11-26', '2026-09-22', 'ACTIVE', 'DEMO', 'CareerPath Demo Curated Data', 'https://careerpath.demo'),
(26, 'Business Intelligence Analyst - Batch 2026', 11, 2, 5, 'Full-Time', 'Private', 'Hybrid', 'Delhi NCR, India', 'Fresher to 2 Years', 1, '₹5.5 - ₹9.0 LPA', 'Exciting opportunity for motivated candidates to join our world-class team as Business Intelligence Analyst. You will undergo rigorous technical training and participate in impactful real-world projects. DEMO DATA – Replace with verified official information before production use.', '• Participate in project deliverables and engineering sprints
• Collaborate with cross-functional domain teams
• Adhere to quality assurance guidelines and client SLAs
• Continuously enhance technical capabilities through internal certifications', '• Appropriate Degree (B.Tech / B.Sc / B.Com / MBBS / Pharmacy / Agriculture / Diploma)
• Minimum 60% or 6.0 CGPA throughout academic career
• Strong communication and conceptual problem solving skills
• No active backlogs at time of joining', 'Round 1: Online Aptitude & Domain Assessment
Round 2: Technical Evaluation / Coding Round
Round 3: Technical Interview with Hiring Panel
Round 4: HR & Fitment Discussion', 'https://careerpath.demo/apply/job-26', '2026-11-27', '2026-09-21', 'ACTIVE', 'DEMO', 'CareerPath Demo Curated Data', 'https://careerpath.demo'),
(27, 'QA Automation Engineer - Batch 2026', 17, 3, 1, 'Full-Time', 'Private', 'Hybrid', 'Kolkata, India', 'Fresher', 1, '₹4.0 - ₹6.0 LPA', 'Exciting opportunity for motivated candidates to join our world-class team as QA Automation Engineer. You will undergo rigorous technical training and participate in impactful real-world projects. DEMO DATA – Replace with verified official information before production use.', '• Participate in project deliverables and engineering sprints
• Collaborate with cross-functional domain teams
• Adhere to quality assurance guidelines and client SLAs
• Continuously enhance technical capabilities through internal certifications', '• Appropriate Degree (B.Tech / B.Sc / B.Com / MBBS / Pharmacy / Agriculture / Diploma)
• Minimum 60% or 6.0 CGPA throughout academic career
• Strong communication and conceptual problem solving skills
• No active backlogs at time of joining', 'Round 1: Online Aptitude & Domain Assessment
Round 2: Technical Evaluation / Coding Round
Round 3: Technical Interview with Hiring Panel
Round 4: HR & Fitment Discussion', 'https://careerpath.demo/apply/job-27', '2026-11-28', '2026-09-20', 'ACTIVE', 'DEMO', 'CareerPath Demo Curated Data', 'https://careerpath.demo'),
(28, 'Frontend React Developer - Batch 2026', 1, 4, 1, 'Full-Time', 'Startup', 'Remote', 'Ahmedabad, India', 'Fresher', 1, '₹6.0 - ₹10.0 LPA', 'Exciting opportunity for motivated candidates to join our world-class team as Frontend React Developer. You will undergo rigorous technical training and participate in impactful real-world projects. DEMO DATA – Replace with verified official information before production use.', '• Participate in project deliverables and engineering sprints
• Collaborate with cross-functional domain teams
• Adhere to quality assurance guidelines and client SLAs
• Continuously enhance technical capabilities through internal certifications', '• Appropriate Degree (B.Tech / B.Sc / B.Com / MBBS / Pharmacy / Agriculture / Diploma)
• Minimum 60% or 6.0 CGPA throughout academic career
• Strong communication and conceptual problem solving skills
• No active backlogs at time of joining', 'Round 1: Online Aptitude & Domain Assessment
Round 2: Technical Evaluation / Coding Round
Round 3: Technical Interview with Hiring Panel
Round 4: HR & Fitment Discussion', 'https://careerpath.demo/apply/job-28', '2026-11-29', '2026-09-19', 'ACTIVE', 'DEMO', 'CareerPath Demo Curated Data', 'https://careerpath.demo'),
(29, 'Backend Node.js Engineer - Batch 2026', 25, 4, 1, 'Full-Time', 'Startup', 'Hybrid', 'Coimbatore, India', 'Fresher to 1 Year', 1, '₹7.0 - ₹12.0 LPA', 'Exciting opportunity for motivated candidates to join our world-class team as Backend Node.js Engineer. You will undergo rigorous technical training and participate in impactful real-world projects. DEMO DATA – Replace with verified official information before production use.', '• Participate in project deliverables and engineering sprints
• Collaborate with cross-functional domain teams
• Adhere to quality assurance guidelines and client SLAs
• Continuously enhance technical capabilities through internal certifications', '• Appropriate Degree (B.Tech / B.Sc / B.Com / MBBS / Pharmacy / Agriculture / Diploma)
• Minimum 60% or 6.0 CGPA throughout academic career
• Strong communication and conceptual problem solving skills
• No active backlogs at time of joining', 'Round 1: Online Aptitude & Domain Assessment
Round 2: Technical Evaluation / Coding Round
Round 3: Technical Interview with Hiring Panel
Round 4: HR & Fitment Discussion', 'https://careerpath.demo/apply/job-29', '2026-11-30', '2026-09-18', 'ACTIVE', 'DEMO', 'CareerPath Demo Curated Data', 'https://careerpath.demo'),
(30, 'Graduate Trainee - Mechanical Design - Batch 2026', 6, 9, 2, 'Full-Time', 'Private', 'On-Site', 'Chandigarh, India', 'Fresher', 1, '₹4.2 - ₹6.5 LPA', 'Exciting opportunity for motivated candidates to join our world-class team as Graduate Trainee - Mechanical Design. You will undergo rigorous technical training and participate in impactful real-world projects. DEMO DATA – Replace with verified official information before production use.', '• Participate in project deliverables and engineering sprints
• Collaborate with cross-functional domain teams
• Adhere to quality assurance guidelines and client SLAs
• Continuously enhance technical capabilities through internal certifications', '• Appropriate Degree (B.Tech / B.Sc / B.Com / MBBS / Pharmacy / Agriculture / Diploma)
• Minimum 60% or 6.0 CGPA throughout academic career
• Strong communication and conceptual problem solving skills
• No active backlogs at time of joining', 'Round 1: Online Aptitude & Domain Assessment
Round 2: Technical Evaluation / Coding Round
Round 3: Technical Interview with Hiring Panel
Round 4: HR & Fitment Discussion', 'https://careerpath.demo/apply/job-30', '2026-12-01', '2026-10-02', 'ACTIVE', 'DEMO', 'CareerPath Demo Curated Data', 'https://careerpath.demo'),
(31, 'Junior Design Engineer (CAD) - Batch 2026', 30, 9, 2, 'Full-Time', 'Private', 'On-Site', 'Bengaluru, India', 'Fresher', 1, '₹4.0 - ₹6.2 LPA', 'Exciting opportunity for motivated candidates to join our world-class team as Junior Design Engineer (CAD). You will undergo rigorous technical training and participate in impactful real-world projects. DEMO DATA – Replace with verified official information before production use.', '• Participate in project deliverables and engineering sprints
• Collaborate with cross-functional domain teams
• Adhere to quality assurance guidelines and client SLAs
• Continuously enhance technical capabilities through internal certifications', '• Appropriate Degree (B.Tech / B.Sc / B.Com / MBBS / Pharmacy / Agriculture / Diploma)
• Minimum 60% or 6.0 CGPA throughout academic career
• Strong communication and conceptual problem solving skills
• No active backlogs at time of joining', 'Round 1: Online Aptitude & Domain Assessment
Round 2: Technical Evaluation / Coding Round
Round 3: Technical Interview with Hiring Panel
Round 4: HR & Fitment Discussion', 'https://careerpath.demo/apply/job-31', '2026-12-02', '2026-10-01', 'ACTIVE', 'DEMO', 'CareerPath Demo Curated Data', 'https://careerpath.demo'),
(32, 'Graduate Engineer Trainee - Site Execution - Batch 2026', 5, 14, 6, 'Full-Time', 'Private', 'On-Site', 'Hyderabad, India', 'Fresher', 1, '₹4.5 - ₹6.5 LPA', 'Exciting opportunity for motivated candidates to join our world-class team as Graduate Engineer Trainee - Site Execution. You will undergo rigorous technical training and participate in impactful real-world projects. DEMO DATA – Replace with verified official information before production use.', '• Participate in project deliverables and engineering sprints
• Collaborate with cross-functional domain teams
• Adhere to quality assurance guidelines and client SLAs
• Continuously enhance technical capabilities through internal certifications', '• Appropriate Degree (B.Tech / B.Sc / B.Com / MBBS / Pharmacy / Agriculture / Diploma)
• Minimum 60% or 6.0 CGPA throughout academic career
• Strong communication and conceptual problem solving skills
• No active backlogs at time of joining', 'Round 1: Online Aptitude & Domain Assessment
Round 2: Technical Evaluation / Coding Round
Round 3: Technical Interview with Hiring Panel
Round 4: HR & Fitment Discussion', 'https://careerpath.demo/apply/job-32', '2026-12-03', '2026-09-30', 'ACTIVE', 'DEMO', 'CareerPath Demo Curated Data', 'https://careerpath.demo'),
(33, 'Structural Design Associate - Batch 2026', 5, 15, 6, 'Full-Time', 'Private', 'Hybrid', 'Pune, India', 'Fresher to 1 Year', 1, '₹4.8 - ₹7.2 LPA', 'Exciting opportunity for motivated candidates to join our world-class team as Structural Design Associate. You will undergo rigorous technical training and participate in impactful real-world projects. DEMO DATA – Replace with verified official information before production use.', '• Participate in project deliverables and engineering sprints
• Collaborate with cross-functional domain teams
• Adhere to quality assurance guidelines and client SLAs
• Continuously enhance technical capabilities through internal certifications', '• Appropriate Degree (B.Tech / B.Sc / B.Com / MBBS / Pharmacy / Agriculture / Diploma)
• Minimum 60% or 6.0 CGPA throughout academic career
• Strong communication and conceptual problem solving skills
• No active backlogs at time of joining', 'Round 1: Online Aptitude & Domain Assessment
Round 2: Technical Evaluation / Coding Round
Round 3: Technical Interview with Hiring Panel
Round 4: HR & Fitment Discussion', 'https://careerpath.demo/apply/job-33', '2026-12-04', '2026-09-29', 'ACTIVE', 'DEMO', 'CareerPath Demo Curated Data', 'https://careerpath.demo'),
(34, 'Graduate Trainee Engineer (Electronics) - Batch 2026', 13, 17, 18, 'Full-Time', 'Government / PSU', 'On-Site', 'Mumbai, India', 'Fresher', 1, '₹6.5 - ₹9.0 LPA', 'Exciting opportunity for motivated candidates to join our world-class team as Graduate Trainee Engineer (Electronics). You will undergo rigorous technical training and participate in impactful real-world projects. DEMO DATA – Replace with verified official information before production use.', '• Participate in project deliverables and engineering sprints
• Collaborate with cross-functional domain teams
• Adhere to quality assurance guidelines and client SLAs
• Continuously enhance technical capabilities through internal certifications', '• Appropriate Degree (B.Tech / B.Sc / B.Com / MBBS / Pharmacy / Agriculture / Diploma)
• Minimum 60% or 6.0 CGPA throughout academic career
• Strong communication and conceptual problem solving skills
• No active backlogs at time of joining', 'Round 1: Online Aptitude & Domain Assessment
Round 2: Technical Evaluation / Coding Round
Round 3: Technical Interview with Hiring Panel
Round 4: HR & Fitment Discussion', 'https://careerpath.demo/apply/job-34', '2026-12-05', '2026-09-28', 'ACTIVE', 'DEMO', 'CareerPath Demo Curated Data', 'https://careerpath.demo'),
(35, 'Scientist / Engineer SC (Computer Science) - Batch 2026', 14, 1, 18, 'Full-Time', 'Government / PSU', 'On-Site', 'Chennai, India', 'Fresher (ICRB Exam)', 1, 'Level 10 (₹56,100 basic + DA + HRA)', 'Exciting opportunity for motivated candidates to join our world-class team as Scientist / Engineer SC (Computer Science). You will undergo rigorous technical training and participate in impactful real-world projects. DEMO DATA – Replace with verified official information before production use.', '• Participate in project deliverables and engineering sprints
• Collaborate with cross-functional domain teams
• Adhere to quality assurance guidelines and client SLAs
• Continuously enhance technical capabilities through internal certifications', '• Appropriate Degree (B.Tech / B.Sc / B.Com / MBBS / Pharmacy / Agriculture / Diploma)
• Minimum 60% or 6.0 CGPA throughout academic career
• Strong communication and conceptual problem solving skills
• No active backlogs at time of joining', 'Round 1: Online Aptitude & Domain Assessment
Round 2: Technical Evaluation / Coding Round
Round 3: Technical Interview with Hiring Panel
Round 4: HR & Fitment Discussion', 'https://careerpath.demo/apply/job-35', '2026-12-06', '2026-09-27', 'ACTIVE', 'DEMO', 'CareerPath Demo Curated Data', 'https://careerpath.demo'),
(36, 'Agriculture Field Officer Scale-1 - Batch 2026', 23, 20, 18, 'Full-Time', 'Government / PSU', 'On-Site', 'Delhi NCR, India', 'Fresher (IBPS SO Exam)', 1, '₹48,000 - ₹65,000 / month', 'Exciting opportunity for motivated candidates to join our world-class team as Agriculture Field Officer Scale-1. You will undergo rigorous technical training and participate in impactful real-world projects. DEMO DATA – Replace with verified official information before production use.', '• Participate in project deliverables and engineering sprints
• Collaborate with cross-functional domain teams
• Adhere to quality assurance guidelines and client SLAs
• Continuously enhance technical capabilities through internal certifications', '• Appropriate Degree (B.Tech / B.Sc / B.Com / MBBS / Pharmacy / Agriculture / Diploma)
• Minimum 60% or 6.0 CGPA throughout academic career
• Strong communication and conceptual problem solving skills
• No active backlogs at time of joining', 'Round 1: Online Aptitude & Domain Assessment
Round 2: Technical Evaluation / Coding Round
Round 3: Technical Interview with Hiring Panel
Round 4: HR & Fitment Discussion', 'https://careerpath.demo/apply/job-36', '2026-12-07', '2026-09-26', 'ACTIVE', 'DEMO', 'CareerPath Demo Curated Data', 'https://careerpath.demo'),
(37, 'Trainee Agronomist - Field Operations - Batch 2026', 9, 21, 4, 'Full-Time', 'Private', 'On-Site', 'Kolkata, India', 'Fresher', 1, '₹3.8 - ₹5.8 LPA', 'Exciting opportunity for motivated candidates to join our world-class team as Trainee Agronomist - Field Operations. You will undergo rigorous technical training and participate in impactful real-world projects. DEMO DATA – Replace with verified official information before production use.', '• Participate in project deliverables and engineering sprints
• Collaborate with cross-functional domain teams
• Adhere to quality assurance guidelines and client SLAs
• Continuously enhance technical capabilities through internal certifications', '• Appropriate Degree (B.Tech / B.Sc / B.Com / MBBS / Pharmacy / Agriculture / Diploma)
• Minimum 60% or 6.0 CGPA throughout academic career
• Strong communication and conceptual problem solving skills
• No active backlogs at time of joining', 'Round 1: Online Aptitude & Domain Assessment
Round 2: Technical Evaluation / Coding Round
Round 3: Technical Interview with Hiring Panel
Round 4: HR & Fitment Discussion', 'https://careerpath.demo/apply/job-37', '2026-12-08', '2026-09-25', 'ACTIVE', 'DEMO', 'CareerPath Demo Curated Data', 'https://careerpath.demo'),
(38, 'Crop Protection Field Executive - Batch 2026', 10, 21, 4, 'Full-Time', 'MNC', 'On-Site', 'Ahmedabad, India', 'Fresher', 1, '₹4.2 - ₹6.0 LPA', 'Exciting opportunity for motivated candidates to join our world-class team as Crop Protection Field Executive. You will undergo rigorous technical training and participate in impactful real-world projects. DEMO DATA – Replace with verified official information before production use.', '• Participate in project deliverables and engineering sprints
• Collaborate with cross-functional domain teams
• Adhere to quality assurance guidelines and client SLAs
• Continuously enhance technical capabilities through internal certifications', '• Appropriate Degree (B.Tech / B.Sc / B.Com / MBBS / Pharmacy / Agriculture / Diploma)
• Minimum 60% or 6.0 CGPA throughout academic career
• Strong communication and conceptual problem solving skills
• No active backlogs at time of joining', 'Round 1: Online Aptitude & Domain Assessment
Round 2: Technical Evaluation / Coding Round
Round 3: Technical Interview with Hiring Panel
Round 4: HR & Fitment Discussion', 'https://careerpath.demo/apply/job-38', '2026-12-09', '2026-09-24', 'ACTIVE', 'DEMO', 'CareerPath Demo Curated Data', 'https://careerpath.demo'),
(39, 'Drug Safety Associate (Pharmacovigilance) - Batch 2026', 7, 25, 3, 'Full-Time', 'Private', 'Hybrid', 'Coimbatore, India', 'Fresher (B.Pharm / M.Pharm)', 1, '₹3.8 - ₹5.5 LPA', 'Exciting opportunity for motivated candidates to join our world-class team as Drug Safety Associate (Pharmacovigilance). You will undergo rigorous technical training and participate in impactful real-world projects. DEMO DATA – Replace with verified official information before production use.', '• Participate in project deliverables and engineering sprints
• Collaborate with cross-functional domain teams
• Adhere to quality assurance guidelines and client SLAs
• Continuously enhance technical capabilities through internal certifications', '• Appropriate Degree (B.Tech / B.Sc / B.Com / MBBS / Pharmacy / Agriculture / Diploma)
• Minimum 60% or 6.0 CGPA throughout academic career
• Strong communication and conceptual problem solving skills
• No active backlogs at time of joining', 'Round 1: Online Aptitude & Domain Assessment
Round 2: Technical Evaluation / Coding Round
Round 3: Technical Interview with Hiring Panel
Round 4: HR & Fitment Discussion', 'https://careerpath.demo/apply/job-39', '2026-12-10', '2026-09-23', 'ACTIVE', 'DEMO', 'CareerPath Demo Curated Data', 'https://careerpath.demo'),
(40, 'Clinical Data Coordinator - Batch 2026', 8, 24, 3, 'Full-Time', 'Private', 'Hybrid', 'Chandigarh, India', 'Fresher', 1, '₹3.6 - ₹5.2 LPA', 'Exciting opportunity for motivated candidates to join our world-class team as Clinical Data Coordinator. You will undergo rigorous technical training and participate in impactful real-world projects. DEMO DATA – Replace with verified official information before production use.', '• Participate in project deliverables and engineering sprints
• Collaborate with cross-functional domain teams
• Adhere to quality assurance guidelines and client SLAs
• Continuously enhance technical capabilities through internal certifications', '• Appropriate Degree (B.Tech / B.Sc / B.Com / MBBS / Pharmacy / Agriculture / Diploma)
• Minimum 60% or 6.0 CGPA throughout academic career
• Strong communication and conceptual problem solving skills
• No active backlogs at time of joining', 'Round 1: Online Aptitude & Domain Assessment
Round 2: Technical Evaluation / Coding Round
Round 3: Technical Interview with Hiring Panel
Round 4: HR & Fitment Discussion', 'https://careerpath.demo/apply/job-40', '2026-12-11', '2026-09-22', 'ACTIVE', 'DEMO', 'CareerPath Demo Curated Data', 'https://careerpath.demo'),
(41, 'Junior Financial Analyst - Batch 2026', 12, 27, 17, 'Full-Time', 'Private', 'Hybrid', 'Bengaluru, India', 'Fresher', 1, '₹5.5 - ₹8.5 LPA', 'Exciting opportunity for motivated candidates to join our world-class team as Junior Financial Analyst. You will undergo rigorous technical training and participate in impactful real-world projects. DEMO DATA – Replace with verified official information before production use.', '• Participate in project deliverables and engineering sprints
• Collaborate with cross-functional domain teams
• Adhere to quality assurance guidelines and client SLAs
• Continuously enhance technical capabilities through internal certifications', '• Appropriate Degree (B.Tech / B.Sc / B.Com / MBBS / Pharmacy / Agriculture / Diploma)
• Minimum 60% or 6.0 CGPA throughout academic career
• Strong communication and conceptual problem solving skills
• No active backlogs at time of joining', 'Round 1: Online Aptitude & Domain Assessment
Round 2: Technical Evaluation / Coding Round
Round 3: Technical Interview with Hiring Panel
Round 4: HR & Fitment Discussion', 'https://careerpath.demo/apply/job-41', '2026-12-12', '2026-09-21', 'ACTIVE', 'DEMO', 'CareerPath Demo Curated Data', 'https://careerpath.demo'),
(42, 'Tax & Compliance Analyst - Batch 2026', 32, 28, 17, 'Full-Time', 'Private', 'Hybrid', 'Hyderabad, India', 'Fresher (B.Com / M.Com)', 1, '₹4.0 - ₹6.5 LPA', 'Exciting opportunity for motivated candidates to join our world-class team as Tax & Compliance Analyst. You will undergo rigorous technical training and participate in impactful real-world projects. DEMO DATA – Replace with verified official information before production use.', '• Participate in project deliverables and engineering sprints
• Collaborate with cross-functional domain teams
• Adhere to quality assurance guidelines and client SLAs
• Continuously enhance technical capabilities through internal certifications', '• Appropriate Degree (B.Tech / B.Sc / B.Com / MBBS / Pharmacy / Agriculture / Diploma)
• Minimum 60% or 6.0 CGPA throughout academic career
• Strong communication and conceptual problem solving skills
• No active backlogs at time of joining', 'Round 1: Online Aptitude & Domain Assessment
Round 2: Technical Evaluation / Coding Round
Round 3: Technical Interview with Hiring Panel
Round 4: HR & Fitment Discussion', 'https://careerpath.demo/apply/job-42', '2026-12-13', '2026-09-20', 'ACTIVE', 'DEMO', 'CareerPath Demo Curated Data', 'https://careerpath.demo'),
(43, 'Performance Marketing Associate - Batch 2026', 26, 29, 1, 'Full-Time', 'Startup', 'On-Site', 'Pune, India', 'Fresher', 1, '₹5.0 - ₹8.0 LPA', 'Exciting opportunity for motivated candidates to join our world-class team as Performance Marketing Associate. You will undergo rigorous technical training and participate in impactful real-world projects. DEMO DATA – Replace with verified official information before production use.', '• Participate in project deliverables and engineering sprints
• Collaborate with cross-functional domain teams
• Adhere to quality assurance guidelines and client SLAs
• Continuously enhance technical capabilities through internal certifications', '• Appropriate Degree (B.Tech / B.Sc / B.Com / MBBS / Pharmacy / Agriculture / Diploma)
• Minimum 60% or 6.0 CGPA throughout academic career
• Strong communication and conceptual problem solving skills
• No active backlogs at time of joining', 'Round 1: Online Aptitude & Domain Assessment
Round 2: Technical Evaluation / Coding Round
Round 3: Technical Interview with Hiring Panel
Round 4: HR & Fitment Discussion', 'https://careerpath.demo/apply/job-43', '2026-12-14', '2026-09-19', 'ACTIVE', 'DEMO', 'CareerPath Demo Curated Data', 'https://careerpath.demo'),
(44, 'Talent Acquisition Specialist - Batch 2026', 18, 30, 1, 'Full-Time', 'Private', 'Hybrid', 'Mumbai, India', 'Fresher', 1, '₹3.6 - ₹5.8 LPA', 'Exciting opportunity for motivated candidates to join our world-class team as Talent Acquisition Specialist. You will undergo rigorous technical training and participate in impactful real-world projects. DEMO DATA – Replace with verified official information before production use.', '• Participate in project deliverables and engineering sprints
• Collaborate with cross-functional domain teams
• Adhere to quality assurance guidelines and client SLAs
• Continuously enhance technical capabilities through internal certifications', '• Appropriate Degree (B.Tech / B.Sc / B.Com / MBBS / Pharmacy / Agriculture / Diploma)
• Minimum 60% or 6.0 CGPA throughout academic career
• Strong communication and conceptual problem solving skills
• No active backlogs at time of joining', 'Round 1: Online Aptitude & Domain Assessment
Round 2: Technical Evaluation / Coding Round
Round 3: Technical Interview with Hiring Panel
Round 4: HR & Fitment Discussion', 'https://careerpath.demo/apply/job-44', '2026-12-15', '2026-09-18', 'ACTIVE', 'DEMO', 'CareerPath Demo Curated Data', 'https://careerpath.demo'),
(45, 'Graduate Software Engineer - Batch 2025', 4, 1, 1, 'Full-Time', 'Private', 'Hybrid', 'Chennai, India', 'Fresher (0-1 Year)', 1, '₹4.5 - ₹7.0 LPA', 'Exciting opportunity for motivated candidates to join our world-class team as Graduate Software Engineer. You will undergo rigorous technical training and participate in impactful real-world projects. DEMO DATA – Replace with verified official information before production use.', '• Participate in project deliverables and engineering sprints
• Collaborate with cross-functional domain teams
• Adhere to quality assurance guidelines and client SLAs
• Continuously enhance technical capabilities through internal certifications', '• Appropriate Degree (B.Tech / B.Sc / B.Com / MBBS / Pharmacy / Agriculture / Diploma)
• Minimum 60% or 6.0 CGPA throughout academic career
• Strong communication and conceptual problem solving skills
• No active backlogs at time of joining', 'Round 1: Online Aptitude & Domain Assessment
Round 2: Technical Evaluation / Coding Round
Round 3: Technical Interview with Hiring Panel
Round 4: HR & Fitment Discussion', 'https://careerpath.demo/apply/job-45', '2026-12-16', '2026-10-02', 'ACTIVE', 'DEMO', 'CareerPath Demo Curated Data', 'https://careerpath.demo'),
(46, 'Associate Systems Engineer - Batch 2025', 5, 1, 1, 'Full-Time', 'Private', 'Hybrid', 'Delhi NCR, India', 'Fresher', 1, '₹4.0 - ₹6.5 LPA', 'Exciting opportunity for motivated candidates to join our world-class team as Associate Systems Engineer. You will undergo rigorous technical training and participate in impactful real-world projects. DEMO DATA – Replace with verified official information before production use.', '• Participate in project deliverables and engineering sprints
• Collaborate with cross-functional domain teams
• Adhere to quality assurance guidelines and client SLAs
• Continuously enhance technical capabilities through internal certifications', '• Appropriate Degree (B.Tech / B.Sc / B.Com / MBBS / Pharmacy / Agriculture / Diploma)
• Minimum 60% or 6.0 CGPA throughout academic career
• Strong communication and conceptual problem solving skills
• No active backlogs at time of joining', 'Round 1: Online Aptitude & Domain Assessment
Round 2: Technical Evaluation / Coding Round
Round 3: Technical Interview with Hiring Panel
Round 4: HR & Fitment Discussion', 'https://careerpath.demo/apply/job-46', '2026-12-17', '2026-10-01', 'ACTIVE', 'DEMO', 'CareerPath Demo Curated Data', 'https://careerpath.demo'),
(47, 'Junior Data Analyst - Batch 2025', 25, 2, 1, 'Full-Time', 'Private', 'Remote', 'Kolkata, India', 'Fresher to 1 Year', 1, '₹5.0 - ₹8.0 LPA', 'Exciting opportunity for motivated candidates to join our world-class team as Junior Data Analyst. You will undergo rigorous technical training and participate in impactful real-world projects. DEMO DATA – Replace with verified official information before production use.', '• Participate in project deliverables and engineering sprints
• Collaborate with cross-functional domain teams
• Adhere to quality assurance guidelines and client SLAs
• Continuously enhance technical capabilities through internal certifications', '• Appropriate Degree (B.Tech / B.Sc / B.Com / MBBS / Pharmacy / Agriculture / Diploma)
• Minimum 60% or 6.0 CGPA throughout academic career
• Strong communication and conceptual problem solving skills
• No active backlogs at time of joining', 'Round 1: Online Aptitude & Domain Assessment
Round 2: Technical Evaluation / Coding Round
Round 3: Technical Interview with Hiring Panel
Round 4: HR & Fitment Discussion', 'https://careerpath.demo/apply/job-47', '2026-12-18', '2026-09-30', 'ACTIVE', 'DEMO', 'CareerPath Demo Curated Data', 'https://careerpath.demo'),
(48, 'Business Intelligence Analyst - Batch 2025', 12, 2, 5, 'Full-Time', 'Private', 'Hybrid', 'Ahmedabad, India', 'Fresher to 2 Years', 1, '₹5.5 - ₹9.0 LPA', 'Exciting opportunity for motivated candidates to join our world-class team as Business Intelligence Analyst. You will undergo rigorous technical training and participate in impactful real-world projects. DEMO DATA – Replace with verified official information before production use.', '• Participate in project deliverables and engineering sprints
• Collaborate with cross-functional domain teams
• Adhere to quality assurance guidelines and client SLAs
• Continuously enhance technical capabilities through internal certifications', '• Appropriate Degree (B.Tech / B.Sc / B.Com / MBBS / Pharmacy / Agriculture / Diploma)
• Minimum 60% or 6.0 CGPA throughout academic career
• Strong communication and conceptual problem solving skills
• No active backlogs at time of joining', 'Round 1: Online Aptitude & Domain Assessment
Round 2: Technical Evaluation / Coding Round
Round 3: Technical Interview with Hiring Panel
Round 4: HR & Fitment Discussion', 'https://careerpath.demo/apply/job-48', '2026-12-19', '2026-09-29', 'ACTIVE', 'DEMO', 'CareerPath Demo Curated Data', 'https://careerpath.demo'),
(49, 'QA Automation Engineer - Batch 2025', 18, 3, 1, 'Full-Time', 'Private', 'Hybrid', 'Coimbatore, India', 'Fresher', 1, '₹4.0 - ₹6.0 LPA', 'Exciting opportunity for motivated candidates to join our world-class team as QA Automation Engineer. You will undergo rigorous technical training and participate in impactful real-world projects. DEMO DATA – Replace with verified official information before production use.', '• Participate in project deliverables and engineering sprints
• Collaborate with cross-functional domain teams
• Adhere to quality assurance guidelines and client SLAs
• Continuously enhance technical capabilities through internal certifications', '• Appropriate Degree (B.Tech / B.Sc / B.Com / MBBS / Pharmacy / Agriculture / Diploma)
• Minimum 60% or 6.0 CGPA throughout academic career
• Strong communication and conceptual problem solving skills
• No active backlogs at time of joining', 'Round 1: Online Aptitude & Domain Assessment
Round 2: Technical Evaluation / Coding Round
Round 3: Technical Interview with Hiring Panel
Round 4: HR & Fitment Discussion', 'https://careerpath.demo/apply/job-49', '2026-12-20', '2026-09-28', 'ACTIVE', 'DEMO', 'CareerPath Demo Curated Data', 'https://careerpath.demo'),
(50, 'Frontend React Developer - Batch 2025', 2, 4, 1, 'Full-Time', 'Startup', 'Remote', 'Chandigarh, India', 'Fresher', 1, '₹6.0 - ₹10.0 LPA', 'Exciting opportunity for motivated candidates to join our world-class team as Frontend React Developer. You will undergo rigorous technical training and participate in impactful real-world projects. DEMO DATA – Replace with verified official information before production use.', '• Participate in project deliverables and engineering sprints
• Collaborate with cross-functional domain teams
• Adhere to quality assurance guidelines and client SLAs
• Continuously enhance technical capabilities through internal certifications', '• Appropriate Degree (B.Tech / B.Sc / B.Com / MBBS / Pharmacy / Agriculture / Diploma)
• Minimum 60% or 6.0 CGPA throughout academic career
• Strong communication and conceptual problem solving skills
• No active backlogs at time of joining', 'Round 1: Online Aptitude & Domain Assessment
Round 2: Technical Evaluation / Coding Round
Round 3: Technical Interview with Hiring Panel
Round 4: HR & Fitment Discussion', 'https://careerpath.demo/apply/job-50', '2026-12-21', '2026-09-27', 'ACTIVE', 'DEMO', 'CareerPath Demo Curated Data', 'https://careerpath.demo'),
(51, 'Backend Node.js Engineer - Batch 2025', 26, 4, 1, 'Full-Time', 'Startup', 'Hybrid', 'Bengaluru, India', 'Fresher to 1 Year', 1, '₹7.0 - ₹12.0 LPA', 'Exciting opportunity for motivated candidates to join our world-class team as Backend Node.js Engineer. You will undergo rigorous technical training and participate in impactful real-world projects. DEMO DATA – Replace with verified official information before production use.', '• Participate in project deliverables and engineering sprints
• Collaborate with cross-functional domain teams
• Adhere to quality assurance guidelines and client SLAs
• Continuously enhance technical capabilities through internal certifications', '• Appropriate Degree (B.Tech / B.Sc / B.Com / MBBS / Pharmacy / Agriculture / Diploma)
• Minimum 60% or 6.0 CGPA throughout academic career
• Strong communication and conceptual problem solving skills
• No active backlogs at time of joining', 'Round 1: Online Aptitude & Domain Assessment
Round 2: Technical Evaluation / Coding Round
Round 3: Technical Interview with Hiring Panel
Round 4: HR & Fitment Discussion', 'https://careerpath.demo/apply/job-51', '2026-12-22', '2026-09-26', 'ACTIVE', 'DEMO', 'CareerPath Demo Curated Data', 'https://careerpath.demo'),
(52, 'Graduate Trainee - Mechanical Design - Batch 2025', 7, 9, 2, 'Full-Time', 'Private', 'On-Site', 'Hyderabad, India', 'Fresher', 1, '₹4.2 - ₹6.5 LPA', 'Exciting opportunity for motivated candidates to join our world-class team as Graduate Trainee - Mechanical Design. You will undergo rigorous technical training and participate in impactful real-world projects. DEMO DATA – Replace with verified official information before production use.', '• Participate in project deliverables and engineering sprints
• Collaborate with cross-functional domain teams
• Adhere to quality assurance guidelines and client SLAs
• Continuously enhance technical capabilities through internal certifications', '• Appropriate Degree (B.Tech / B.Sc / B.Com / MBBS / Pharmacy / Agriculture / Diploma)
• Minimum 60% or 6.0 CGPA throughout academic career
• Strong communication and conceptual problem solving skills
• No active backlogs at time of joining', 'Round 1: Online Aptitude & Domain Assessment
Round 2: Technical Evaluation / Coding Round
Round 3: Technical Interview with Hiring Panel
Round 4: HR & Fitment Discussion', 'https://careerpath.demo/apply/job-52', '2026-12-23', '2026-09-25', 'ACTIVE', 'DEMO', 'CareerPath Demo Curated Data', 'https://careerpath.demo'),
(53, 'Junior Design Engineer (CAD) - Batch 2025', 31, 9, 2, 'Full-Time', 'Private', 'On-Site', 'Pune, India', 'Fresher', 1, '₹4.0 - ₹6.2 LPA', 'Exciting opportunity for motivated candidates to join our world-class team as Junior Design Engineer (CAD). You will undergo rigorous technical training and participate in impactful real-world projects. DEMO DATA – Replace with verified official information before production use.', '• Participate in project deliverables and engineering sprints
• Collaborate with cross-functional domain teams
• Adhere to quality assurance guidelines and client SLAs
• Continuously enhance technical capabilities through internal certifications', '• Appropriate Degree (B.Tech / B.Sc / B.Com / MBBS / Pharmacy / Agriculture / Diploma)
• Minimum 60% or 6.0 CGPA throughout academic career
• Strong communication and conceptual problem solving skills
• No active backlogs at time of joining', 'Round 1: Online Aptitude & Domain Assessment
Round 2: Technical Evaluation / Coding Round
Round 3: Technical Interview with Hiring Panel
Round 4: HR & Fitment Discussion', 'https://careerpath.demo/apply/job-53', '2026-12-24', '2026-09-24', 'ACTIVE', 'DEMO', 'CareerPath Demo Curated Data', 'https://careerpath.demo'),
(54, 'Graduate Engineer Trainee - Site Execution - Batch 2025', 6, 14, 6, 'Full-Time', 'Private', 'On-Site', 'Mumbai, India', 'Fresher', 1, '₹4.5 - ₹6.5 LPA', 'Exciting opportunity for motivated candidates to join our world-class team as Graduate Engineer Trainee - Site Execution. You will undergo rigorous technical training and participate in impactful real-world projects. DEMO DATA – Replace with verified official information before production use.', '• Participate in project deliverables and engineering sprints
• Collaborate with cross-functional domain teams
• Adhere to quality assurance guidelines and client SLAs
• Continuously enhance technical capabilities through internal certifications', '• Appropriate Degree (B.Tech / B.Sc / B.Com / MBBS / Pharmacy / Agriculture / Diploma)
• Minimum 60% or 6.0 CGPA throughout academic career
• Strong communication and conceptual problem solving skills
• No active backlogs at time of joining', 'Round 1: Online Aptitude & Domain Assessment
Round 2: Technical Evaluation / Coding Round
Round 3: Technical Interview with Hiring Panel
Round 4: HR & Fitment Discussion', 'https://careerpath.demo/apply/job-54', '2026-12-25', '2026-09-23', 'ACTIVE', 'DEMO', 'CareerPath Demo Curated Data', 'https://careerpath.demo'),
(55, 'Structural Design Associate - Batch 2025', 6, 15, 6, 'Full-Time', 'Private', 'Hybrid', 'Chennai, India', 'Fresher to 1 Year', 1, '₹4.8 - ₹7.2 LPA', 'Exciting opportunity for motivated candidates to join our world-class team as Structural Design Associate. You will undergo rigorous technical training and participate in impactful real-world projects. DEMO DATA – Replace with verified official information before production use.', '• Participate in project deliverables and engineering sprints
• Collaborate with cross-functional domain teams
• Adhere to quality assurance guidelines and client SLAs
• Continuously enhance technical capabilities through internal certifications', '• Appropriate Degree (B.Tech / B.Sc / B.Com / MBBS / Pharmacy / Agriculture / Diploma)
• Minimum 60% or 6.0 CGPA throughout academic career
• Strong communication and conceptual problem solving skills
• No active backlogs at time of joining', 'Round 1: Online Aptitude & Domain Assessment
Round 2: Technical Evaluation / Coding Round
Round 3: Technical Interview with Hiring Panel
Round 4: HR & Fitment Discussion', 'https://careerpath.demo/apply/job-55', '2026-12-26', '2026-09-22', 'ACTIVE', 'DEMO', 'CareerPath Demo Curated Data', 'https://careerpath.demo'),
(56, 'Graduate Trainee Engineer (Electronics) - Batch 2025', 14, 17, 18, 'Full-Time', 'Government / PSU', 'On-Site', 'Delhi NCR, India', 'Fresher', 1, '₹6.5 - ₹9.0 LPA', 'Exciting opportunity for motivated candidates to join our world-class team as Graduate Trainee Engineer (Electronics). You will undergo rigorous technical training and participate in impactful real-world projects. DEMO DATA – Replace with verified official information before production use.', '• Participate in project deliverables and engineering sprints
• Collaborate with cross-functional domain teams
• Adhere to quality assurance guidelines and client SLAs
• Continuously enhance technical capabilities through internal certifications', '• Appropriate Degree (B.Tech / B.Sc / B.Com / MBBS / Pharmacy / Agriculture / Diploma)
• Minimum 60% or 6.0 CGPA throughout academic career
• Strong communication and conceptual problem solving skills
• No active backlogs at time of joining', 'Round 1: Online Aptitude & Domain Assessment
Round 2: Technical Evaluation / Coding Round
Round 3: Technical Interview with Hiring Panel
Round 4: HR & Fitment Discussion', 'https://careerpath.demo/apply/job-56', '2026-12-27', '2026-09-21', 'ACTIVE', 'DEMO', 'CareerPath Demo Curated Data', 'https://careerpath.demo'),
(57, 'Scientist / Engineer SC (Computer Science) - Batch 2025', 15, 1, 18, 'Full-Time', 'Government / PSU', 'On-Site', 'Kolkata, India', 'Fresher (ICRB Exam)', 1, 'Level 10 (₹56,100 basic + DA + HRA)', 'Exciting opportunity for motivated candidates to join our world-class team as Scientist / Engineer SC (Computer Science). You will undergo rigorous technical training and participate in impactful real-world projects. DEMO DATA – Replace with verified official information before production use.', '• Participate in project deliverables and engineering sprints
• Collaborate with cross-functional domain teams
• Adhere to quality assurance guidelines and client SLAs
• Continuously enhance technical capabilities through internal certifications', '• Appropriate Degree (B.Tech / B.Sc / B.Com / MBBS / Pharmacy / Agriculture / Diploma)
• Minimum 60% or 6.0 CGPA throughout academic career
• Strong communication and conceptual problem solving skills
• No active backlogs at time of joining', 'Round 1: Online Aptitude & Domain Assessment
Round 2: Technical Evaluation / Coding Round
Round 3: Technical Interview with Hiring Panel
Round 4: HR & Fitment Discussion', 'https://careerpath.demo/apply/job-57', '2026-12-28', '2026-09-20', 'ACTIVE', 'DEMO', 'CareerPath Demo Curated Data', 'https://careerpath.demo'),
(58, 'Agriculture Field Officer Scale-1 - Batch 2025', 24, 20, 18, 'Full-Time', 'Government / PSU', 'On-Site', 'Ahmedabad, India', 'Fresher (IBPS SO Exam)', 1, '₹48,000 - ₹65,000 / month', 'Exciting opportunity for motivated candidates to join our world-class team as Agriculture Field Officer Scale-1. You will undergo rigorous technical training and participate in impactful real-world projects. DEMO DATA – Replace with verified official information before production use.', '• Participate in project deliverables and engineering sprints
• Collaborate with cross-functional domain teams
• Adhere to quality assurance guidelines and client SLAs
• Continuously enhance technical capabilities through internal certifications', '• Appropriate Degree (B.Tech / B.Sc / B.Com / MBBS / Pharmacy / Agriculture / Diploma)
• Minimum 60% or 6.0 CGPA throughout academic career
• Strong communication and conceptual problem solving skills
• No active backlogs at time of joining', 'Round 1: Online Aptitude & Domain Assessment
Round 2: Technical Evaluation / Coding Round
Round 3: Technical Interview with Hiring Panel
Round 4: HR & Fitment Discussion', 'https://careerpath.demo/apply/job-58', '2026-12-29', '2026-09-19', 'ACTIVE', 'DEMO', 'CareerPath Demo Curated Data', 'https://careerpath.demo'),
(59, 'Trainee Agronomist - Field Operations - Batch 2025', 10, 21, 4, 'Full-Time', 'Private', 'On-Site', 'Coimbatore, India', 'Fresher', 1, '₹3.8 - ₹5.8 LPA', 'Exciting opportunity for motivated candidates to join our world-class team as Trainee Agronomist - Field Operations. You will undergo rigorous technical training and participate in impactful real-world projects. DEMO DATA – Replace with verified official information before production use.', '• Participate in project deliverables and engineering sprints
• Collaborate with cross-functional domain teams
• Adhere to quality assurance guidelines and client SLAs
• Continuously enhance technical capabilities through internal certifications', '• Appropriate Degree (B.Tech / B.Sc / B.Com / MBBS / Pharmacy / Agriculture / Diploma)
• Minimum 60% or 6.0 CGPA throughout academic career
• Strong communication and conceptual problem solving skills
• No active backlogs at time of joining', 'Round 1: Online Aptitude & Domain Assessment
Round 2: Technical Evaluation / Coding Round
Round 3: Technical Interview with Hiring Panel
Round 4: HR & Fitment Discussion', 'https://careerpath.demo/apply/job-59', '2026-12-30', '2026-09-18', 'ACTIVE', 'DEMO', 'CareerPath Demo Curated Data', 'https://careerpath.demo'),
(60, 'Crop Protection Field Executive - Batch 2025', 11, 21, 4, 'Full-Time', 'MNC', 'On-Site', 'Chandigarh, India', 'Fresher', 1, '₹4.2 - ₹6.0 LPA', 'Exciting opportunity for motivated candidates to join our world-class team as Crop Protection Field Executive. You will undergo rigorous technical training and participate in impactful real-world projects. DEMO DATA – Replace with verified official information before production use.', '• Participate in project deliverables and engineering sprints
• Collaborate with cross-functional domain teams
• Adhere to quality assurance guidelines and client SLAs
• Continuously enhance technical capabilities through internal certifications', '• Appropriate Degree (B.Tech / B.Sc / B.Com / MBBS / Pharmacy / Agriculture / Diploma)
• Minimum 60% or 6.0 CGPA throughout academic career
• Strong communication and conceptual problem solving skills
• No active backlogs at time of joining', 'Round 1: Online Aptitude & Domain Assessment
Round 2: Technical Evaluation / Coding Round
Round 3: Technical Interview with Hiring Panel
Round 4: HR & Fitment Discussion', 'https://careerpath.demo/apply/job-60', '2026-11-01', '2026-10-02', 'ACTIVE', 'DEMO', 'CareerPath Demo Curated Data', 'https://careerpath.demo'),
(61, 'Drug Safety Associate (Pharmacovigilance) - Batch 2025', 8, 25, 3, 'Full-Time', 'Private', 'Hybrid', 'Bengaluru, India', 'Fresher (B.Pharm / M.Pharm)', 1, '₹3.8 - ₹5.5 LPA', 'Exciting opportunity for motivated candidates to join our world-class team as Drug Safety Associate (Pharmacovigilance). You will undergo rigorous technical training and participate in impactful real-world projects. DEMO DATA – Replace with verified official information before production use.', '• Participate in project deliverables and engineering sprints
• Collaborate with cross-functional domain teams
• Adhere to quality assurance guidelines and client SLAs
• Continuously enhance technical capabilities through internal certifications', '• Appropriate Degree (B.Tech / B.Sc / B.Com / MBBS / Pharmacy / Agriculture / Diploma)
• Minimum 60% or 6.0 CGPA throughout academic career
• Strong communication and conceptual problem solving skills
• No active backlogs at time of joining', 'Round 1: Online Aptitude & Domain Assessment
Round 2: Technical Evaluation / Coding Round
Round 3: Technical Interview with Hiring Panel
Round 4: HR & Fitment Discussion', 'https://careerpath.demo/apply/job-61', '2026-11-02', '2026-10-01', 'ACTIVE', 'DEMO', 'CareerPath Demo Curated Data', 'https://careerpath.demo'),
(62, 'Clinical Data Coordinator - Batch 2025', 9, 24, 3, 'Full-Time', 'Private', 'Hybrid', 'Hyderabad, India', 'Fresher', 1, '₹3.6 - ₹5.2 LPA', 'Exciting opportunity for motivated candidates to join our world-class team as Clinical Data Coordinator. You will undergo rigorous technical training and participate in impactful real-world projects. DEMO DATA – Replace with verified official information before production use.', '• Participate in project deliverables and engineering sprints
• Collaborate with cross-functional domain teams
• Adhere to quality assurance guidelines and client SLAs
• Continuously enhance technical capabilities through internal certifications', '• Appropriate Degree (B.Tech / B.Sc / B.Com / MBBS / Pharmacy / Agriculture / Diploma)
• Minimum 60% or 6.0 CGPA throughout academic career
• Strong communication and conceptual problem solving skills
• No active backlogs at time of joining', 'Round 1: Online Aptitude & Domain Assessment
Round 2: Technical Evaluation / Coding Round
Round 3: Technical Interview with Hiring Panel
Round 4: HR & Fitment Discussion', 'https://careerpath.demo/apply/job-62', '2026-11-03', '2026-09-30', 'ACTIVE', 'DEMO', 'CareerPath Demo Curated Data', 'https://careerpath.demo'),
(63, 'Junior Financial Analyst - Batch 2025', 13, 27, 17, 'Full-Time', 'Private', 'Hybrid', 'Pune, India', 'Fresher', 1, '₹5.5 - ₹8.5 LPA', 'Exciting opportunity for motivated candidates to join our world-class team as Junior Financial Analyst. You will undergo rigorous technical training and participate in impactful real-world projects. DEMO DATA – Replace with verified official information before production use.', '• Participate in project deliverables and engineering sprints
• Collaborate with cross-functional domain teams
• Adhere to quality assurance guidelines and client SLAs
• Continuously enhance technical capabilities through internal certifications', '• Appropriate Degree (B.Tech / B.Sc / B.Com / MBBS / Pharmacy / Agriculture / Diploma)
• Minimum 60% or 6.0 CGPA throughout academic career
• Strong communication and conceptual problem solving skills
• No active backlogs at time of joining', 'Round 1: Online Aptitude & Domain Assessment
Round 2: Technical Evaluation / Coding Round
Round 3: Technical Interview with Hiring Panel
Round 4: HR & Fitment Discussion', 'https://careerpath.demo/apply/job-63', '2026-11-04', '2026-09-29', 'ACTIVE', 'DEMO', 'CareerPath Demo Curated Data', 'https://careerpath.demo'),
(64, 'Tax & Compliance Analyst - Batch 2025', 1, 28, 17, 'Full-Time', 'Private', 'Hybrid', 'Mumbai, India', 'Fresher (B.Com / M.Com)', 1, '₹4.0 - ₹6.5 LPA', 'Exciting opportunity for motivated candidates to join our world-class team as Tax & Compliance Analyst. You will undergo rigorous technical training and participate in impactful real-world projects. DEMO DATA – Replace with verified official information before production use.', '• Participate in project deliverables and engineering sprints
• Collaborate with cross-functional domain teams
• Adhere to quality assurance guidelines and client SLAs
• Continuously enhance technical capabilities through internal certifications', '• Appropriate Degree (B.Tech / B.Sc / B.Com / MBBS / Pharmacy / Agriculture / Diploma)
• Minimum 60% or 6.0 CGPA throughout academic career
• Strong communication and conceptual problem solving skills
• No active backlogs at time of joining', 'Round 1: Online Aptitude & Domain Assessment
Round 2: Technical Evaluation / Coding Round
Round 3: Technical Interview with Hiring Panel
Round 4: HR & Fitment Discussion', 'https://careerpath.demo/apply/job-64', '2026-11-05', '2026-09-28', 'ACTIVE', 'DEMO', 'CareerPath Demo Curated Data', 'https://careerpath.demo'),
(65, 'Performance Marketing Associate - Batch 2025', 27, 29, 1, 'Full-Time', 'Startup', 'On-Site', 'Chennai, India', 'Fresher', 1, '₹5.0 - ₹8.0 LPA', 'Exciting opportunity for motivated candidates to join our world-class team as Performance Marketing Associate. You will undergo rigorous technical training and participate in impactful real-world projects. DEMO DATA – Replace with verified official information before production use.', '• Participate in project deliverables and engineering sprints
• Collaborate with cross-functional domain teams
• Adhere to quality assurance guidelines and client SLAs
• Continuously enhance technical capabilities through internal certifications', '• Appropriate Degree (B.Tech / B.Sc / B.Com / MBBS / Pharmacy / Agriculture / Diploma)
• Minimum 60% or 6.0 CGPA throughout academic career
• Strong communication and conceptual problem solving skills
• No active backlogs at time of joining', 'Round 1: Online Aptitude & Domain Assessment
Round 2: Technical Evaluation / Coding Round
Round 3: Technical Interview with Hiring Panel
Round 4: HR & Fitment Discussion', 'https://careerpath.demo/apply/job-65', '2026-11-06', '2026-09-27', 'ACTIVE', 'DEMO', 'CareerPath Demo Curated Data', 'https://careerpath.demo'),
(66, 'Talent Acquisition Specialist - Batch 2025', 19, 30, 1, 'Full-Time', 'Private', 'Hybrid', 'Delhi NCR, India', 'Fresher', 1, '₹3.6 - ₹5.8 LPA', 'Exciting opportunity for motivated candidates to join our world-class team as Talent Acquisition Specialist. You will undergo rigorous technical training and participate in impactful real-world projects. DEMO DATA – Replace with verified official information before production use.', '• Participate in project deliverables and engineering sprints
• Collaborate with cross-functional domain teams
• Adhere to quality assurance guidelines and client SLAs
• Continuously enhance technical capabilities through internal certifications', '• Appropriate Degree (B.Tech / B.Sc / B.Com / MBBS / Pharmacy / Agriculture / Diploma)
• Minimum 60% or 6.0 CGPA throughout academic career
• Strong communication and conceptual problem solving skills
• No active backlogs at time of joining', 'Round 1: Online Aptitude & Domain Assessment
Round 2: Technical Evaluation / Coding Round
Round 3: Technical Interview with Hiring Panel
Round 4: HR & Fitment Discussion', 'https://careerpath.demo/apply/job-66', '2026-11-07', '2026-09-26', 'ACTIVE', 'DEMO', 'CareerPath Demo Curated Data', 'https://careerpath.demo'),
(67, 'Graduate Software Engineer - Batch 2026', 5, 1, 1, 'Full-Time', 'Private', 'Hybrid', 'Kolkata, India', 'Fresher (0-1 Year)', 1, '₹4.5 - ₹7.0 LPA', 'Exciting opportunity for motivated candidates to join our world-class team as Graduate Software Engineer. You will undergo rigorous technical training and participate in impactful real-world projects. DEMO DATA – Replace with verified official information before production use.', '• Participate in project deliverables and engineering sprints
• Collaborate with cross-functional domain teams
• Adhere to quality assurance guidelines and client SLAs
• Continuously enhance technical capabilities through internal certifications', '• Appropriate Degree (B.Tech / B.Sc / B.Com / MBBS / Pharmacy / Agriculture / Diploma)
• Minimum 60% or 6.0 CGPA throughout academic career
• Strong communication and conceptual problem solving skills
• No active backlogs at time of joining', 'Round 1: Online Aptitude & Domain Assessment
Round 2: Technical Evaluation / Coding Round
Round 3: Technical Interview with Hiring Panel
Round 4: HR & Fitment Discussion', 'https://careerpath.demo/apply/job-67', '2026-11-08', '2026-09-25', 'ACTIVE', 'DEMO', 'CareerPath Demo Curated Data', 'https://careerpath.demo'),
(68, 'Associate Systems Engineer - Batch 2026', 6, 1, 1, 'Full-Time', 'Private', 'Hybrid', 'Ahmedabad, India', 'Fresher', 1, '₹4.0 - ₹6.5 LPA', 'Exciting opportunity for motivated candidates to join our world-class team as Associate Systems Engineer. You will undergo rigorous technical training and participate in impactful real-world projects. DEMO DATA – Replace with verified official information before production use.', '• Participate in project deliverables and engineering sprints
• Collaborate with cross-functional domain teams
• Adhere to quality assurance guidelines and client SLAs
• Continuously enhance technical capabilities through internal certifications', '• Appropriate Degree (B.Tech / B.Sc / B.Com / MBBS / Pharmacy / Agriculture / Diploma)
• Minimum 60% or 6.0 CGPA throughout academic career
• Strong communication and conceptual problem solving skills
• No active backlogs at time of joining', 'Round 1: Online Aptitude & Domain Assessment
Round 2: Technical Evaluation / Coding Round
Round 3: Technical Interview with Hiring Panel
Round 4: HR & Fitment Discussion', 'https://careerpath.demo/apply/job-68', '2026-11-09', '2026-09-24', 'ACTIVE', 'DEMO', 'CareerPath Demo Curated Data', 'https://careerpath.demo'),
(69, 'Junior Data Analyst - Batch 2026', 26, 2, 1, 'Full-Time', 'Private', 'Remote', 'Coimbatore, India', 'Fresher to 1 Year', 1, '₹5.0 - ₹8.0 LPA', 'Exciting opportunity for motivated candidates to join our world-class team as Junior Data Analyst. You will undergo rigorous technical training and participate in impactful real-world projects. DEMO DATA – Replace with verified official information before production use.', '• Participate in project deliverables and engineering sprints
• Collaborate with cross-functional domain teams
• Adhere to quality assurance guidelines and client SLAs
• Continuously enhance technical capabilities through internal certifications', '• Appropriate Degree (B.Tech / B.Sc / B.Com / MBBS / Pharmacy / Agriculture / Diploma)
• Minimum 60% or 6.0 CGPA throughout academic career
• Strong communication and conceptual problem solving skills
• No active backlogs at time of joining', 'Round 1: Online Aptitude & Domain Assessment
Round 2: Technical Evaluation / Coding Round
Round 3: Technical Interview with Hiring Panel
Round 4: HR & Fitment Discussion', 'https://careerpath.demo/apply/job-69', '2026-11-10', '2026-09-23', 'ACTIVE', 'DEMO', 'CareerPath Demo Curated Data', 'https://careerpath.demo'),
(70, 'Business Intelligence Analyst - Batch 2026', 13, 2, 5, 'Full-Time', 'Private', 'Hybrid', 'Chandigarh, India', 'Fresher to 2 Years', 1, '₹5.5 - ₹9.0 LPA', 'Exciting opportunity for motivated candidates to join our world-class team as Business Intelligence Analyst. You will undergo rigorous technical training and participate in impactful real-world projects. DEMO DATA – Replace with verified official information before production use.', '• Participate in project deliverables and engineering sprints
• Collaborate with cross-functional domain teams
• Adhere to quality assurance guidelines and client SLAs
• Continuously enhance technical capabilities through internal certifications', '• Appropriate Degree (B.Tech / B.Sc / B.Com / MBBS / Pharmacy / Agriculture / Diploma)
• Minimum 60% or 6.0 CGPA throughout academic career
• Strong communication and conceptual problem solving skills
• No active backlogs at time of joining', 'Round 1: Online Aptitude & Domain Assessment
Round 2: Technical Evaluation / Coding Round
Round 3: Technical Interview with Hiring Panel
Round 4: HR & Fitment Discussion', 'https://careerpath.demo/apply/job-70', '2026-11-11', '2026-09-22', 'ACTIVE', 'DEMO', 'CareerPath Demo Curated Data', 'https://careerpath.demo'),
(71, 'QA Automation Engineer - Batch 2026', 19, 3, 1, 'Full-Time', 'Private', 'Hybrid', 'Bengaluru, India', 'Fresher', 1, '₹4.0 - ₹6.0 LPA', 'Exciting opportunity for motivated candidates to join our world-class team as QA Automation Engineer. You will undergo rigorous technical training and participate in impactful real-world projects. DEMO DATA – Replace with verified official information before production use.', '• Participate in project deliverables and engineering sprints
• Collaborate with cross-functional domain teams
• Adhere to quality assurance guidelines and client SLAs
• Continuously enhance technical capabilities through internal certifications', '• Appropriate Degree (B.Tech / B.Sc / B.Com / MBBS / Pharmacy / Agriculture / Diploma)
• Minimum 60% or 6.0 CGPA throughout academic career
• Strong communication and conceptual problem solving skills
• No active backlogs at time of joining', 'Round 1: Online Aptitude & Domain Assessment
Round 2: Technical Evaluation / Coding Round
Round 3: Technical Interview with Hiring Panel
Round 4: HR & Fitment Discussion', 'https://careerpath.demo/apply/job-71', '2026-11-12', '2026-09-21', 'ACTIVE', 'DEMO', 'CareerPath Demo Curated Data', 'https://careerpath.demo'),
(72, 'Frontend React Developer - Batch 2026', 3, 4, 1, 'Full-Time', 'Startup', 'Remote', 'Hyderabad, India', 'Fresher', 1, '₹6.0 - ₹10.0 LPA', 'Exciting opportunity for motivated candidates to join our world-class team as Frontend React Developer. You will undergo rigorous technical training and participate in impactful real-world projects. DEMO DATA – Replace with verified official information before production use.', '• Participate in project deliverables and engineering sprints
• Collaborate with cross-functional domain teams
• Adhere to quality assurance guidelines and client SLAs
• Continuously enhance technical capabilities through internal certifications', '• Appropriate Degree (B.Tech / B.Sc / B.Com / MBBS / Pharmacy / Agriculture / Diploma)
• Minimum 60% or 6.0 CGPA throughout academic career
• Strong communication and conceptual problem solving skills
• No active backlogs at time of joining', 'Round 1: Online Aptitude & Domain Assessment
Round 2: Technical Evaluation / Coding Round
Round 3: Technical Interview with Hiring Panel
Round 4: HR & Fitment Discussion', 'https://careerpath.demo/apply/job-72', '2026-11-13', '2026-09-20', 'ACTIVE', 'DEMO', 'CareerPath Demo Curated Data', 'https://careerpath.demo'),
(73, 'Backend Node.js Engineer - Batch 2026', 27, 4, 1, 'Full-Time', 'Startup', 'Hybrid', 'Pune, India', 'Fresher to 1 Year', 1, '₹7.0 - ₹12.0 LPA', 'Exciting opportunity for motivated candidates to join our world-class team as Backend Node.js Engineer. You will undergo rigorous technical training and participate in impactful real-world projects. DEMO DATA – Replace with verified official information before production use.', '• Participate in project deliverables and engineering sprints
• Collaborate with cross-functional domain teams
• Adhere to quality assurance guidelines and client SLAs
• Continuously enhance technical capabilities through internal certifications', '• Appropriate Degree (B.Tech / B.Sc / B.Com / MBBS / Pharmacy / Agriculture / Diploma)
• Minimum 60% or 6.0 CGPA throughout academic career
• Strong communication and conceptual problem solving skills
• No active backlogs at time of joining', 'Round 1: Online Aptitude & Domain Assessment
Round 2: Technical Evaluation / Coding Round
Round 3: Technical Interview with Hiring Panel
Round 4: HR & Fitment Discussion', 'https://careerpath.demo/apply/job-73', '2026-11-14', '2026-09-19', 'ACTIVE', 'DEMO', 'CareerPath Demo Curated Data', 'https://careerpath.demo'),
(74, 'Graduate Trainee - Mechanical Design - Batch 2026', 8, 9, 2, 'Full-Time', 'Private', 'On-Site', 'Mumbai, India', 'Fresher', 1, '₹4.2 - ₹6.5 LPA', 'Exciting opportunity for motivated candidates to join our world-class team as Graduate Trainee - Mechanical Design. You will undergo rigorous technical training and participate in impactful real-world projects. DEMO DATA – Replace with verified official information before production use.', '• Participate in project deliverables and engineering sprints
• Collaborate with cross-functional domain teams
• Adhere to quality assurance guidelines and client SLAs
• Continuously enhance technical capabilities through internal certifications', '• Appropriate Degree (B.Tech / B.Sc / B.Com / MBBS / Pharmacy / Agriculture / Diploma)
• Minimum 60% or 6.0 CGPA throughout academic career
• Strong communication and conceptual problem solving skills
• No active backlogs at time of joining', 'Round 1: Online Aptitude & Domain Assessment
Round 2: Technical Evaluation / Coding Round
Round 3: Technical Interview with Hiring Panel
Round 4: HR & Fitment Discussion', 'https://careerpath.demo/apply/job-74', '2026-11-15', '2026-09-18', 'ACTIVE', 'DEMO', 'CareerPath Demo Curated Data', 'https://careerpath.demo'),
(75, 'Junior Design Engineer (CAD) - Batch 2026', 32, 9, 2, 'Full-Time', 'Private', 'On-Site', 'Chennai, India', 'Fresher', 1, '₹4.0 - ₹6.2 LPA', 'Exciting opportunity for motivated candidates to join our world-class team as Junior Design Engineer (CAD). You will undergo rigorous technical training and participate in impactful real-world projects. DEMO DATA – Replace with verified official information before production use.', '• Participate in project deliverables and engineering sprints
• Collaborate with cross-functional domain teams
• Adhere to quality assurance guidelines and client SLAs
• Continuously enhance technical capabilities through internal certifications', '• Appropriate Degree (B.Tech / B.Sc / B.Com / MBBS / Pharmacy / Agriculture / Diploma)
• Minimum 60% or 6.0 CGPA throughout academic career
• Strong communication and conceptual problem solving skills
• No active backlogs at time of joining', 'Round 1: Online Aptitude & Domain Assessment
Round 2: Technical Evaluation / Coding Round
Round 3: Technical Interview with Hiring Panel
Round 4: HR & Fitment Discussion', 'https://careerpath.demo/apply/job-75', '2026-11-16', '2026-10-02', 'ACTIVE', 'DEMO', 'CareerPath Demo Curated Data', 'https://careerpath.demo'),
(76, 'Graduate Engineer Trainee - Site Execution - Batch 2026', 7, 14, 6, 'Full-Time', 'Private', 'On-Site', 'Delhi NCR, India', 'Fresher', 1, '₹4.5 - ₹6.5 LPA', 'Exciting opportunity for motivated candidates to join our world-class team as Graduate Engineer Trainee - Site Execution. You will undergo rigorous technical training and participate in impactful real-world projects. DEMO DATA – Replace with verified official information before production use.', '• Participate in project deliverables and engineering sprints
• Collaborate with cross-functional domain teams
• Adhere to quality assurance guidelines and client SLAs
• Continuously enhance technical capabilities through internal certifications', '• Appropriate Degree (B.Tech / B.Sc / B.Com / MBBS / Pharmacy / Agriculture / Diploma)
• Minimum 60% or 6.0 CGPA throughout academic career
• Strong communication and conceptual problem solving skills
• No active backlogs at time of joining', 'Round 1: Online Aptitude & Domain Assessment
Round 2: Technical Evaluation / Coding Round
Round 3: Technical Interview with Hiring Panel
Round 4: HR & Fitment Discussion', 'https://careerpath.demo/apply/job-76', '2026-11-17', '2026-10-01', 'ACTIVE', 'DEMO', 'CareerPath Demo Curated Data', 'https://careerpath.demo'),
(77, 'Structural Design Associate - Batch 2026', 7, 15, 6, 'Full-Time', 'Private', 'Hybrid', 'Kolkata, India', 'Fresher to 1 Year', 1, '₹4.8 - ₹7.2 LPA', 'Exciting opportunity for motivated candidates to join our world-class team as Structural Design Associate. You will undergo rigorous technical training and participate in impactful real-world projects. DEMO DATA – Replace with verified official information before production use.', '• Participate in project deliverables and engineering sprints
• Collaborate with cross-functional domain teams
• Adhere to quality assurance guidelines and client SLAs
• Continuously enhance technical capabilities through internal certifications', '• Appropriate Degree (B.Tech / B.Sc / B.Com / MBBS / Pharmacy / Agriculture / Diploma)
• Minimum 60% or 6.0 CGPA throughout academic career
• Strong communication and conceptual problem solving skills
• No active backlogs at time of joining', 'Round 1: Online Aptitude & Domain Assessment
Round 2: Technical Evaluation / Coding Round
Round 3: Technical Interview with Hiring Panel
Round 4: HR & Fitment Discussion', 'https://careerpath.demo/apply/job-77', '2026-11-18', '2026-09-30', 'ACTIVE', 'DEMO', 'CareerPath Demo Curated Data', 'https://careerpath.demo'),
(78, 'Graduate Trainee Engineer (Electronics) - Batch 2026', 15, 17, 18, 'Full-Time', 'Government / PSU', 'On-Site', 'Ahmedabad, India', 'Fresher', 1, '₹6.5 - ₹9.0 LPA', 'Exciting opportunity for motivated candidates to join our world-class team as Graduate Trainee Engineer (Electronics). You will undergo rigorous technical training and participate in impactful real-world projects. DEMO DATA – Replace with verified official information before production use.', '• Participate in project deliverables and engineering sprints
• Collaborate with cross-functional domain teams
• Adhere to quality assurance guidelines and client SLAs
• Continuously enhance technical capabilities through internal certifications', '• Appropriate Degree (B.Tech / B.Sc / B.Com / MBBS / Pharmacy / Agriculture / Diploma)
• Minimum 60% or 6.0 CGPA throughout academic career
• Strong communication and conceptual problem solving skills
• No active backlogs at time of joining', 'Round 1: Online Aptitude & Domain Assessment
Round 2: Technical Evaluation / Coding Round
Round 3: Technical Interview with Hiring Panel
Round 4: HR & Fitment Discussion', 'https://careerpath.demo/apply/job-78', '2026-11-19', '2026-09-29', 'ACTIVE', 'DEMO', 'CareerPath Demo Curated Data', 'https://careerpath.demo'),
(79, 'Scientist / Engineer SC (Computer Science) - Batch 2026', 16, 1, 18, 'Full-Time', 'Government / PSU', 'On-Site', 'Coimbatore, India', 'Fresher (ICRB Exam)', 1, 'Level 10 (₹56,100 basic + DA + HRA)', 'Exciting opportunity for motivated candidates to join our world-class team as Scientist / Engineer SC (Computer Science). You will undergo rigorous technical training and participate in impactful real-world projects. DEMO DATA – Replace with verified official information before production use.', '• Participate in project deliverables and engineering sprints
• Collaborate with cross-functional domain teams
• Adhere to quality assurance guidelines and client SLAs
• Continuously enhance technical capabilities through internal certifications', '• Appropriate Degree (B.Tech / B.Sc / B.Com / MBBS / Pharmacy / Agriculture / Diploma)
• Minimum 60% or 6.0 CGPA throughout academic career
• Strong communication and conceptual problem solving skills
• No active backlogs at time of joining', 'Round 1: Online Aptitude & Domain Assessment
Round 2: Technical Evaluation / Coding Round
Round 3: Technical Interview with Hiring Panel
Round 4: HR & Fitment Discussion', 'https://careerpath.demo/apply/job-79', '2026-11-20', '2026-09-28', 'ACTIVE', 'DEMO', 'CareerPath Demo Curated Data', 'https://careerpath.demo'),
(80, 'Agriculture Field Officer Scale-1 - Batch 2026', 25, 20, 18, 'Full-Time', 'Government / PSU', 'On-Site', 'Chandigarh, India', 'Fresher (IBPS SO Exam)', 1, '₹48,000 - ₹65,000 / month', 'Exciting opportunity for motivated candidates to join our world-class team as Agriculture Field Officer Scale-1. You will undergo rigorous technical training and participate in impactful real-world projects. DEMO DATA – Replace with verified official information before production use.', '• Participate in project deliverables and engineering sprints
• Collaborate with cross-functional domain teams
• Adhere to quality assurance guidelines and client SLAs
• Continuously enhance technical capabilities through internal certifications', '• Appropriate Degree (B.Tech / B.Sc / B.Com / MBBS / Pharmacy / Agriculture / Diploma)
• Minimum 60% or 6.0 CGPA throughout academic career
• Strong communication and conceptual problem solving skills
• No active backlogs at time of joining', 'Round 1: Online Aptitude & Domain Assessment
Round 2: Technical Evaluation / Coding Round
Round 3: Technical Interview with Hiring Panel
Round 4: HR & Fitment Discussion', 'https://careerpath.demo/apply/job-80', '2026-11-21', '2026-09-27', 'ACTIVE', 'DEMO', 'CareerPath Demo Curated Data', 'https://careerpath.demo'),
(81, 'Trainee Agronomist - Field Operations - Batch 2026', 11, 21, 4, 'Full-Time', 'Private', 'On-Site', 'Bengaluru, India', 'Fresher', 1, '₹3.8 - ₹5.8 LPA', 'Exciting opportunity for motivated candidates to join our world-class team as Trainee Agronomist - Field Operations. You will undergo rigorous technical training and participate in impactful real-world projects. DEMO DATA – Replace with verified official information before production use.', '• Participate in project deliverables and engineering sprints
• Collaborate with cross-functional domain teams
• Adhere to quality assurance guidelines and client SLAs
• Continuously enhance technical capabilities through internal certifications', '• Appropriate Degree (B.Tech / B.Sc / B.Com / MBBS / Pharmacy / Agriculture / Diploma)
• Minimum 60% or 6.0 CGPA throughout academic career
• Strong communication and conceptual problem solving skills
• No active backlogs at time of joining', 'Round 1: Online Aptitude & Domain Assessment
Round 2: Technical Evaluation / Coding Round
Round 3: Technical Interview with Hiring Panel
Round 4: HR & Fitment Discussion', 'https://careerpath.demo/apply/job-81', '2026-11-22', '2026-09-26', 'ACTIVE', 'DEMO', 'CareerPath Demo Curated Data', 'https://careerpath.demo'),
(82, 'Crop Protection Field Executive - Batch 2026', 12, 21, 4, 'Full-Time', 'MNC', 'On-Site', 'Hyderabad, India', 'Fresher', 1, '₹4.2 - ₹6.0 LPA', 'Exciting opportunity for motivated candidates to join our world-class team as Crop Protection Field Executive. You will undergo rigorous technical training and participate in impactful real-world projects. DEMO DATA – Replace with verified official information before production use.', '• Participate in project deliverables and engineering sprints
• Collaborate with cross-functional domain teams
• Adhere to quality assurance guidelines and client SLAs
• Continuously enhance technical capabilities through internal certifications', '• Appropriate Degree (B.Tech / B.Sc / B.Com / MBBS / Pharmacy / Agriculture / Diploma)
• Minimum 60% or 6.0 CGPA throughout academic career
• Strong communication and conceptual problem solving skills
• No active backlogs at time of joining', 'Round 1: Online Aptitude & Domain Assessment
Round 2: Technical Evaluation / Coding Round
Round 3: Technical Interview with Hiring Panel
Round 4: HR & Fitment Discussion', 'https://careerpath.demo/apply/job-82', '2026-11-23', '2026-09-25', 'ACTIVE', 'DEMO', 'CareerPath Demo Curated Data', 'https://careerpath.demo'),
(83, 'Drug Safety Associate (Pharmacovigilance) - Batch 2026', 9, 25, 3, 'Full-Time', 'Private', 'Hybrid', 'Pune, India', 'Fresher (B.Pharm / M.Pharm)', 1, '₹3.8 - ₹5.5 LPA', 'Exciting opportunity for motivated candidates to join our world-class team as Drug Safety Associate (Pharmacovigilance). You will undergo rigorous technical training and participate in impactful real-world projects. DEMO DATA – Replace with verified official information before production use.', '• Participate in project deliverables and engineering sprints
• Collaborate with cross-functional domain teams
• Adhere to quality assurance guidelines and client SLAs
• Continuously enhance technical capabilities through internal certifications', '• Appropriate Degree (B.Tech / B.Sc / B.Com / MBBS / Pharmacy / Agriculture / Diploma)
• Minimum 60% or 6.0 CGPA throughout academic career
• Strong communication and conceptual problem solving skills
• No active backlogs at time of joining', 'Round 1: Online Aptitude & Domain Assessment
Round 2: Technical Evaluation / Coding Round
Round 3: Technical Interview with Hiring Panel
Round 4: HR & Fitment Discussion', 'https://careerpath.demo/apply/job-83', '2026-11-24', '2026-09-24', 'ACTIVE', 'DEMO', 'CareerPath Demo Curated Data', 'https://careerpath.demo'),
(84, 'Clinical Data Coordinator - Batch 2026', 10, 24, 3, 'Full-Time', 'Private', 'Hybrid', 'Mumbai, India', 'Fresher', 1, '₹3.6 - ₹5.2 LPA', 'Exciting opportunity for motivated candidates to join our world-class team as Clinical Data Coordinator. You will undergo rigorous technical training and participate in impactful real-world projects. DEMO DATA – Replace with verified official information before production use.', '• Participate in project deliverables and engineering sprints
• Collaborate with cross-functional domain teams
• Adhere to quality assurance guidelines and client SLAs
• Continuously enhance technical capabilities through internal certifications', '• Appropriate Degree (B.Tech / B.Sc / B.Com / MBBS / Pharmacy / Agriculture / Diploma)
• Minimum 60% or 6.0 CGPA throughout academic career
• Strong communication and conceptual problem solving skills
• No active backlogs at time of joining', 'Round 1: Online Aptitude & Domain Assessment
Round 2: Technical Evaluation / Coding Round
Round 3: Technical Interview with Hiring Panel
Round 4: HR & Fitment Discussion', 'https://careerpath.demo/apply/job-84', '2026-11-25', '2026-09-23', 'ACTIVE', 'DEMO', 'CareerPath Demo Curated Data', 'https://careerpath.demo'),
(85, 'Junior Financial Analyst - Batch 2026', 14, 27, 17, 'Full-Time', 'Private', 'Hybrid', 'Chennai, India', 'Fresher', 1, '₹5.5 - ₹8.5 LPA', 'Exciting opportunity for motivated candidates to join our world-class team as Junior Financial Analyst. You will undergo rigorous technical training and participate in impactful real-world projects. DEMO DATA – Replace with verified official information before production use.', '• Participate in project deliverables and engineering sprints
• Collaborate with cross-functional domain teams
• Adhere to quality assurance guidelines and client SLAs
• Continuously enhance technical capabilities through internal certifications', '• Appropriate Degree (B.Tech / B.Sc / B.Com / MBBS / Pharmacy / Agriculture / Diploma)
• Minimum 60% or 6.0 CGPA throughout academic career
• Strong communication and conceptual problem solving skills
• No active backlogs at time of joining', 'Round 1: Online Aptitude & Domain Assessment
Round 2: Technical Evaluation / Coding Round
Round 3: Technical Interview with Hiring Panel
Round 4: HR & Fitment Discussion', 'https://careerpath.demo/apply/job-85', '2026-11-26', '2026-09-22', 'ACTIVE', 'DEMO', 'CareerPath Demo Curated Data', 'https://careerpath.demo'),
(86, 'Tax & Compliance Analyst - Batch 2026', 2, 28, 17, 'Full-Time', 'Private', 'Hybrid', 'Delhi NCR, India', 'Fresher (B.Com / M.Com)', 1, '₹4.0 - ₹6.5 LPA', 'Exciting opportunity for motivated candidates to join our world-class team as Tax & Compliance Analyst. You will undergo rigorous technical training and participate in impactful real-world projects. DEMO DATA – Replace with verified official information before production use.', '• Participate in project deliverables and engineering sprints
• Collaborate with cross-functional domain teams
• Adhere to quality assurance guidelines and client SLAs
• Continuously enhance technical capabilities through internal certifications', '• Appropriate Degree (B.Tech / B.Sc / B.Com / MBBS / Pharmacy / Agriculture / Diploma)
• Minimum 60% or 6.0 CGPA throughout academic career
• Strong communication and conceptual problem solving skills
• No active backlogs at time of joining', 'Round 1: Online Aptitude & Domain Assessment
Round 2: Technical Evaluation / Coding Round
Round 3: Technical Interview with Hiring Panel
Round 4: HR & Fitment Discussion', 'https://careerpath.demo/apply/job-86', '2026-11-27', '2026-09-21', 'ACTIVE', 'DEMO', 'CareerPath Demo Curated Data', 'https://careerpath.demo'),
(87, 'Performance Marketing Associate - Batch 2026', 28, 29, 1, 'Full-Time', 'Startup', 'On-Site', 'Kolkata, India', 'Fresher', 1, '₹5.0 - ₹8.0 LPA', 'Exciting opportunity for motivated candidates to join our world-class team as Performance Marketing Associate. You will undergo rigorous technical training and participate in impactful real-world projects. DEMO DATA – Replace with verified official information before production use.', '• Participate in project deliverables and engineering sprints
• Collaborate with cross-functional domain teams
• Adhere to quality assurance guidelines and client SLAs
• Continuously enhance technical capabilities through internal certifications', '• Appropriate Degree (B.Tech / B.Sc / B.Com / MBBS / Pharmacy / Agriculture / Diploma)
• Minimum 60% or 6.0 CGPA throughout academic career
• Strong communication and conceptual problem solving skills
• No active backlogs at time of joining', 'Round 1: Online Aptitude & Domain Assessment
Round 2: Technical Evaluation / Coding Round
Round 3: Technical Interview with Hiring Panel
Round 4: HR & Fitment Discussion', 'https://careerpath.demo/apply/job-87', '2026-11-28', '2026-09-20', 'ACTIVE', 'DEMO', 'CareerPath Demo Curated Data', 'https://careerpath.demo'),
(88, 'Talent Acquisition Specialist - Batch 2026', 20, 30, 1, 'Full-Time', 'Private', 'Hybrid', 'Ahmedabad, India', 'Fresher', 1, '₹3.6 - ₹5.8 LPA', 'Exciting opportunity for motivated candidates to join our world-class team as Talent Acquisition Specialist. You will undergo rigorous technical training and participate in impactful real-world projects. DEMO DATA – Replace with verified official information before production use.', '• Participate in project deliverables and engineering sprints
• Collaborate with cross-functional domain teams
• Adhere to quality assurance guidelines and client SLAs
• Continuously enhance technical capabilities through internal certifications', '• Appropriate Degree (B.Tech / B.Sc / B.Com / MBBS / Pharmacy / Agriculture / Diploma)
• Minimum 60% or 6.0 CGPA throughout academic career
• Strong communication and conceptual problem solving skills
• No active backlogs at time of joining', 'Round 1: Online Aptitude & Domain Assessment
Round 2: Technical Evaluation / Coding Round
Round 3: Technical Interview with Hiring Panel
Round 4: HR & Fitment Discussion', 'https://careerpath.demo/apply/job-88', '2026-11-29', '2026-09-19', 'ACTIVE', 'DEMO', 'CareerPath Demo Curated Data', 'https://careerpath.demo'),
(89, 'Graduate Software Engineer - Batch 2025', 6, 1, 1, 'Full-Time', 'Private', 'Hybrid', 'Coimbatore, India', 'Fresher (0-1 Year)', 1, '₹4.5 - ₹7.0 LPA', 'Exciting opportunity for motivated candidates to join our world-class team as Graduate Software Engineer. You will undergo rigorous technical training and participate in impactful real-world projects. DEMO DATA – Replace with verified official information before production use.', '• Participate in project deliverables and engineering sprints
• Collaborate with cross-functional domain teams
• Adhere to quality assurance guidelines and client SLAs
• Continuously enhance technical capabilities through internal certifications', '• Appropriate Degree (B.Tech / B.Sc / B.Com / MBBS / Pharmacy / Agriculture / Diploma)
• Minimum 60% or 6.0 CGPA throughout academic career
• Strong communication and conceptual problem solving skills
• No active backlogs at time of joining', 'Round 1: Online Aptitude & Domain Assessment
Round 2: Technical Evaluation / Coding Round
Round 3: Technical Interview with Hiring Panel
Round 4: HR & Fitment Discussion', 'https://careerpath.demo/apply/job-89', '2026-11-30', '2026-09-18', 'ACTIVE', 'DEMO', 'CareerPath Demo Curated Data', 'https://careerpath.demo'),
(90, 'Associate Systems Engineer - Batch 2025', 7, 1, 1, 'Full-Time', 'Private', 'Hybrid', 'Chandigarh, India', 'Fresher', 1, '₹4.0 - ₹6.5 LPA', 'Exciting opportunity for motivated candidates to join our world-class team as Associate Systems Engineer. You will undergo rigorous technical training and participate in impactful real-world projects. DEMO DATA – Replace with verified official information before production use.', '• Participate in project deliverables and engineering sprints
• Collaborate with cross-functional domain teams
• Adhere to quality assurance guidelines and client SLAs
• Continuously enhance technical capabilities through internal certifications', '• Appropriate Degree (B.Tech / B.Sc / B.Com / MBBS / Pharmacy / Agriculture / Diploma)
• Minimum 60% or 6.0 CGPA throughout academic career
• Strong communication and conceptual problem solving skills
• No active backlogs at time of joining', 'Round 1: Online Aptitude & Domain Assessment
Round 2: Technical Evaluation / Coding Round
Round 3: Technical Interview with Hiring Panel
Round 4: HR & Fitment Discussion', 'https://careerpath.demo/apply/job-90', '2026-12-01', '2026-10-02', 'ACTIVE', 'DEMO', 'CareerPath Demo Curated Data', 'https://careerpath.demo'),
(91, 'Junior Data Analyst - Batch 2025', 27, 2, 1, 'Full-Time', 'Private', 'Remote', 'Bengaluru, India', 'Fresher to 1 Year', 1, '₹5.0 - ₹8.0 LPA', 'Exciting opportunity for motivated candidates to join our world-class team as Junior Data Analyst. You will undergo rigorous technical training and participate in impactful real-world projects. DEMO DATA – Replace with verified official information before production use.', '• Participate in project deliverables and engineering sprints
• Collaborate with cross-functional domain teams
• Adhere to quality assurance guidelines and client SLAs
• Continuously enhance technical capabilities through internal certifications', '• Appropriate Degree (B.Tech / B.Sc / B.Com / MBBS / Pharmacy / Agriculture / Diploma)
• Minimum 60% or 6.0 CGPA throughout academic career
• Strong communication and conceptual problem solving skills
• No active backlogs at time of joining', 'Round 1: Online Aptitude & Domain Assessment
Round 2: Technical Evaluation / Coding Round
Round 3: Technical Interview with Hiring Panel
Round 4: HR & Fitment Discussion', 'https://careerpath.demo/apply/job-91', '2026-12-02', '2026-10-01', 'ACTIVE', 'DEMO', 'CareerPath Demo Curated Data', 'https://careerpath.demo'),
(92, 'Business Intelligence Analyst - Batch 2025', 14, 2, 5, 'Full-Time', 'Private', 'Hybrid', 'Hyderabad, India', 'Fresher to 2 Years', 1, '₹5.5 - ₹9.0 LPA', 'Exciting opportunity for motivated candidates to join our world-class team as Business Intelligence Analyst. You will undergo rigorous technical training and participate in impactful real-world projects. DEMO DATA – Replace with verified official information before production use.', '• Participate in project deliverables and engineering sprints
• Collaborate with cross-functional domain teams
• Adhere to quality assurance guidelines and client SLAs
• Continuously enhance technical capabilities through internal certifications', '• Appropriate Degree (B.Tech / B.Sc / B.Com / MBBS / Pharmacy / Agriculture / Diploma)
• Minimum 60% or 6.0 CGPA throughout academic career
• Strong communication and conceptual problem solving skills
• No active backlogs at time of joining', 'Round 1: Online Aptitude & Domain Assessment
Round 2: Technical Evaluation / Coding Round
Round 3: Technical Interview with Hiring Panel
Round 4: HR & Fitment Discussion', 'https://careerpath.demo/apply/job-92', '2026-12-03', '2026-09-30', 'ACTIVE', 'DEMO', 'CareerPath Demo Curated Data', 'https://careerpath.demo'),
(93, 'QA Automation Engineer - Batch 2025', 20, 3, 1, 'Full-Time', 'Private', 'Hybrid', 'Pune, India', 'Fresher', 1, '₹4.0 - ₹6.0 LPA', 'Exciting opportunity for motivated candidates to join our world-class team as QA Automation Engineer. You will undergo rigorous technical training and participate in impactful real-world projects. DEMO DATA – Replace with verified official information before production use.', '• Participate in project deliverables and engineering sprints
• Collaborate with cross-functional domain teams
• Adhere to quality assurance guidelines and client SLAs
• Continuously enhance technical capabilities through internal certifications', '• Appropriate Degree (B.Tech / B.Sc / B.Com / MBBS / Pharmacy / Agriculture / Diploma)
• Minimum 60% or 6.0 CGPA throughout academic career
• Strong communication and conceptual problem solving skills
• No active backlogs at time of joining', 'Round 1: Online Aptitude & Domain Assessment
Round 2: Technical Evaluation / Coding Round
Round 3: Technical Interview with Hiring Panel
Round 4: HR & Fitment Discussion', 'https://careerpath.demo/apply/job-93', '2026-12-04', '2026-09-29', 'ACTIVE', 'DEMO', 'CareerPath Demo Curated Data', 'https://careerpath.demo'),
(94, 'Frontend React Developer - Batch 2025', 4, 4, 1, 'Full-Time', 'Startup', 'Remote', 'Mumbai, India', 'Fresher', 1, '₹6.0 - ₹10.0 LPA', 'Exciting opportunity for motivated candidates to join our world-class team as Frontend React Developer. You will undergo rigorous technical training and participate in impactful real-world projects. DEMO DATA – Replace with verified official information before production use.', '• Participate in project deliverables and engineering sprints
• Collaborate with cross-functional domain teams
• Adhere to quality assurance guidelines and client SLAs
• Continuously enhance technical capabilities through internal certifications', '• Appropriate Degree (B.Tech / B.Sc / B.Com / MBBS / Pharmacy / Agriculture / Diploma)
• Minimum 60% or 6.0 CGPA throughout academic career
• Strong communication and conceptual problem solving skills
• No active backlogs at time of joining', 'Round 1: Online Aptitude & Domain Assessment
Round 2: Technical Evaluation / Coding Round
Round 3: Technical Interview with Hiring Panel
Round 4: HR & Fitment Discussion', 'https://careerpath.demo/apply/job-94', '2026-12-05', '2026-09-28', 'ACTIVE', 'DEMO', 'CareerPath Demo Curated Data', 'https://careerpath.demo'),
(95, 'Backend Node.js Engineer - Batch 2025', 28, 4, 1, 'Full-Time', 'Startup', 'Hybrid', 'Chennai, India', 'Fresher to 1 Year', 1, '₹7.0 - ₹12.0 LPA', 'Exciting opportunity for motivated candidates to join our world-class team as Backend Node.js Engineer. You will undergo rigorous technical training and participate in impactful real-world projects. DEMO DATA – Replace with verified official information before production use.', '• Participate in project deliverables and engineering sprints
• Collaborate with cross-functional domain teams
• Adhere to quality assurance guidelines and client SLAs
• Continuously enhance technical capabilities through internal certifications', '• Appropriate Degree (B.Tech / B.Sc / B.Com / MBBS / Pharmacy / Agriculture / Diploma)
• Minimum 60% or 6.0 CGPA throughout academic career
• Strong communication and conceptual problem solving skills
• No active backlogs at time of joining', 'Round 1: Online Aptitude & Domain Assessment
Round 2: Technical Evaluation / Coding Round
Round 3: Technical Interview with Hiring Panel
Round 4: HR & Fitment Discussion', 'https://careerpath.demo/apply/job-95', '2026-12-06', '2026-09-27', 'ACTIVE', 'DEMO', 'CareerPath Demo Curated Data', 'https://careerpath.demo'),
(96, 'Graduate Trainee - Mechanical Design - Batch 2025', 9, 9, 2, 'Full-Time', 'Private', 'On-Site', 'Delhi NCR, India', 'Fresher', 1, '₹4.2 - ₹6.5 LPA', 'Exciting opportunity for motivated candidates to join our world-class team as Graduate Trainee - Mechanical Design. You will undergo rigorous technical training and participate in impactful real-world projects. DEMO DATA – Replace with verified official information before production use.', '• Participate in project deliverables and engineering sprints
• Collaborate with cross-functional domain teams
• Adhere to quality assurance guidelines and client SLAs
• Continuously enhance technical capabilities through internal certifications', '• Appropriate Degree (B.Tech / B.Sc / B.Com / MBBS / Pharmacy / Agriculture / Diploma)
• Minimum 60% or 6.0 CGPA throughout academic career
• Strong communication and conceptual problem solving skills
• No active backlogs at time of joining', 'Round 1: Online Aptitude & Domain Assessment
Round 2: Technical Evaluation / Coding Round
Round 3: Technical Interview with Hiring Panel
Round 4: HR & Fitment Discussion', 'https://careerpath.demo/apply/job-96', '2026-12-07', '2026-09-26', 'ACTIVE', 'DEMO', 'CareerPath Demo Curated Data', 'https://careerpath.demo'),
(97, 'Junior Design Engineer (CAD) - Batch 2025', 1, 9, 2, 'Full-Time', 'Private', 'On-Site', 'Kolkata, India', 'Fresher', 1, '₹4.0 - ₹6.2 LPA', 'Exciting opportunity for motivated candidates to join our world-class team as Junior Design Engineer (CAD). You will undergo rigorous technical training and participate in impactful real-world projects. DEMO DATA – Replace with verified official information before production use.', '• Participate in project deliverables and engineering sprints
• Collaborate with cross-functional domain teams
• Adhere to quality assurance guidelines and client SLAs
• Continuously enhance technical capabilities through internal certifications', '• Appropriate Degree (B.Tech / B.Sc / B.Com / MBBS / Pharmacy / Agriculture / Diploma)
• Minimum 60% or 6.0 CGPA throughout academic career
• Strong communication and conceptual problem solving skills
• No active backlogs at time of joining', 'Round 1: Online Aptitude & Domain Assessment
Round 2: Technical Evaluation / Coding Round
Round 3: Technical Interview with Hiring Panel
Round 4: HR & Fitment Discussion', 'https://careerpath.demo/apply/job-97', '2026-12-08', '2026-09-25', 'ACTIVE', 'DEMO', 'CareerPath Demo Curated Data', 'https://careerpath.demo'),
(98, 'Graduate Engineer Trainee - Site Execution - Batch 2025', 8, 14, 6, 'Full-Time', 'Private', 'On-Site', 'Ahmedabad, India', 'Fresher', 1, '₹4.5 - ₹6.5 LPA', 'Exciting opportunity for motivated candidates to join our world-class team as Graduate Engineer Trainee - Site Execution. You will undergo rigorous technical training and participate in impactful real-world projects. DEMO DATA – Replace with verified official information before production use.', '• Participate in project deliverables and engineering sprints
• Collaborate with cross-functional domain teams
• Adhere to quality assurance guidelines and client SLAs
• Continuously enhance technical capabilities through internal certifications', '• Appropriate Degree (B.Tech / B.Sc / B.Com / MBBS / Pharmacy / Agriculture / Diploma)
• Minimum 60% or 6.0 CGPA throughout academic career
• Strong communication and conceptual problem solving skills
• No active backlogs at time of joining', 'Round 1: Online Aptitude & Domain Assessment
Round 2: Technical Evaluation / Coding Round
Round 3: Technical Interview with Hiring Panel
Round 4: HR & Fitment Discussion', 'https://careerpath.demo/apply/job-98', '2026-12-09', '2026-09-24', 'ACTIVE', 'DEMO', 'CareerPath Demo Curated Data', 'https://careerpath.demo'),
(99, 'Structural Design Associate - Batch 2025', 8, 15, 6, 'Full-Time', 'Private', 'Hybrid', 'Coimbatore, India', 'Fresher to 1 Year', 1, '₹4.8 - ₹7.2 LPA', 'Exciting opportunity for motivated candidates to join our world-class team as Structural Design Associate. You will undergo rigorous technical training and participate in impactful real-world projects. DEMO DATA – Replace with verified official information before production use.', '• Participate in project deliverables and engineering sprints
• Collaborate with cross-functional domain teams
• Adhere to quality assurance guidelines and client SLAs
• Continuously enhance technical capabilities through internal certifications', '• Appropriate Degree (B.Tech / B.Sc / B.Com / MBBS / Pharmacy / Agriculture / Diploma)
• Minimum 60% or 6.0 CGPA throughout academic career
• Strong communication and conceptual problem solving skills
• No active backlogs at time of joining', 'Round 1: Online Aptitude & Domain Assessment
Round 2: Technical Evaluation / Coding Round
Round 3: Technical Interview with Hiring Panel
Round 4: HR & Fitment Discussion', 'https://careerpath.demo/apply/job-99', '2026-12-10', '2026-09-23', 'ACTIVE', 'DEMO', 'CareerPath Demo Curated Data', 'https://careerpath.demo'),
(100, 'Graduate Trainee Engineer (Electronics) - Batch 2025', 16, 17, 18, 'Full-Time', 'Government / PSU', 'On-Site', 'Chandigarh, India', 'Fresher', 1, '₹6.5 - ₹9.0 LPA', 'Exciting opportunity for motivated candidates to join our world-class team as Graduate Trainee Engineer (Electronics). You will undergo rigorous technical training and participate in impactful real-world projects. DEMO DATA – Replace with verified official information before production use.', '• Participate in project deliverables and engineering sprints
• Collaborate with cross-functional domain teams
• Adhere to quality assurance guidelines and client SLAs
• Continuously enhance technical capabilities through internal certifications', '• Appropriate Degree (B.Tech / B.Sc / B.Com / MBBS / Pharmacy / Agriculture / Diploma)
• Minimum 60% or 6.0 CGPA throughout academic career
• Strong communication and conceptual problem solving skills
• No active backlogs at time of joining', 'Round 1: Online Aptitude & Domain Assessment
Round 2: Technical Evaluation / Coding Round
Round 3: Technical Interview with Hiring Panel
Round 4: HR & Fitment Discussion', 'https://careerpath.demo/apply/job-100', '2026-12-11', '2026-09-22', 'ACTIVE', 'DEMO', 'CareerPath Demo Curated Data', 'https://careerpath.demo'),
(101, 'Scientist / Engineer SC (Computer Science) - Batch 2025', 17, 1, 18, 'Full-Time', 'Government / PSU', 'On-Site', 'Bengaluru, India', 'Fresher (ICRB Exam)', 1, 'Level 10 (₹56,100 basic + DA + HRA)', 'Exciting opportunity for motivated candidates to join our world-class team as Scientist / Engineer SC (Computer Science). You will undergo rigorous technical training and participate in impactful real-world projects. DEMO DATA – Replace with verified official information before production use.', '• Participate in project deliverables and engineering sprints
• Collaborate with cross-functional domain teams
• Adhere to quality assurance guidelines and client SLAs
• Continuously enhance technical capabilities through internal certifications', '• Appropriate Degree (B.Tech / B.Sc / B.Com / MBBS / Pharmacy / Agriculture / Diploma)
• Minimum 60% or 6.0 CGPA throughout academic career
• Strong communication and conceptual problem solving skills
• No active backlogs at time of joining', 'Round 1: Online Aptitude & Domain Assessment
Round 2: Technical Evaluation / Coding Round
Round 3: Technical Interview with Hiring Panel
Round 4: HR & Fitment Discussion', 'https://careerpath.demo/apply/job-101', '2026-12-12', '2026-09-21', 'ACTIVE', 'DEMO', 'CareerPath Demo Curated Data', 'https://careerpath.demo'),
(102, 'Agriculture Field Officer Scale-1 - Batch 2025', 26, 20, 18, 'Full-Time', 'Government / PSU', 'On-Site', 'Hyderabad, India', 'Fresher (IBPS SO Exam)', 1, '₹48,000 - ₹65,000 / month', 'Exciting opportunity for motivated candidates to join our world-class team as Agriculture Field Officer Scale-1. You will undergo rigorous technical training and participate in impactful real-world projects. DEMO DATA – Replace with verified official information before production use.', '• Participate in project deliverables and engineering sprints
• Collaborate with cross-functional domain teams
• Adhere to quality assurance guidelines and client SLAs
• Continuously enhance technical capabilities through internal certifications', '• Appropriate Degree (B.Tech / B.Sc / B.Com / MBBS / Pharmacy / Agriculture / Diploma)
• Minimum 60% or 6.0 CGPA throughout academic career
• Strong communication and conceptual problem solving skills
• No active backlogs at time of joining', 'Round 1: Online Aptitude & Domain Assessment
Round 2: Technical Evaluation / Coding Round
Round 3: Technical Interview with Hiring Panel
Round 4: HR & Fitment Discussion', 'https://careerpath.demo/apply/job-102', '2026-12-13', '2026-09-20', 'ACTIVE', 'DEMO', 'CareerPath Demo Curated Data', 'https://careerpath.demo'),
(103, 'Trainee Agronomist - Field Operations - Batch 2025', 12, 21, 4, 'Full-Time', 'Private', 'On-Site', 'Pune, India', 'Fresher', 1, '₹3.8 - ₹5.8 LPA', 'Exciting opportunity for motivated candidates to join our world-class team as Trainee Agronomist - Field Operations. You will undergo rigorous technical training and participate in impactful real-world projects. DEMO DATA – Replace with verified official information before production use.', '• Participate in project deliverables and engineering sprints
• Collaborate with cross-functional domain teams
• Adhere to quality assurance guidelines and client SLAs
• Continuously enhance technical capabilities through internal certifications', '• Appropriate Degree (B.Tech / B.Sc / B.Com / MBBS / Pharmacy / Agriculture / Diploma)
• Minimum 60% or 6.0 CGPA throughout academic career
• Strong communication and conceptual problem solving skills
• No active backlogs at time of joining', 'Round 1: Online Aptitude & Domain Assessment
Round 2: Technical Evaluation / Coding Round
Round 3: Technical Interview with Hiring Panel
Round 4: HR & Fitment Discussion', 'https://careerpath.demo/apply/job-103', '2026-12-14', '2026-09-19', 'ACTIVE', 'DEMO', 'CareerPath Demo Curated Data', 'https://careerpath.demo'),
(104, 'Crop Protection Field Executive - Batch 2025', 13, 21, 4, 'Full-Time', 'MNC', 'On-Site', 'Mumbai, India', 'Fresher', 1, '₹4.2 - ₹6.0 LPA', 'Exciting opportunity for motivated candidates to join our world-class team as Crop Protection Field Executive. You will undergo rigorous technical training and participate in impactful real-world projects. DEMO DATA – Replace with verified official information before production use.', '• Participate in project deliverables and engineering sprints
• Collaborate with cross-functional domain teams
• Adhere to quality assurance guidelines and client SLAs
• Continuously enhance technical capabilities through internal certifications', '• Appropriate Degree (B.Tech / B.Sc / B.Com / MBBS / Pharmacy / Agriculture / Diploma)
• Minimum 60% or 6.0 CGPA throughout academic career
• Strong communication and conceptual problem solving skills
• No active backlogs at time of joining', 'Round 1: Online Aptitude & Domain Assessment
Round 2: Technical Evaluation / Coding Round
Round 3: Technical Interview with Hiring Panel
Round 4: HR & Fitment Discussion', 'https://careerpath.demo/apply/job-104', '2026-12-15', '2026-09-18', 'ACTIVE', 'DEMO', 'CareerPath Demo Curated Data', 'https://careerpath.demo'),
(105, 'Drug Safety Associate (Pharmacovigilance) - Batch 2025', 10, 25, 3, 'Full-Time', 'Private', 'Hybrid', 'Chennai, India', 'Fresher (B.Pharm / M.Pharm)', 1, '₹3.8 - ₹5.5 LPA', 'Exciting opportunity for motivated candidates to join our world-class team as Drug Safety Associate (Pharmacovigilance). You will undergo rigorous technical training and participate in impactful real-world projects. DEMO DATA – Replace with verified official information before production use.', '• Participate in project deliverables and engineering sprints
• Collaborate with cross-functional domain teams
• Adhere to quality assurance guidelines and client SLAs
• Continuously enhance technical capabilities through internal certifications', '• Appropriate Degree (B.Tech / B.Sc / B.Com / MBBS / Pharmacy / Agriculture / Diploma)
• Minimum 60% or 6.0 CGPA throughout academic career
• Strong communication and conceptual problem solving skills
• No active backlogs at time of joining', 'Round 1: Online Aptitude & Domain Assessment
Round 2: Technical Evaluation / Coding Round
Round 3: Technical Interview with Hiring Panel
Round 4: HR & Fitment Discussion', 'https://careerpath.demo/apply/job-105', '2026-12-16', '2026-10-02', 'ACTIVE', 'DEMO', 'CareerPath Demo Curated Data', 'https://careerpath.demo');

-- Certifications
INSERT IGNORE INTO certifications (id, title, provider, skill_id, difficulty, duration, cost_type, official_url, description) VALUES
(1, 'AWS Certified Cloud Practitioner', 'Amazon Web Services (AWS)', 13, 'Beginner', '4-6 Weeks', 'Paid ($100)', 'https://aws.amazon.com/certification/certified-cloud-practitioner/', 'Validates overall understanding of the AWS Cloud platform, basic security, and architecture.'),
(2, 'Google Associate Cloud Engineer', 'Google Cloud', 13, 'Medium', '6-8 Weeks', 'Paid ($125)', 'https://cloud.google.com/certification/cloud-engineer', 'Deploys applications, monitors operations, and manages enterprise solutions on Google Cloud.'),
(3, 'Oracle Certified Associate: Java SE Programmer', 'Oracle', 1, 'Medium', '8 Weeks', 'Paid', 'https://education.oracle.com', 'Industry benchmark certification demonstrating mastery of Java syntax, OOP, and standard libraries.'),
(4, 'Programming in Java (NPTEL Elite)', 'NPTEL / IIT Kharagpur', 1, 'Beginner', '12 Weeks', 'Free Course / ₹1000 Exam', 'https://nptel.ac.in', 'Rigorous academic certification in object-oriented Java programming endorsed by MHRD India.'),
(5, 'Microsoft Certified: Power BI Data Analyst Associate (PL-300)', 'Microsoft', 21, 'Medium', '6 Weeks', 'Paid ($165)', 'https://learn.microsoft.com/certifications/power-bi-data-analyst-associate/', 'Demonstrates expertise in transforming data, modeling, building DAX expressions, and designing Power BI dashboards.'),
(6, 'Google Data Analytics Professional Certificate', 'Coursera / Google', 22, 'Beginner', '3-6 Months', 'Financial Aid Available', 'https://www.coursera.org/professional-certificates/google-data-analytics', 'Hands-on training covering spreadsheets, SQL, Tableau, and R programming for junior analysts.'),
(7, 'Certified SolidWorks Associate (CSWA - Mechanical Design)', 'Dassault Systèmes', 28, 'Medium', '4-8 Weeks', 'Paid ($99)', 'https://www.solidworks.com/certifications/certified-solidworks-associate-cswa', 'Validates cutting-edge 3D CAD modeling, part assembly, and drawing interpretation capabilities.'),
(8, 'Autodesk Certified Professional in AutoCAD for Design', 'Autodesk', 27, 'Medium', '6 Weeks', 'Paid', 'https://www.autodesk.com/certification', 'Professional credential demonstrating comprehensive expertise in 2D technical drafting and 3D design.'),
(9, 'Six Sigma Green Belt (SSGB)', 'ASQ / KPMG India', 103, 'Medium', '8 Weeks', 'Paid', 'https://asq.org/cert/six-sigma-green-belt', 'Validates process improvement skills using DMAIC methodology, statistical process control, and defect reduction.'),
(10, 'Certified Pharmacovigilance Professional (CPVP)', 'DIA Global', 57, 'Medium', '8 Weeks', 'Paid', 'https://www.diaglobal.org', 'Demonstrates core understanding of drug safety case processing, MedDRA coding, and global health authority reporting.'),
(11, 'HACCP & Food Safety Supervisor Certification', 'FSSAI (FoSTaC)', 54, 'Beginner', '2 Weeks', 'Nominal Fee', 'https://fostac.fssai.gov.in', 'Official government certification for quality supervisors in food manufacturing and catering units.'),
(12, 'Cisco Certified Network Associate (CCNA 200-301)', 'Cisco Systems', 15, 'Medium', '12 Weeks', 'Paid ($300)', 'https://www.cisco.com/c/en/us/training-events/career-certifications/associate/ccna.html', 'World renowned credential covering network fundamentals, IP connectivity, security, and automation.'),
(13, 'Certified ScrumMaster (CSM)', 'Scrum Alliance', 86, 'Beginner', '2 Days + Exam', 'Paid', 'https://www.scrumalliance.org', 'Demonstrates mastery of Agile principles, sprint planning, and Scrum ceremonies in tech teams.'),
(14, 'Postman API Fundamentals Student Expert', 'Postman', 14, 'Beginner', '1 Week', 'Free', 'https://www.postman.com/student-program/student-expert/', 'Free certification validating hands-on skills in testing, documenting, and executing RESTful APIs.'),
(15, 'GitHub Foundations Certification', 'GitHub', 9, 'Beginner', '3 Weeks', 'Paid ($99)', 'https://resources.github.com/learn/certifications/', 'Validates fundamental proficiency in Git branching, GitHub pull requests, issues, and repository workflows.'),
(16, 'NPTEL: Soil Science and Technology', 'IIT Kharagpur', 50, 'Beginner', '8 Weeks', 'Free / Nominal Exam', 'https://nptel.ac.in', 'Rigorous course on soil physics, fertility management, and soil chemical analysis.');

-- Learning Resources
INSERT IGNORE INTO learning_resources (id, skill_id, title, resource_type, provider, url, is_free, difficulty_level, rating) VALUES
(1, 1, 'Java Programming Masterclass for Software Developers', 'Course', 'Udemy / Tim Buchalka', 'https://www.udemy.com/course/java-the-complete-java-developer-course/', 0, 'Beginner to Advanced', 4.8),
(2, 1, 'Oracle Official Java Documentation & Tutorials', 'Documentation', 'Oracle', 'https://docs.oracle.com/javase/tutorial/', 1, 'Beginner', 4.7),
(3, 4, 'NeetCode 150 - Curated DSA Practice Roadmap', 'Practice Website', 'NeetCode.io', 'https://neetcode.io/practice', 1, 'Medium', 4.9),
(4, 4, 'GeeksforGeeks - Data Structures and Algorithms', 'Practice Website', 'GeeksforGeeks', 'https://www.geeksforgeeks.org/data-structures/', 1, 'Beginner', 4.8),
(5, 3, 'SQLBolt - Interactive SQL Lessons', 'Practice Website', 'SQLBolt', 'https://sqlbolt.com/', 1, 'Beginner', 4.9),
(6, 3, 'Mode Analytics: The SQL Tutorial for Data Analysis', 'Documentation', 'Mode Analytics', 'https://mode.com/sql-tutorial/', 1, 'Beginner to Advanced', 4.9),
(7, 21, 'Microsoft Power BI Guided Learning', 'Documentation', 'Microsoft Learn', 'https://learn.microsoft.com/power-bi/', 1, 'Beginner', 4.8),
(8, 9, 'Missing Semester of Your CS Education: Git', 'Course', 'MIT OpenCourseWare', 'https://missing.csail.mit.edu/2020/version-control/', 1, 'Beginner', 4.9),
(9, 28, 'SolidWorks Official Tutorial Exercises', 'Practice Website', 'Dassault Systèmes', 'https://my.solidworks.com/', 1, 'Beginner', 4.7),
(10, 81, 'IndiaBIX Quantitative Aptitude Questions & Answers', 'Practice Website', 'IndiaBIX', 'https://www.indiabix.com/aptitude/questions-and-answers/', 1, 'Beginner', 4.8),
(11, 82, 'IndiaBIX Logical Reasoning Practice Sets', 'Practice Website', 'IndiaBIX', 'https://www.indiabix.com/logical-reasoning/questions-and-answers/', 1, 'Beginner', 4.8),
(12, 84, 'Harvard Business Review: Answering Common Interview Questions', 'Documentation', 'HBR', 'https://hbr.org/topic/interviews', 1, 'Beginner', 4.9),
(13, 57, 'Uppsala Monitoring Centre Pharmacovigilance Learning', 'Course', 'WHO-UMC', 'https://www.who-umc.org/', 1, 'Beginner', 4.8),
(14, 50, 'TNAU Agritech Portal: Soil and Nutrition Management', 'Documentation', 'Tamil Nadu Agricultural University', 'https://agritech.tnau.ac.in/', 1, 'Beginner', 4.8),
(15, 67, 'Official TallyPrime Self-Paced Training Modules', 'Course', 'Tally Education', 'https://tallyeducation.com/', 0, 'Beginner', 4.6);

-- Internships
INSERT IGNORE INTO internships (id, title, company_id, industry_id, duration_weeks, stipend_amount, is_paid, location, work_mode, skills_required, eligibility, apply_url, deadline, status, verification_status) VALUES
(1, 'Software Engineering Intern', 1, 1, 12, '₹20,000 / month', 1, 'Bengaluru, Karnataka', 'Hybrid', 'Java, SQL, Data Structures', 'Pre-final and Final year B.Tech / BCA / MCA students with minimum 65%', 'https://careers.tcs.com/internships', '2026-11-30', 'ACTIVE', 'DEMO'),
(2, 'Data Analytics Intern', 22, 1, 16, '₹25,000 / month', 1, 'Chennai / Remote', 'Remote', 'SQL, Power BI, Python, Excel', 'Graduates or Final year students in Any Discipline with analytical aptitude', 'https://www.zoho.com/internships', '2026-11-15', 'ACTIVE', 'DEMO'),
(3, 'Mechanical CAD Engineering Intern', 4, 2, 12, '₹18,000 / month', 1, 'Pune, Maharashtra', 'On-Site', 'SolidWorks, AutoCAD, GD&T', 'B.Tech Mechanical / Automobile / Production students', 'https://www.tatamotors.com/internships', '2026-12-15', 'ACTIVE', 'DEMO'),
(4, 'Civil Site Trainee Intern', 3, 6, 10, '₹15,000 / month', 1, 'Mumbai / Hyderabad Sites', 'On-Site', 'AutoCAD, Concrete Technology, Surveying', 'B.Tech / Diploma in Civil Engineering', 'https://www.larsentoubro.com/internships', '2026-11-20', 'ACTIVE', 'DEMO'),
(5, 'Crop Science Field Research Intern', 8, 4, 12, '₹16,000 / month', 1, 'Thane / Field Stations', 'On-Site', 'Agronomy, Soil Science, Pest Scouting', 'B.Sc Agriculture / Horticulture final year students', 'https://career.bayer.in/internships', '2026-12-01', 'ACTIVE', 'DEMO'),
(6, 'Clinical Research & Pharmacovigilance Intern', 5, 3, 14, '₹18,000 / month', 1, 'Hyderabad, Telangana', 'Hybrid', 'GCP, Medical Terminology, Pharmacology', 'B.Pharm / M.Pharm / Life Sciences graduates', 'https://careers.drreddys.com/internships', '2026-11-28', 'ACTIVE', 'DEMO'),
(7, 'Finance & Tax Operations Intern', 10, 17, 12, '₹22,000 / month', 1, 'Hyderabad, Telangana', 'Hybrid', 'Advanced Excel, TallyPrime, GST Basics', 'B.Com / BBA / M.Com students with finance interest', 'https://jobs2.deloitte.com/internships', '2026-11-10', 'ACTIVE', 'DEMO'),
(8, 'VLSI & Embedded Systems Intern', 11, 18, 16, '₹20,000 / month', 1, 'Bengaluru, Karnataka', 'On-Site', 'Verilog, C, Microcontrollers', 'B.Tech ECE / EEE students with solid circuit foundations', 'https://www.bel-india.in/internships', '2026-12-05', 'ACTIVE', 'DEMO');

-- Scholarships
INSERT IGNORE INTO scholarships (id, title, provider_organization, eligible_qualification_ids, eligibility_criteria, award_amount, category, state_eligibility, official_application_url, verification_status) VALUES
(1, 'AICTE Pragati Scholarship for Girl Students', 'All India Council for Technical Education (AICTE)', '1,9', 'Admitted to 1st year of technical degree or diploma program; family income less than ₹8 Lakh per annum.', '₹50,000 per annum + College Fee Support', 'Government Technical Scholarship', 'All India', 'https://scholarships.gov.in', 'DEMO'),
(2, 'National Scholarship Portal (NSP) Post Matric Merit', 'Ministry of Social Justice & Empowerment, Govt of India', '1,2,3,4,5,6,7,8,9', 'Class 12 / Degree students with minimum 60% and verified income criteria.', 'Up to ₹20,000 per annum + Maintenance Allowance', 'Central Government Merit-cum-Means', 'All India', 'https://scholarships.gov.in', 'DEMO'),
(3, 'Reliance Foundation Undergraduate Scholarships', 'Reliance Foundation', '1,2,3,4,5,6,7,8', 'First year undergraduate students across all disciplines with minimum 60% in Class 12 and aptitude test score.', 'Up to ₹2,00,000 over course duration', 'Merit-cum-Means Private Trust', 'All India', 'https://www.reliancefoundation.org', 'DEMO'),
(4, 'Siemens India Scholarship for Engineering Students', 'Siemens India CSR', '1,9', 'First year students of Government Engineering colleges in Mechanical, Electrical, Computer Science, and Electronics.', 'Full Tuition Fee Reimbursement + Books & Internship Support', 'Corporate CSR Scholarship', 'All India', 'https://www.siemens.com/in/scholarship', 'DEMO'),
(5, 'HDFC Badhte Kadam Scholarship', 'HDFC Bank Parivartan', '1,3,4,5,7,8', 'Students from underprivileged backgrounds pursuing undergraduate degrees.', 'Up to ₹1,00,000 per year', 'Banking CSR Initiative', 'All India', 'https://www.hdfcbank.com/csr', 'DEMO'),
(6, 'ICAR National Talent Scholarship (NTS)', 'Indian Council of Agricultural Research (ICAR)', '3,12', 'Undergraduate students admitted through AIEEA in agricultural universities outside their home state.', '₹3,000 per month', 'Government Agriculture Scheme', 'All India', 'https://icar.org.in', 'DEMO');

-- Government Opportunities
INSERT IGNORE INTO government_opportunities (id, exam_title, organization, category, eligible_qualifications, age_criteria, selection_stages, salary_scale, official_notification_url, official_apply_url, application_window, verification_status) VALUES
(1, 'UPSC Civil Services Examination (CSE)', 'Union Public Service Commission (UPSC)', 'Central Government', 'Any Recognized Bachelor’s Degree (B.Tech, MBBS, B.Sc, B.Com, B.A., Agriculture, etc.)', '21 to 32 Years (Relaxation for reserved categories)', 'Prelims (GS + CSAT) -> Mains (Written 9 Papers) -> Personality Test (Interview)', 'Level 10 (₹56,100 basic + DA + HRA + Transport Allowance)', 'https://upsc.gov.in', 'https://upsconline.nic.in', 'February - March Annually', 'DEMO'),
(2, 'Staff Selection Commission - Combined Graduate Level (SSC CGL)', 'Staff Selection Commission (SSC)', 'Central Government', 'Any Graduation Degree (B.Tech, B.Com, B.Sc, B.A., etc.)', '18 to 30/32 Years depending on post', 'Tier 1 (Computer Based Test) -> Tier 2 (Advanced CBT) -> Document Verification', 'Pay Level 4 to Level 8 (₹25,500 to ₹1,51,100)', 'https://ssc.gov.in', 'https://ssc.gov.in', 'June - July Annually', 'DEMO'),
(3, 'ISRO Centralised Recruitment Board (ICRB) - Scientist/Engineer SC', 'Indian Space Research Organisation (ISRO)', 'Defence & Space (PSU/Govt)', 'B.E. / B.Tech in CSE, ECE, Mechanical, or Civil with minimum 65% or 6.84 CGPA', 'Up to 28 Years', 'Written Test (Core Engineering + Mathematics) -> Technical Interview (Weightage 50:50)', 'Level 10 (₹56,100 basic + allowances)', 'https://www.isro.gov.in/Careers.html', 'https://www.isro.gov.in', 'Periodic (Twice a year)', 'DEMO'),
(4, 'IBPS Specialist Officer (Agriculture Field Officer - Scale I)', 'Institute of Banking Personnel Selection (IBPS)', 'Banking', '4-year Degree in Agriculture, Horticulture, Agricultural Engineering, Dairy, Food Tech', '20 to 30 Years', 'Prelims (Aptitude & English) -> Mains (Professional Agriculture Knowledge) -> Interview', 'Scale 1 (₹48,000 - ₹65,000 gross monthly)', 'https://www.ibps.in', 'https://www.ibps.in', 'November Annually', 'DEMO'),
(5, 'Railway Recruitment Board - Junior Engineer (RRB JE)', 'Indian Railways', 'Railways', 'Diploma or Degree in Mechanical, Civil, Electrical, Electronics, or Computer Engineering', '18 to 33 Years', 'CBT 1 (General Math, Science, Reasoning) -> CBT 2 (Technical Domain) -> Medical Test', 'Level 6 (₹35,400 basic + Railway Perquisites)', 'https://indianrailways.gov.in', 'https://www.rrbapply.gov.in', 'Annual / Biennial Notification', 'DEMO');

-- Interview Questions (100+ items)
INSERT IGNORE INTO interview_questions (job_role_id, round_type, difficulty, topic, question, explanation, sample_answer) VALUES
(1, 'Technical', 'Easy', 'OOP Concepts', 'What is the key difference between Method Overloading and Method Overriding in Object-Oriented Programming?', 'Overloading happens at compile time in the same class with identical method names but different parameter lists. Overriding happens at runtime when a subclass provides a specific implementation of a method defined in its superclass using the exact same signature.', 'Method Overloading occurs within the same class where multiple methods share the same name but differ in parameter count or types (Compile-time polymorphism). Method Overriding occurs across a superclass-subclass relationship where the child class overrides the parents method with the exact same signature (Runtime polymorphism).'),
(1, 'Coding', 'Medium', 'Arrays & Two Pointers', 'How do you find the Two Sum in an array such that the numbers add up to a target value in O(N) time?', 'Using a Hash Map to store the difference (target - current_element) along with its index allows checking complement existence in O(1) average time.', 'Iterate through the array while maintaining a hash map of seen values. For each number x, calculate complement = target - x. If complement is already in the map, return [map.get(complement), current_index]. Otherwise, insert x into the map. Time complexity is O(N) and space complexity is O(N).'),
(1, 'Technical', 'Medium', 'DBMS', 'What are the ACID properties in database transactions and why are they essential?', 'Atomicity (all or nothing), Consistency (preserves integrity constraints), Isolation (concurrent transactions execute independently), Durability (committed changes persist even during crash).', 'ACID ensures reliable transaction processing: Atomicity guarantees all operations succeed or completely roll back. Consistency maintains schema and constraint rules. Isolation ensures concurrent transactions do not interfere with each other. Durability guarantees committed data survives power failures.'),
(1, 'HR / Behavioral', 'Easy', 'Behavioral Fit', 'Tell me about a challenging bug you encountered in a project and how you solved it.', 'Interviewers look for debugging methodology, persistence, root-cause analysis, and learning from mistakes.', 'In my full-stack web project, users experienced intermittent session dropouts during payment checkout. I inspected browser network logs and discovered that cross-site cookie SameSite policies caused the auth token to be dropped during external gateway redirects. I resolved this by updating cookie attributes to SameSite=Lax with Secure flags and added automated integration tests to prevent regression.'),
(2, 'Technical', 'Medium', 'SQL Window Functions', 'What is the difference between RANK(), DENSE_RANK(), and ROW_NUMBER() in SQL?', 'ROW_NUMBER assigns distinct consecutive integers. RANK assigns identical ranks to ties and skips subsequent numbers. DENSE_RANK assigns identical ranks to ties without skipping numbers.', 'If three students tie for 1st place: ROW_NUMBER yields 1, 2, 3. RANK yields 1, 1, 1, and the next student gets 4 (skips 2 and 3). DENSE_RANK yields 1, 1, 1, and the next student gets 2 (no gaps).'),
(9, 'Technical', 'Medium', 'GD&T', 'What is Maximum Material Condition (MMC) and why is it used on manufacturing drawings?', 'MMC represents the condition of a feature where it contains the maximum amount of material within stated size limits (e.g. smallest hole diameter or largest shaft diameter).', 'MMC denotes the state where a component contains maximum material: the smallest allowable hole or largest allowable shaft. It allows bonus tolerance when the produced feature deviates from MMC, reducing manufacturing scrap while ensuring functional assembly fit.'),
(14, 'Technical', 'Medium', 'Concrete Technology', 'What is the purpose of the Slump Test of concrete and what does each slump type indicate?', 'Slump test measures consistency and workability of freshly mixed concrete before casting.', 'The slump test evaluates fresh concrete workability and water-cement consistency on-site. Results fall into True Slump (satisfactory cohesive mix), Shear Slump (uneven collapse showing lack of cohesion), or Collapse Slump (excessive water-cement ratio requiring rejection).'),
(25, 'Technical', 'Medium', 'Drug Safety', 'What constitutes a Serious Adverse Event (SAE) according to ICH GCP guidelines?', 'An SAE is any untoward medical occurrence at any dose that results in death, is life-threatening, requires inpatient hospitalization, results in persistent disability, or causes a congenital anomaly.', 'An Adverse Event is classified as Serious if it results in patient death, is life-threatening, requires inpatient hospitalization or prolongation of existing hospitalization, results in persistent or significant disability/incapacity, or is a congenital anomaly/birth defect.'),
(1, 'Aptitude', 'Easy', 'Percentages & Ratios - Set 1', 'A sum of money doubles itself in 5 years at simple interest. In how many years will it become 4 times itself? (Variation 1)', 'Fundamental analytical and conceptual assessment question frequently asked in preliminary rounds.', 'Simple interest earned in 5 years is equal to Principal P. To become 4 times, interest needed is 3P. Time required = 3 * 5 = 15 years.'),
(1, 'Aptitude', 'Easy', 'Time and Work - Set 1', 'A can complete a project in 12 days and B in 16 days. If they work together for 4 days, what fraction of work is left? (Variation 1)', 'Fundamental analytical and conceptual assessment question frequently asked in preliminary rounds.', 'A rate is 1/12, B rate is 1/16. Combined 1 day work = 7/48. In 4 days they complete 28/48 = 7/12. Remaining fraction = 1 - 7/12 = 5/12.'),
(1, 'Technical', 'Easy', 'Data Structures - Set 1', 'Explain the difference between a Stack and a Queue with real-world applications. (Variation 1)', 'Fundamental analytical and conceptual assessment question frequently asked in preliminary rounds.', 'Stack follows Last-In First-Out (LIFO), used in browser back-history, call stacks, and undo buffers. Queue follows First-In First-Out (FIFO), used in printer queues, CPU task scheduling, and message brokers.'),
(1, 'Technical', 'Easy', 'Web Development - Set 1', 'What is CORS (Cross-Origin Resource Sharing) and how does a server allow requests from specific origins? (Variation 1)', 'Fundamental analytical and conceptual assessment question frequently asked in preliminary rounds.', 'CORS is a browser security mechanism that restricts HTTP requests initiated from scripts outside the origin domain. Servers configure Access-Control-Allow-Origin response headers to permit trusted origins.'),
(1, 'Technical', 'Easy', 'Operating Systems - Set 1', 'What is Deadlock and what are the four Coffman conditions necessary for deadlock to occur? (Variation 1)', 'Fundamental analytical and conceptual assessment question frequently asked in preliminary rounds.', 'Deadlock is a state where processes are blocked because each holds a resource needed by another. The 4 conditions are: Mutual Exclusion, Hold and Wait, No Preemption, and Circular Wait.'),
(1, 'Technical', 'Easy', 'Core Engineering - Set 1', 'What is Hookes Law and up to what limit is it strictly valid? (Variation 1)', 'Fundamental analytical and conceptual assessment question frequently asked in preliminary rounds.', 'Hookes law states stress is directly proportional to strain up to the proportional limit of the material within its elastic region.'),
(1, 'HR / Behavioral', 'Easy', 'Career Goals - Set 1', 'Where do you see yourself in 3 to 5 years? (Variation 1)', 'Fundamental analytical and conceptual assessment question frequently asked in preliminary rounds.', 'Focus on mastering core engineering craft, acquiring domain certifications, taking ownership of end-to-end features, and mentoring junior team members.'),
(1, 'HR / Behavioral', 'Easy', 'Work Ethic - Set 1', 'How do you handle working on tasks when requirements change frequently? (Variation 1)', 'Fundamental analytical and conceptual assessment question frequently asked in preliminary rounds.', 'Embrace agile adaptability, clarify the rationale behind changes, break work into smaller modular increments, and communicate revised timelines proactively.'),
(2, 'Aptitude', 'Medium', 'Percentages & Ratios - Set 2', 'A sum of money doubles itself in 5 years at simple interest. In how many years will it become 4 times itself? (Variation 2)', 'Fundamental analytical and conceptual assessment question frequently asked in preliminary rounds.', 'Simple interest earned in 5 years is equal to Principal P. To become 4 times, interest needed is 3P. Time required = 3 * 5 = 15 years.'),
(2, 'Aptitude', 'Medium', 'Time and Work - Set 2', 'A can complete a project in 12 days and B in 16 days. If they work together for 4 days, what fraction of work is left? (Variation 2)', 'Fundamental analytical and conceptual assessment question frequently asked in preliminary rounds.', 'A rate is 1/12, B rate is 1/16. Combined 1 day work = 7/48. In 4 days they complete 28/48 = 7/12. Remaining fraction = 1 - 7/12 = 5/12.'),
(2, 'Technical', 'Medium', 'Data Structures - Set 2', 'Explain the difference between a Stack and a Queue with real-world applications. (Variation 2)', 'Fundamental analytical and conceptual assessment question frequently asked in preliminary rounds.', 'Stack follows Last-In First-Out (LIFO), used in browser back-history, call stacks, and undo buffers. Queue follows First-In First-Out (FIFO), used in printer queues, CPU task scheduling, and message brokers.'),
(2, 'Technical', 'Medium', 'Web Development - Set 2', 'What is CORS (Cross-Origin Resource Sharing) and how does a server allow requests from specific origins? (Variation 2)', 'Fundamental analytical and conceptual assessment question frequently asked in preliminary rounds.', 'CORS is a browser security mechanism that restricts HTTP requests initiated from scripts outside the origin domain. Servers configure Access-Control-Allow-Origin response headers to permit trusted origins.'),
(2, 'Technical', 'Medium', 'Operating Systems - Set 2', 'What is Deadlock and what are the four Coffman conditions necessary for deadlock to occur? (Variation 2)', 'Fundamental analytical and conceptual assessment question frequently asked in preliminary rounds.', 'Deadlock is a state where processes are blocked because each holds a resource needed by another. The 4 conditions are: Mutual Exclusion, Hold and Wait, No Preemption, and Circular Wait.'),
(2, 'Technical', 'Medium', 'Core Engineering - Set 2', 'What is Hookes Law and up to what limit is it strictly valid? (Variation 2)', 'Fundamental analytical and conceptual assessment question frequently asked in preliminary rounds.', 'Hookes law states stress is directly proportional to strain up to the proportional limit of the material within its elastic region.'),
(2, 'HR / Behavioral', 'Medium', 'Career Goals - Set 2', 'Where do you see yourself in 3 to 5 years? (Variation 2)', 'Fundamental analytical and conceptual assessment question frequently asked in preliminary rounds.', 'Focus on mastering core engineering craft, acquiring domain certifications, taking ownership of end-to-end features, and mentoring junior team members.'),
(2, 'HR / Behavioral', 'Medium', 'Work Ethic - Set 2', 'How do you handle working on tasks when requirements change frequently? (Variation 2)', 'Fundamental analytical and conceptual assessment question frequently asked in preliminary rounds.', 'Embrace agile adaptability, clarify the rationale behind changes, break work into smaller modular increments, and communicate revised timelines proactively.'),
(3, 'Aptitude', 'Hard', 'Percentages & Ratios - Set 3', 'A sum of money doubles itself in 5 years at simple interest. In how many years will it become 4 times itself? (Variation 3)', 'Fundamental analytical and conceptual assessment question frequently asked in preliminary rounds.', 'Simple interest earned in 5 years is equal to Principal P. To become 4 times, interest needed is 3P. Time required = 3 * 5 = 15 years.'),
(3, 'Aptitude', 'Hard', 'Time and Work - Set 3', 'A can complete a project in 12 days and B in 16 days. If they work together for 4 days, what fraction of work is left? (Variation 3)', 'Fundamental analytical and conceptual assessment question frequently asked in preliminary rounds.', 'A rate is 1/12, B rate is 1/16. Combined 1 day work = 7/48. In 4 days they complete 28/48 = 7/12. Remaining fraction = 1 - 7/12 = 5/12.'),
(3, 'Technical', 'Hard', 'Data Structures - Set 3', 'Explain the difference between a Stack and a Queue with real-world applications. (Variation 3)', 'Fundamental analytical and conceptual assessment question frequently asked in preliminary rounds.', 'Stack follows Last-In First-Out (LIFO), used in browser back-history, call stacks, and undo buffers. Queue follows First-In First-Out (FIFO), used in printer queues, CPU task scheduling, and message brokers.'),
(3, 'Technical', 'Hard', 'Web Development - Set 3', 'What is CORS (Cross-Origin Resource Sharing) and how does a server allow requests from specific origins? (Variation 3)', 'Fundamental analytical and conceptual assessment question frequently asked in preliminary rounds.', 'CORS is a browser security mechanism that restricts HTTP requests initiated from scripts outside the origin domain. Servers configure Access-Control-Allow-Origin response headers to permit trusted origins.'),
(3, 'Technical', 'Hard', 'Operating Systems - Set 3', 'What is Deadlock and what are the four Coffman conditions necessary for deadlock to occur? (Variation 3)', 'Fundamental analytical and conceptual assessment question frequently asked in preliminary rounds.', 'Deadlock is a state where processes are blocked because each holds a resource needed by another. The 4 conditions are: Mutual Exclusion, Hold and Wait, No Preemption, and Circular Wait.'),
(3, 'Technical', 'Hard', 'Core Engineering - Set 3', 'What is Hookes Law and up to what limit is it strictly valid? (Variation 3)', 'Fundamental analytical and conceptual assessment question frequently asked in preliminary rounds.', 'Hookes law states stress is directly proportional to strain up to the proportional limit of the material within its elastic region.'),
(3, 'HR / Behavioral', 'Hard', 'Career Goals - Set 3', 'Where do you see yourself in 3 to 5 years? (Variation 3)', 'Fundamental analytical and conceptual assessment question frequently asked in preliminary rounds.', 'Focus on mastering core engineering craft, acquiring domain certifications, taking ownership of end-to-end features, and mentoring junior team members.'),
(3, 'HR / Behavioral', 'Hard', 'Work Ethic - Set 3', 'How do you handle working on tasks when requirements change frequently? (Variation 3)', 'Fundamental analytical and conceptual assessment question frequently asked in preliminary rounds.', 'Embrace agile adaptability, clarify the rationale behind changes, break work into smaller modular increments, and communicate revised timelines proactively.'),
(4, 'Aptitude', 'Easy', 'Percentages & Ratios - Set 4', 'A sum of money doubles itself in 5 years at simple interest. In how many years will it become 4 times itself? (Variation 4)', 'Fundamental analytical and conceptual assessment question frequently asked in preliminary rounds.', 'Simple interest earned in 5 years is equal to Principal P. To become 4 times, interest needed is 3P. Time required = 3 * 5 = 15 years.'),
(4, 'Aptitude', 'Easy', 'Time and Work - Set 4', 'A can complete a project in 12 days and B in 16 days. If they work together for 4 days, what fraction of work is left? (Variation 4)', 'Fundamental analytical and conceptual assessment question frequently asked in preliminary rounds.', 'A rate is 1/12, B rate is 1/16. Combined 1 day work = 7/48. In 4 days they complete 28/48 = 7/12. Remaining fraction = 1 - 7/12 = 5/12.'),
(4, 'Technical', 'Easy', 'Data Structures - Set 4', 'Explain the difference between a Stack and a Queue with real-world applications. (Variation 4)', 'Fundamental analytical and conceptual assessment question frequently asked in preliminary rounds.', 'Stack follows Last-In First-Out (LIFO), used in browser back-history, call stacks, and undo buffers. Queue follows First-In First-Out (FIFO), used in printer queues, CPU task scheduling, and message brokers.'),
(4, 'Technical', 'Easy', 'Web Development - Set 4', 'What is CORS (Cross-Origin Resource Sharing) and how does a server allow requests from specific origins? (Variation 4)', 'Fundamental analytical and conceptual assessment question frequently asked in preliminary rounds.', 'CORS is a browser security mechanism that restricts HTTP requests initiated from scripts outside the origin domain. Servers configure Access-Control-Allow-Origin response headers to permit trusted origins.'),
(4, 'Technical', 'Easy', 'Operating Systems - Set 4', 'What is Deadlock and what are the four Coffman conditions necessary for deadlock to occur? (Variation 4)', 'Fundamental analytical and conceptual assessment question frequently asked in preliminary rounds.', 'Deadlock is a state where processes are blocked because each holds a resource needed by another. The 4 conditions are: Mutual Exclusion, Hold and Wait, No Preemption, and Circular Wait.'),
(4, 'Technical', 'Easy', 'Core Engineering - Set 4', 'What is Hookes Law and up to what limit is it strictly valid? (Variation 4)', 'Fundamental analytical and conceptual assessment question frequently asked in preliminary rounds.', 'Hookes law states stress is directly proportional to strain up to the proportional limit of the material within its elastic region.'),
(4, 'HR / Behavioral', 'Easy', 'Career Goals - Set 4', 'Where do you see yourself in 3 to 5 years? (Variation 4)', 'Fundamental analytical and conceptual assessment question frequently asked in preliminary rounds.', 'Focus on mastering core engineering craft, acquiring domain certifications, taking ownership of end-to-end features, and mentoring junior team members.'),
(4, 'HR / Behavioral', 'Easy', 'Work Ethic - Set 4', 'How do you handle working on tasks when requirements change frequently? (Variation 4)', 'Fundamental analytical and conceptual assessment question frequently asked in preliminary rounds.', 'Embrace agile adaptability, clarify the rationale behind changes, break work into smaller modular increments, and communicate revised timelines proactively.'),
(5, 'Aptitude', 'Medium', 'Percentages & Ratios - Set 5', 'A sum of money doubles itself in 5 years at simple interest. In how many years will it become 4 times itself? (Variation 5)', 'Fundamental analytical and conceptual assessment question frequently asked in preliminary rounds.', 'Simple interest earned in 5 years is equal to Principal P. To become 4 times, interest needed is 3P. Time required = 3 * 5 = 15 years.'),
(5, 'Aptitude', 'Medium', 'Time and Work - Set 5', 'A can complete a project in 12 days and B in 16 days. If they work together for 4 days, what fraction of work is left? (Variation 5)', 'Fundamental analytical and conceptual assessment question frequently asked in preliminary rounds.', 'A rate is 1/12, B rate is 1/16. Combined 1 day work = 7/48. In 4 days they complete 28/48 = 7/12. Remaining fraction = 1 - 7/12 = 5/12.'),
(5, 'Technical', 'Medium', 'Data Structures - Set 5', 'Explain the difference between a Stack and a Queue with real-world applications. (Variation 5)', 'Fundamental analytical and conceptual assessment question frequently asked in preliminary rounds.', 'Stack follows Last-In First-Out (LIFO), used in browser back-history, call stacks, and undo buffers. Queue follows First-In First-Out (FIFO), used in printer queues, CPU task scheduling, and message brokers.'),
(5, 'Technical', 'Medium', 'Web Development - Set 5', 'What is CORS (Cross-Origin Resource Sharing) and how does a server allow requests from specific origins? (Variation 5)', 'Fundamental analytical and conceptual assessment question frequently asked in preliminary rounds.', 'CORS is a browser security mechanism that restricts HTTP requests initiated from scripts outside the origin domain. Servers configure Access-Control-Allow-Origin response headers to permit trusted origins.'),
(5, 'Technical', 'Medium', 'Operating Systems - Set 5', 'What is Deadlock and what are the four Coffman conditions necessary for deadlock to occur? (Variation 5)', 'Fundamental analytical and conceptual assessment question frequently asked in preliminary rounds.', 'Deadlock is a state where processes are blocked because each holds a resource needed by another. The 4 conditions are: Mutual Exclusion, Hold and Wait, No Preemption, and Circular Wait.'),
(5, 'Technical', 'Medium', 'Core Engineering - Set 5', 'What is Hookes Law and up to what limit is it strictly valid? (Variation 5)', 'Fundamental analytical and conceptual assessment question frequently asked in preliminary rounds.', 'Hookes law states stress is directly proportional to strain up to the proportional limit of the material within its elastic region.'),
(5, 'HR / Behavioral', 'Medium', 'Career Goals - Set 5', 'Where do you see yourself in 3 to 5 years? (Variation 5)', 'Fundamental analytical and conceptual assessment question frequently asked in preliminary rounds.', 'Focus on mastering core engineering craft, acquiring domain certifications, taking ownership of end-to-end features, and mentoring junior team members.'),
(5, 'HR / Behavioral', 'Medium', 'Work Ethic - Set 5', 'How do you handle working on tasks when requirements change frequently? (Variation 5)', 'Fundamental analytical and conceptual assessment question frequently asked in preliminary rounds.', 'Embrace agile adaptability, clarify the rationale behind changes, break work into smaller modular increments, and communicate revised timelines proactively.'),
(1, 'Aptitude', 'Hard', 'Percentages & Ratios - Set 6', 'A sum of money doubles itself in 5 years at simple interest. In how many years will it become 4 times itself? (Variation 6)', 'Fundamental analytical and conceptual assessment question frequently asked in preliminary rounds.', 'Simple interest earned in 5 years is equal to Principal P. To become 4 times, interest needed is 3P. Time required = 3 * 5 = 15 years.'),
(1, 'Aptitude', 'Hard', 'Time and Work - Set 6', 'A can complete a project in 12 days and B in 16 days. If they work together for 4 days, what fraction of work is left? (Variation 6)', 'Fundamental analytical and conceptual assessment question frequently asked in preliminary rounds.', 'A rate is 1/12, B rate is 1/16. Combined 1 day work = 7/48. In 4 days they complete 28/48 = 7/12. Remaining fraction = 1 - 7/12 = 5/12.'),
(1, 'Technical', 'Hard', 'Data Structures - Set 6', 'Explain the difference between a Stack and a Queue with real-world applications. (Variation 6)', 'Fundamental analytical and conceptual assessment question frequently asked in preliminary rounds.', 'Stack follows Last-In First-Out (LIFO), used in browser back-history, call stacks, and undo buffers. Queue follows First-In First-Out (FIFO), used in printer queues, CPU task scheduling, and message brokers.'),
(1, 'Technical', 'Hard', 'Web Development - Set 6', 'What is CORS (Cross-Origin Resource Sharing) and how does a server allow requests from specific origins? (Variation 6)', 'Fundamental analytical and conceptual assessment question frequently asked in preliminary rounds.', 'CORS is a browser security mechanism that restricts HTTP requests initiated from scripts outside the origin domain. Servers configure Access-Control-Allow-Origin response headers to permit trusted origins.'),
(1, 'Technical', 'Hard', 'Operating Systems - Set 6', 'What is Deadlock and what are the four Coffman conditions necessary for deadlock to occur? (Variation 6)', 'Fundamental analytical and conceptual assessment question frequently asked in preliminary rounds.', 'Deadlock is a state where processes are blocked because each holds a resource needed by another. The 4 conditions are: Mutual Exclusion, Hold and Wait, No Preemption, and Circular Wait.'),
(1, 'Technical', 'Hard', 'Core Engineering - Set 6', 'What is Hookes Law and up to what limit is it strictly valid? (Variation 6)', 'Fundamental analytical and conceptual assessment question frequently asked in preliminary rounds.', 'Hookes law states stress is directly proportional to strain up to the proportional limit of the material within its elastic region.'),
(1, 'HR / Behavioral', 'Hard', 'Career Goals - Set 6', 'Where do you see yourself in 3 to 5 years? (Variation 6)', 'Fundamental analytical and conceptual assessment question frequently asked in preliminary rounds.', 'Focus on mastering core engineering craft, acquiring domain certifications, taking ownership of end-to-end features, and mentoring junior team members.'),
(1, 'HR / Behavioral', 'Hard', 'Work Ethic - Set 6', 'How do you handle working on tasks when requirements change frequently? (Variation 6)', 'Fundamental analytical and conceptual assessment question frequently asked in preliminary rounds.', 'Embrace agile adaptability, clarify the rationale behind changes, break work into smaller modular increments, and communicate revised timelines proactively.'),
(2, 'Aptitude', 'Easy', 'Percentages & Ratios - Set 7', 'A sum of money doubles itself in 5 years at simple interest. In how many years will it become 4 times itself? (Variation 7)', 'Fundamental analytical and conceptual assessment question frequently asked in preliminary rounds.', 'Simple interest earned in 5 years is equal to Principal P. To become 4 times, interest needed is 3P. Time required = 3 * 5 = 15 years.'),
(2, 'Aptitude', 'Easy', 'Time and Work - Set 7', 'A can complete a project in 12 days and B in 16 days. If they work together for 4 days, what fraction of work is left? (Variation 7)', 'Fundamental analytical and conceptual assessment question frequently asked in preliminary rounds.', 'A rate is 1/12, B rate is 1/16. Combined 1 day work = 7/48. In 4 days they complete 28/48 = 7/12. Remaining fraction = 1 - 7/12 = 5/12.'),
(2, 'Technical', 'Easy', 'Data Structures - Set 7', 'Explain the difference between a Stack and a Queue with real-world applications. (Variation 7)', 'Fundamental analytical and conceptual assessment question frequently asked in preliminary rounds.', 'Stack follows Last-In First-Out (LIFO), used in browser back-history, call stacks, and undo buffers. Queue follows First-In First-Out (FIFO), used in printer queues, CPU task scheduling, and message brokers.'),
(2, 'Technical', 'Easy', 'Web Development - Set 7', 'What is CORS (Cross-Origin Resource Sharing) and how does a server allow requests from specific origins? (Variation 7)', 'Fundamental analytical and conceptual assessment question frequently asked in preliminary rounds.', 'CORS is a browser security mechanism that restricts HTTP requests initiated from scripts outside the origin domain. Servers configure Access-Control-Allow-Origin response headers to permit trusted origins.'),
(2, 'Technical', 'Easy', 'Operating Systems - Set 7', 'What is Deadlock and what are the four Coffman conditions necessary for deadlock to occur? (Variation 7)', 'Fundamental analytical and conceptual assessment question frequently asked in preliminary rounds.', 'Deadlock is a state where processes are blocked because each holds a resource needed by another. The 4 conditions are: Mutual Exclusion, Hold and Wait, No Preemption, and Circular Wait.'),
(2, 'Technical', 'Easy', 'Core Engineering - Set 7', 'What is Hookes Law and up to what limit is it strictly valid? (Variation 7)', 'Fundamental analytical and conceptual assessment question frequently asked in preliminary rounds.', 'Hookes law states stress is directly proportional to strain up to the proportional limit of the material within its elastic region.'),
(2, 'HR / Behavioral', 'Easy', 'Career Goals - Set 7', 'Where do you see yourself in 3 to 5 years? (Variation 7)', 'Fundamental analytical and conceptual assessment question frequently asked in preliminary rounds.', 'Focus on mastering core engineering craft, acquiring domain certifications, taking ownership of end-to-end features, and mentoring junior team members.'),
(2, 'HR / Behavioral', 'Easy', 'Work Ethic - Set 7', 'How do you handle working on tasks when requirements change frequently? (Variation 7)', 'Fundamental analytical and conceptual assessment question frequently asked in preliminary rounds.', 'Embrace agile adaptability, clarify the rationale behind changes, break work into smaller modular increments, and communicate revised timelines proactively.'),
(3, 'Aptitude', 'Medium', 'Percentages & Ratios - Set 8', 'A sum of money doubles itself in 5 years at simple interest. In how many years will it become 4 times itself? (Variation 8)', 'Fundamental analytical and conceptual assessment question frequently asked in preliminary rounds.', 'Simple interest earned in 5 years is equal to Principal P. To become 4 times, interest needed is 3P. Time required = 3 * 5 = 15 years.'),
(3, 'Aptitude', 'Medium', 'Time and Work - Set 8', 'A can complete a project in 12 days and B in 16 days. If they work together for 4 days, what fraction of work is left? (Variation 8)', 'Fundamental analytical and conceptual assessment question frequently asked in preliminary rounds.', 'A rate is 1/12, B rate is 1/16. Combined 1 day work = 7/48. In 4 days they complete 28/48 = 7/12. Remaining fraction = 1 - 7/12 = 5/12.'),
(3, 'Technical', 'Medium', 'Data Structures - Set 8', 'Explain the difference between a Stack and a Queue with real-world applications. (Variation 8)', 'Fundamental analytical and conceptual assessment question frequently asked in preliminary rounds.', 'Stack follows Last-In First-Out (LIFO), used in browser back-history, call stacks, and undo buffers. Queue follows First-In First-Out (FIFO), used in printer queues, CPU task scheduling, and message brokers.'),
(3, 'Technical', 'Medium', 'Web Development - Set 8', 'What is CORS (Cross-Origin Resource Sharing) and how does a server allow requests from specific origins? (Variation 8)', 'Fundamental analytical and conceptual assessment question frequently asked in preliminary rounds.', 'CORS is a browser security mechanism that restricts HTTP requests initiated from scripts outside the origin domain. Servers configure Access-Control-Allow-Origin response headers to permit trusted origins.'),
(3, 'Technical', 'Medium', 'Operating Systems - Set 8', 'What is Deadlock and what are the four Coffman conditions necessary for deadlock to occur? (Variation 8)', 'Fundamental analytical and conceptual assessment question frequently asked in preliminary rounds.', 'Deadlock is a state where processes are blocked because each holds a resource needed by another. The 4 conditions are: Mutual Exclusion, Hold and Wait, No Preemption, and Circular Wait.'),
(3, 'Technical', 'Medium', 'Core Engineering - Set 8', 'What is Hookes Law and up to what limit is it strictly valid? (Variation 8)', 'Fundamental analytical and conceptual assessment question frequently asked in preliminary rounds.', 'Hookes law states stress is directly proportional to strain up to the proportional limit of the material within its elastic region.'),
(3, 'HR / Behavioral', 'Medium', 'Career Goals - Set 8', 'Where do you see yourself in 3 to 5 years? (Variation 8)', 'Fundamental analytical and conceptual assessment question frequently asked in preliminary rounds.', 'Focus on mastering core engineering craft, acquiring domain certifications, taking ownership of end-to-end features, and mentoring junior team members.'),
(3, 'HR / Behavioral', 'Medium', 'Work Ethic - Set 8', 'How do you handle working on tasks when requirements change frequently? (Variation 8)', 'Fundamental analytical and conceptual assessment question frequently asked in preliminary rounds.', 'Embrace agile adaptability, clarify the rationale behind changes, break work into smaller modular increments, and communicate revised timelines proactively.'),
(4, 'Aptitude', 'Hard', 'Percentages & Ratios - Set 9', 'A sum of money doubles itself in 5 years at simple interest. In how many years will it become 4 times itself? (Variation 9)', 'Fundamental analytical and conceptual assessment question frequently asked in preliminary rounds.', 'Simple interest earned in 5 years is equal to Principal P. To become 4 times, interest needed is 3P. Time required = 3 * 5 = 15 years.'),
(4, 'Aptitude', 'Hard', 'Time and Work - Set 9', 'A can complete a project in 12 days and B in 16 days. If they work together for 4 days, what fraction of work is left? (Variation 9)', 'Fundamental analytical and conceptual assessment question frequently asked in preliminary rounds.', 'A rate is 1/12, B rate is 1/16. Combined 1 day work = 7/48. In 4 days they complete 28/48 = 7/12. Remaining fraction = 1 - 7/12 = 5/12.'),
(4, 'Technical', 'Hard', 'Data Structures - Set 9', 'Explain the difference between a Stack and a Queue with real-world applications. (Variation 9)', 'Fundamental analytical and conceptual assessment question frequently asked in preliminary rounds.', 'Stack follows Last-In First-Out (LIFO), used in browser back-history, call stacks, and undo buffers. Queue follows First-In First-Out (FIFO), used in printer queues, CPU task scheduling, and message brokers.'),
(4, 'Technical', 'Hard', 'Web Development - Set 9', 'What is CORS (Cross-Origin Resource Sharing) and how does a server allow requests from specific origins? (Variation 9)', 'Fundamental analytical and conceptual assessment question frequently asked in preliminary rounds.', 'CORS is a browser security mechanism that restricts HTTP requests initiated from scripts outside the origin domain. Servers configure Access-Control-Allow-Origin response headers to permit trusted origins.'),
(4, 'Technical', 'Hard', 'Operating Systems - Set 9', 'What is Deadlock and what are the four Coffman conditions necessary for deadlock to occur? (Variation 9)', 'Fundamental analytical and conceptual assessment question frequently asked in preliminary rounds.', 'Deadlock is a state where processes are blocked because each holds a resource needed by another. The 4 conditions are: Mutual Exclusion, Hold and Wait, No Preemption, and Circular Wait.'),
(4, 'Technical', 'Hard', 'Core Engineering - Set 9', 'What is Hookes Law and up to what limit is it strictly valid? (Variation 9)', 'Fundamental analytical and conceptual assessment question frequently asked in preliminary rounds.', 'Hookes law states stress is directly proportional to strain up to the proportional limit of the material within its elastic region.'),
(4, 'HR / Behavioral', 'Hard', 'Career Goals - Set 9', 'Where do you see yourself in 3 to 5 years? (Variation 9)', 'Fundamental analytical and conceptual assessment question frequently asked in preliminary rounds.', 'Focus on mastering core engineering craft, acquiring domain certifications, taking ownership of end-to-end features, and mentoring junior team members.'),
(4, 'HR / Behavioral', 'Hard', 'Work Ethic - Set 9', 'How do you handle working on tasks when requirements change frequently? (Variation 9)', 'Fundamental analytical and conceptual assessment question frequently asked in preliminary rounds.', 'Embrace agile adaptability, clarify the rationale behind changes, break work into smaller modular increments, and communicate revised timelines proactively.'),
(5, 'Aptitude', 'Easy', 'Percentages & Ratios - Set 10', 'A sum of money doubles itself in 5 years at simple interest. In how many years will it become 4 times itself? (Variation 10)', 'Fundamental analytical and conceptual assessment question frequently asked in preliminary rounds.', 'Simple interest earned in 5 years is equal to Principal P. To become 4 times, interest needed is 3P. Time required = 3 * 5 = 15 years.'),
(5, 'Aptitude', 'Easy', 'Time and Work - Set 10', 'A can complete a project in 12 days and B in 16 days. If they work together for 4 days, what fraction of work is left? (Variation 10)', 'Fundamental analytical and conceptual assessment question frequently asked in preliminary rounds.', 'A rate is 1/12, B rate is 1/16. Combined 1 day work = 7/48. In 4 days they complete 28/48 = 7/12. Remaining fraction = 1 - 7/12 = 5/12.'),
(5, 'Technical', 'Easy', 'Data Structures - Set 10', 'Explain the difference between a Stack and a Queue with real-world applications. (Variation 10)', 'Fundamental analytical and conceptual assessment question frequently asked in preliminary rounds.', 'Stack follows Last-In First-Out (LIFO), used in browser back-history, call stacks, and undo buffers. Queue follows First-In First-Out (FIFO), used in printer queues, CPU task scheduling, and message brokers.'),
(5, 'Technical', 'Easy', 'Web Development - Set 10', 'What is CORS (Cross-Origin Resource Sharing) and how does a server allow requests from specific origins? (Variation 10)', 'Fundamental analytical and conceptual assessment question frequently asked in preliminary rounds.', 'CORS is a browser security mechanism that restricts HTTP requests initiated from scripts outside the origin domain. Servers configure Access-Control-Allow-Origin response headers to permit trusted origins.'),
(5, 'Technical', 'Easy', 'Operating Systems - Set 10', 'What is Deadlock and what are the four Coffman conditions necessary for deadlock to occur? (Variation 10)', 'Fundamental analytical and conceptual assessment question frequently asked in preliminary rounds.', 'Deadlock is a state where processes are blocked because each holds a resource needed by another. The 4 conditions are: Mutual Exclusion, Hold and Wait, No Preemption, and Circular Wait.'),
(5, 'Technical', 'Easy', 'Core Engineering - Set 10', 'What is Hookes Law and up to what limit is it strictly valid? (Variation 10)', 'Fundamental analytical and conceptual assessment question frequently asked in preliminary rounds.', 'Hookes law states stress is directly proportional to strain up to the proportional limit of the material within its elastic region.'),
(5, 'HR / Behavioral', 'Easy', 'Career Goals - Set 10', 'Where do you see yourself in 3 to 5 years? (Variation 10)', 'Fundamental analytical and conceptual assessment question frequently asked in preliminary rounds.', 'Focus on mastering core engineering craft, acquiring domain certifications, taking ownership of end-to-end features, and mentoring junior team members.'),
(5, 'HR / Behavioral', 'Easy', 'Work Ethic - Set 10', 'How do you handle working on tasks when requirements change frequently? (Variation 10)', 'Fundamental analytical and conceptual assessment question frequently asked in preliminary rounds.', 'Embrace agile adaptability, clarify the rationale behind changes, break work into smaller modular increments, and communicate revised timelines proactively.'),
(1, 'Aptitude', 'Medium', 'Percentages & Ratios - Set 11', 'A sum of money doubles itself in 5 years at simple interest. In how many years will it become 4 times itself? (Variation 11)', 'Fundamental analytical and conceptual assessment question frequently asked in preliminary rounds.', 'Simple interest earned in 5 years is equal to Principal P. To become 4 times, interest needed is 3P. Time required = 3 * 5 = 15 years.'),
(1, 'Aptitude', 'Medium', 'Time and Work - Set 11', 'A can complete a project in 12 days and B in 16 days. If they work together for 4 days, what fraction of work is left? (Variation 11)', 'Fundamental analytical and conceptual assessment question frequently asked in preliminary rounds.', 'A rate is 1/12, B rate is 1/16. Combined 1 day work = 7/48. In 4 days they complete 28/48 = 7/12. Remaining fraction = 1 - 7/12 = 5/12.'),
(1, 'Technical', 'Medium', 'Data Structures - Set 11', 'Explain the difference between a Stack and a Queue with real-world applications. (Variation 11)', 'Fundamental analytical and conceptual assessment question frequently asked in preliminary rounds.', 'Stack follows Last-In First-Out (LIFO), used in browser back-history, call stacks, and undo buffers. Queue follows First-In First-Out (FIFO), used in printer queues, CPU task scheduling, and message brokers.'),
(1, 'Technical', 'Medium', 'Web Development - Set 11', 'What is CORS (Cross-Origin Resource Sharing) and how does a server allow requests from specific origins? (Variation 11)', 'Fundamental analytical and conceptual assessment question frequently asked in preliminary rounds.', 'CORS is a browser security mechanism that restricts HTTP requests initiated from scripts outside the origin domain. Servers configure Access-Control-Allow-Origin response headers to permit trusted origins.'),
(1, 'Technical', 'Medium', 'Operating Systems - Set 11', 'What is Deadlock and what are the four Coffman conditions necessary for deadlock to occur? (Variation 11)', 'Fundamental analytical and conceptual assessment question frequently asked in preliminary rounds.', 'Deadlock is a state where processes are blocked because each holds a resource needed by another. The 4 conditions are: Mutual Exclusion, Hold and Wait, No Preemption, and Circular Wait.'),
(1, 'Technical', 'Medium', 'Core Engineering - Set 11', 'What is Hookes Law and up to what limit is it strictly valid? (Variation 11)', 'Fundamental analytical and conceptual assessment question frequently asked in preliminary rounds.', 'Hookes law states stress is directly proportional to strain up to the proportional limit of the material within its elastic region.'),
(1, 'HR / Behavioral', 'Medium', 'Career Goals - Set 11', 'Where do you see yourself in 3 to 5 years? (Variation 11)', 'Fundamental analytical and conceptual assessment question frequently asked in preliminary rounds.', 'Focus on mastering core engineering craft, acquiring domain certifications, taking ownership of end-to-end features, and mentoring junior team members.'),
(1, 'HR / Behavioral', 'Medium', 'Work Ethic - Set 11', 'How do you handle working on tasks when requirements change frequently? (Variation 11)', 'Fundamental analytical and conceptual assessment question frequently asked in preliminary rounds.', 'Embrace agile adaptability, clarify the rationale behind changes, break work into smaller modular increments, and communicate revised timelines proactively.'),
(2, 'Aptitude', 'Hard', 'Percentages & Ratios - Set 12', 'A sum of money doubles itself in 5 years at simple interest. In how many years will it become 4 times itself? (Variation 12)', 'Fundamental analytical and conceptual assessment question frequently asked in preliminary rounds.', 'Simple interest earned in 5 years is equal to Principal P. To become 4 times, interest needed is 3P. Time required = 3 * 5 = 15 years.'),
(2, 'Aptitude', 'Hard', 'Time and Work - Set 12', 'A can complete a project in 12 days and B in 16 days. If they work together for 4 days, what fraction of work is left? (Variation 12)', 'Fundamental analytical and conceptual assessment question frequently asked in preliminary rounds.', 'A rate is 1/12, B rate is 1/16. Combined 1 day work = 7/48. In 4 days they complete 28/48 = 7/12. Remaining fraction = 1 - 7/12 = 5/12.'),
(2, 'Technical', 'Hard', 'Data Structures - Set 12', 'Explain the difference between a Stack and a Queue with real-world applications. (Variation 12)', 'Fundamental analytical and conceptual assessment question frequently asked in preliminary rounds.', 'Stack follows Last-In First-Out (LIFO), used in browser back-history, call stacks, and undo buffers. Queue follows First-In First-Out (FIFO), used in printer queues, CPU task scheduling, and message brokers.'),
(2, 'Technical', 'Hard', 'Web Development - Set 12', 'What is CORS (Cross-Origin Resource Sharing) and how does a server allow requests from specific origins? (Variation 12)', 'Fundamental analytical and conceptual assessment question frequently asked in preliminary rounds.', 'CORS is a browser security mechanism that restricts HTTP requests initiated from scripts outside the origin domain. Servers configure Access-Control-Allow-Origin response headers to permit trusted origins.'),
(2, 'Technical', 'Hard', 'Operating Systems - Set 12', 'What is Deadlock and what are the four Coffman conditions necessary for deadlock to occur? (Variation 12)', 'Fundamental analytical and conceptual assessment question frequently asked in preliminary rounds.', 'Deadlock is a state where processes are blocked because each holds a resource needed by another. The 4 conditions are: Mutual Exclusion, Hold and Wait, No Preemption, and Circular Wait.'),
(2, 'Technical', 'Hard', 'Core Engineering - Set 12', 'What is Hookes Law and up to what limit is it strictly valid? (Variation 12)', 'Fundamental analytical and conceptual assessment question frequently asked in preliminary rounds.', 'Hookes law states stress is directly proportional to strain up to the proportional limit of the material within its elastic region.'),
(2, 'HR / Behavioral', 'Hard', 'Career Goals - Set 12', 'Where do you see yourself in 3 to 5 years? (Variation 12)', 'Fundamental analytical and conceptual assessment question frequently asked in preliminary rounds.', 'Focus on mastering core engineering craft, acquiring domain certifications, taking ownership of end-to-end features, and mentoring junior team members.'),
(2, 'HR / Behavioral', 'Hard', 'Work Ethic - Set 12', 'How do you handle working on tasks when requirements change frequently? (Variation 12)', 'Fundamental analytical and conceptual assessment question frequently asked in preliminary rounds.', 'Embrace agile adaptability, clarify the rationale behind changes, break work into smaller modular increments, and communicate revised timelines proactively.');

