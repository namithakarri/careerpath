-- ========================================================
-- CAREERPATH PLATFORM DATABASE SCHEMA (MySQL 8.0+ Compatible)
-- Project: CareerPath - "Your Qualification Is Not Your Limitation"
-- Normalized Relational Database Design
-- ========================================================

CREATE DATABASE IF NOT EXISTS careerpath_db CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;
USE careerpath_db;

-- 1. Roles Table
CREATE TABLE IF NOT EXISTS roles (
    id INT AUTO_INCREMENT PRIMARY KEY,
    name VARCHAR(50) NOT NULL UNIQUE,
    description VARCHAR(255),
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
) ENGINE=InnoDB;

-- 2. Users Table
CREATE TABLE IF NOT EXISTS users (
    id INT AUTO_INCREMENT PRIMARY KEY,
    full_name VARCHAR(100) NOT NULL,
    email VARCHAR(150) NOT NULL UNIQUE,
    password_hash VARCHAR(255) NOT NULL,
    role VARCHAR(50) DEFAULT 'STUDENT',
    phone VARCHAR(20),
    avatar_url VARCHAR(255),
    current_qualification_id INT,
    current_specialization_id INT,
    experience_level VARCHAR(50) DEFAULT 'Fresher', -- 'Fresher', '1-2 Years', '3-5 Years', '5+ Years'
    target_career_id INT,
    bio TEXT,
    location VARCHAR(100),
    is_active TINYINT(1) DEFAULT 1,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
    INDEX idx_user_email (email),
    INDEX idx_user_role (role)
) ENGINE=InnoDB;

-- 3. Qualifications Table
CREATE TABLE IF NOT EXISTS qualifications (
    id INT AUTO_INCREMENT PRIMARY KEY,
    name VARCHAR(100) NOT NULL UNIQUE, -- e.g., 'B.Tech / B.E.', 'MBBS', 'B.Sc Agriculture', 'B.Com'
    category VARCHAR(100) NOT NULL,    -- 'Engineering', 'Medical & Healthcare', 'Agriculture', 'Business', 'Science', 'Arts & Humanities', 'Diploma'
    short_code VARCHAR(20),            -- 'BTECH', 'MBBS', 'BSC-AGRI', etc.
    description TEXT,
    duration_years DECIMAL(3,1) DEFAULT 4.0,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
) ENGINE=InnoDB;

-- 4. Specializations Table
CREATE TABLE IF NOT EXISTS specializations (
    id INT AUTO_INCREMENT PRIMARY KEY,
    qualification_id INT NOT NULL,
    name VARCHAR(120) NOT NULL,        -- 'Computer Science', 'Mechanical', 'Pharmacy', 'Food Technology', etc.
    code VARCHAR(50),
    description TEXT,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    FOREIGN KEY (qualification_id) REFERENCES qualifications(id) ON DELETE CASCADE,
    INDEX idx_spec_qual (qualification_id)
) ENGINE=InnoDB;

-- 5. Industries Table
CREATE TABLE IF NOT EXISTS industries (
    id INT AUTO_INCREMENT PRIMARY KEY,
    name VARCHAR(100) NOT NULL UNIQUE, -- 'Information Technology', 'Automotive', 'Healthcare', 'Agritech', 'Banking & Finance'
    description TEXT,
    growth_rate VARCHAR(50),
    icon VARCHAR(100),
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
) ENGINE=InnoDB;

-- 6. Companies Table
CREATE TABLE IF NOT EXISTS companies (
    id INT AUTO_INCREMENT PRIMARY KEY,
    name VARCHAR(150) NOT NULL,
    industry_id INT,
    company_type VARCHAR(50) DEFAULT 'Private', -- 'Private', 'Public / Government', 'MNC', 'Startup', 'PSU'
    website VARCHAR(255),
    careers_page_url VARCHAR(255),
    logo_url VARCHAR(255),
    headquarters VARCHAR(150),
    about TEXT,
    employee_count_range VARCHAR(50),
    hiring_status VARCHAR(50) DEFAULT 'Actively Hiring',
    verification_status VARCHAR(50) DEFAULT 'DEMO', -- 'VERIFIED', 'PENDING_VERIFICATION', 'DEMO'
    source_url VARCHAR(255),
    last_verified_at TIMESTAMP NULL,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
    FOREIGN KEY (industry_id) REFERENCES industries(id) ON DELETE SET NULL,
    INDEX idx_comp_industry (industry_id),
    INDEX idx_comp_type (company_type)
) ENGINE=InnoDB;

-- 7. Company Locations Table
CREATE TABLE IF NOT EXISTS company_locations (
    id INT AUTO_INCREMENT PRIMARY KEY,
    company_id INT NOT NULL,
    city VARCHAR(100) NOT NULL,
    state VARCHAR(100),
    country VARCHAR(100) DEFAULT 'India',
    is_headquarters TINYINT(1) DEFAULT 0,
    FOREIGN KEY (company_id) REFERENCES companies(id) ON DELETE CASCADE
) ENGINE=InnoDB;

-- 8. Job Roles / Career Paths Table
CREATE TABLE IF NOT EXISTS job_roles (
    id INT AUTO_INCREMENT PRIMARY KEY,
    title VARCHAR(150) NOT NULL,       -- 'Software Developer', 'Data Analyst', 'Quality Assurance Engineer', etc.
    category VARCHAR(100),             -- Engineering, Healthcare, etc.
    industry_id INT,
    overview TEXT,
    daily_responsibilities TEXT,
    avg_fresher_salary VARCHAR(50),    -- '₹4.5 - ₹8 LPA'
    avg_mid_salary VARCHAR(50),        -- '₹9 - ₹18 LPA'
    growth_outlook VARCHAR(100),       -- 'High Demand (+22% YoY)'
    remote_feasibility VARCHAR(50),    -- 'High', 'Moderate', 'On-Site Required'
    verification_status VARCHAR(50) DEFAULT 'DEMO',
    source_url VARCHAR(255),
    last_verified_at TIMESTAMP NULL,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    FOREIGN KEY (industry_id) REFERENCES industries(id) ON DELETE SET NULL,
    INDEX idx_role_ind (industry_id)
) ENGINE=InnoDB;

-- 9. Qualifications to Job Roles Mapping (Many to Many with suitability score)
CREATE TABLE IF NOT EXISTS qualification_job_roles (
    id INT AUTO_INCREMENT PRIMARY KEY,
    qualification_id INT NOT NULL,
    specialization_id INT,
    job_role_id INT NOT NULL,
    suitability_level VARCHAR(50) DEFAULT 'Direct Match', -- 'Direct Match', 'High Alignment', 'Transition Path'
    notes TEXT,
    FOREIGN KEY (qualification_id) REFERENCES qualifications(id) ON DELETE CASCADE,
    FOREIGN KEY (specialization_id) REFERENCES specializations(id) ON DELETE SET NULL,
    FOREIGN KEY (job_role_id) REFERENCES job_roles(id) ON DELETE CASCADE
) ENGINE=InnoDB;

-- 10. Skills Table
CREATE TABLE IF NOT EXISTS skills (
    id INT AUTO_INCREMENT PRIMARY KEY,
    name VARCHAR(100) NOT NULL UNIQUE, -- 'Java', 'Python', 'SQL', 'AutoCAD', 'Clinical Research'
    category VARCHAR(100),             -- 'Programming', 'Database', 'Tools', 'Core Engineering', 'Soft Skill'
    difficulty_level VARCHAR(50) DEFAULT 'Medium', -- 'Beginner', 'Medium', 'Advanced'
    estimated_hours_to_learn INT DEFAULT 40,
    importance_weight DECIMAL(3,2) DEFAULT 1.0,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    INDEX idx_skill_name (name)
) ENGINE=InnoDB;

-- 11. Role Skills (Skills needed for a role)
CREATE TABLE IF NOT EXISTS role_skills (
    id INT AUTO_INCREMENT PRIMARY KEY,
    job_role_id INT NOT NULL,
    skill_id INT NOT NULL,
    is_mandatory TINYINT(1) DEFAULT 1, -- 1 = Required, 0 = Preferred/Bonus
    priority_level VARCHAR(50) DEFAULT 'High', -- 'Critical', 'High', 'Medium', 'Good to Have'
    learning_order INT DEFAULT 1,
    FOREIGN KEY (job_role_id) REFERENCES job_roles(id) ON DELETE CASCADE,
    FOREIGN KEY (skill_id) REFERENCES skills(id) ON DELETE CASCADE,
    UNIQUE KEY uq_role_skill (job_role_id, skill_id)
) ENGINE=InnoDB;

-- 12. User Skills (Skills user possesses)
CREATE TABLE IF NOT EXISTS user_skills (
    id INT AUTO_INCREMENT PRIMARY KEY,
    user_id INT NOT NULL,
    skill_id INT NOT NULL,
    proficiency_level VARCHAR(50) DEFAULT 'Beginner', -- 'Beginner', 'Intermediate', 'Advanced'
    verified TINYINT(1) DEFAULT 0,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    FOREIGN KEY (user_id) REFERENCES users(id) ON DELETE CASCADE,
    FOREIGN KEY (skill_id) REFERENCES skills(id) ON DELETE CASCADE,
    UNIQUE KEY uq_user_skill (user_id, skill_id)
) ENGINE=InnoDB;

-- 13. Jobs Table
CREATE TABLE IF NOT EXISTS jobs (
    id INT AUTO_INCREMENT PRIMARY KEY,
    title VARCHAR(150) NOT NULL,
    company_id INT NOT NULL,
    job_role_id INT,
    industry_id INT,
    job_type VARCHAR(50) DEFAULT 'Full-Time', -- 'Full-Time', 'Internship', 'Part-Time', 'Contract'
    sector VARCHAR(50) DEFAULT 'Private',     -- 'Private', 'Government / PSU', 'Startup'
    workplace_type VARCHAR(50) DEFAULT 'On-Site', -- 'Remote', 'Hybrid', 'On-Site'
    location VARCHAR(150) NOT NULL,
    experience_required VARCHAR(50) DEFAULT 'Fresher',
    is_fresher_friendly TINYINT(1) DEFAULT 1,
    salary_range VARCHAR(100),
    description TEXT NOT NULL,
    responsibilities TEXT,
    eligibility_criteria TEXT,
    selection_process TEXT,
    application_url VARCHAR(255),
    deadline DATE,
    posted_date DATE DEFAULT (CURRENT_DATE),
    status VARCHAR(50) DEFAULT 'ACTIVE', -- 'ACTIVE', 'EXPIRING_SOON', 'EXPIRED'
    verification_status VARCHAR(50) DEFAULT 'DEMO', -- 'VERIFIED', 'PENDING_VERIFICATION', 'DEMO'
    source_name VARCHAR(100) DEFAULT 'Demo Dataset',
    source_url VARCHAR(255),
    last_verified_at TIMESTAMP NULL,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
    FOREIGN KEY (company_id) REFERENCES companies(id) ON DELETE CASCADE,
    FOREIGN KEY (job_role_id) REFERENCES job_roles(id) ON DELETE SET NULL,
    FOREIGN KEY (industry_id) REFERENCES industries(id) ON DELETE SET NULL,
    INDEX idx_job_status (status),
    INDEX idx_job_fresher (is_fresher_friendly),
    INDEX idx_job_sector (sector)
) ENGINE=InnoDB;

-- 14. Job Skills Mapping
CREATE TABLE IF NOT EXISTS job_skills (
    id INT AUTO_INCREMENT PRIMARY KEY,
    job_id INT NOT NULL,
    skill_id INT NOT NULL,
    is_required TINYINT(1) DEFAULT 1,
    FOREIGN KEY (job_id) REFERENCES jobs(id) ON DELETE CASCADE,
    FOREIGN KEY (skill_id) REFERENCES skills(id) ON DELETE CASCADE,
    UNIQUE KEY uq_job_skill (job_id, skill_id)
) ENGINE=InnoDB;

-- 15. Certifications Table
CREATE TABLE IF NOT EXISTS certifications (
    id INT AUTO_INCREMENT PRIMARY KEY,
    title VARCHAR(150) NOT NULL,
    provider VARCHAR(100) NOT NULL,   -- 'AWS', 'Google', 'Cisco', 'NPTEL', 'Coursera', 'Microsoft'
    skill_id INT,
    difficulty VARCHAR(50) DEFAULT 'Beginner',
    duration VARCHAR(50),
    cost_type VARCHAR(50) DEFAULT 'Paid', -- 'Free', 'Paid', 'Financial Aid Available'
    estimated_cost VARCHAR(50),
    official_url VARCHAR(255),
    description TEXT,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    FOREIGN KEY (skill_id) REFERENCES skills(id) ON DELETE SET NULL
) ENGINE=InnoDB;

-- 16. Role Certifications Mapping
CREATE TABLE IF NOT EXISTS role_certifications (
    id INT AUTO_INCREMENT PRIMARY KEY,
    job_role_id INT NOT NULL,
    certification_id INT NOT NULL,
    recommendation_level VARCHAR(50) DEFAULT 'Highly Recommended',
    FOREIGN KEY (job_role_id) REFERENCES job_roles(id) ON DELETE CASCADE,
    FOREIGN KEY (certification_id) REFERENCES certifications(id) ON DELETE CASCADE
) ENGINE=InnoDB;

-- 17. Preparation Guides & Round Details ("How to Crack This Job")
CREATE TABLE IF NOT EXISTS preparation_guides (
    id INT AUTO_INCREMENT PRIMARY KEY,
    job_role_id INT NOT NULL,
    round_number INT NOT NULL,       -- 1, 2, 3, 4
    round_name VARCHAR(100) NOT NULL,-- 'Aptitude & Logic', 'Coding & DSA', 'Core Technical', 'HR & Behavioral'
    description TEXT,
    tips TEXT,
    estimated_prep_days INT DEFAULT 15,
    FOREIGN KEY (job_role_id) REFERENCES job_roles(id) ON DELETE CASCADE
) ENGINE=InnoDB;

-- 18. Preparation Topics Table
CREATE TABLE IF NOT EXISTS preparation_topics (
    id INT AUTO_INCREMENT PRIMARY KEY,
    guide_id INT NOT NULL,
    topic_name VARCHAR(150) NOT NULL,
    category VARCHAR(100),
    sample_questions TEXT,
    practice_url VARCHAR(255),
    FOREIGN KEY (guide_id) REFERENCES preparation_guides(id) ON DELETE CASCADE
) ENGINE=InnoDB;

-- 19. Learning Resources Hub
CREATE TABLE IF NOT EXISTS learning_resources (
    id INT AUTO_INCREMENT PRIMARY KEY,
    skill_id INT,
    title VARCHAR(200) NOT NULL,
    resource_type VARCHAR(50) DEFAULT 'Course', -- 'Course', 'Documentation', 'Book', 'YouTube', 'Practice Website', 'Project Guide'
    provider VARCHAR(100),
    url VARCHAR(255) NOT NULL,
    is_free TINYINT(1) DEFAULT 1,
    difficulty_level VARCHAR(50) DEFAULT 'Beginner',
    rating DECIMAL(2,1) DEFAULT 4.8,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    FOREIGN KEY (skill_id) REFERENCES skills(id) ON DELETE SET NULL
) ENGINE=InnoDB;

-- 20. Career Roadmaps Table
CREATE TABLE IF NOT EXISTS career_roadmaps (
    id INT AUTO_INCREMENT PRIMARY KEY,
    job_role_id INT NOT NULL,
    title VARCHAR(150) NOT NULL,
    target_timeline_days INT DEFAULT 90, -- 30, 60, or 90 days
    description TEXT,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    FOREIGN KEY (job_role_id) REFERENCES job_roles(id) ON DELETE CASCADE
) ENGINE=InnoDB;

-- 21. Roadmap Steps Table
CREATE TABLE IF NOT EXISTS roadmap_steps (
    id INT AUTO_INCREMENT PRIMARY KEY,
    roadmap_id INT NOT NULL,
    step_number INT NOT NULL,
    phase VARCHAR(50) NOT NULL,      -- '30-Day Foundation', '60-Day Skill Building', '90-Day Applications'
    title VARCHAR(150) NOT NULL,
    description TEXT,
    key_deliverable VARCHAR(255),
    recommended_resources TEXT,
    FOREIGN KEY (roadmap_id) REFERENCES career_roadmaps(id) ON DELETE CASCADE
) ENGINE=InnoDB;

-- 22. Saved Jobs Table
CREATE TABLE IF NOT EXISTS saved_jobs (
    id INT AUTO_INCREMENT PRIMARY KEY,
    user_id INT NOT NULL,
    job_id INT NOT NULL,
    notes TEXT,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    FOREIGN KEY (user_id) REFERENCES users(id) ON DELETE CASCADE,
    FOREIGN KEY (job_id) REFERENCES jobs(id) ON DELETE CASCADE,
    UNIQUE KEY uq_user_saved_job (user_id, job_id)
) ENGINE=InnoDB;

-- 23. Saved Companies Table
CREATE TABLE IF NOT EXISTS saved_companies (
    id INT AUTO_INCREMENT PRIMARY KEY,
    user_id INT NOT NULL,
    company_id INT NOT NULL,
    notes TEXT,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    FOREIGN KEY (user_id) REFERENCES users(id) ON DELETE CASCADE,
    FOREIGN KEY (company_id) REFERENCES companies(id) ON DELETE CASCADE,
    UNIQUE KEY uq_user_saved_company (user_id, company_id)
) ENGINE=InnoDB;

-- 24. Saved Careers Table
CREATE TABLE IF NOT EXISTS saved_careers (
    id INT AUTO_INCREMENT PRIMARY KEY,
    user_id INT NOT NULL,
    job_role_id INT NOT NULL,
    notes TEXT,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    FOREIGN KEY (user_id) REFERENCES users(id) ON DELETE CASCADE,
    FOREIGN KEY (job_role_id) REFERENCES job_roles(id) ON DELETE CASCADE,
    UNIQUE KEY uq_user_saved_career (user_id, job_role_id)
) ENGINE=InnoDB;

-- 25. Job Applications Table (Kanban Application Tracker)
CREATE TABLE IF NOT EXISTS applications (
    id INT AUTO_INCREMENT PRIMARY KEY,
    user_id INT NOT NULL,
    job_id INT NOT NULL,
    status VARCHAR(50) DEFAULT 'Saved', -- 'Saved', 'Applied', 'Assessment', 'Technical Interview', 'HR Interview', 'Offer', 'Rejected'
    applied_date DATE,
    interview_date DATETIME,
    contact_person VARCHAR(100),
    contact_email VARCHAR(100),
    notes TEXT,
    resume_version_used VARCHAR(100),
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
    FOREIGN KEY (user_id) REFERENCES users(id) ON DELETE CASCADE,
    FOREIGN KEY (job_id) REFERENCES jobs(id) ON DELETE CASCADE,
    INDEX idx_app_status (status)
) ENGINE=InnoDB;

-- 26. Application Status History Table
CREATE TABLE IF NOT EXISTS application_status_history (
    id INT AUTO_INCREMENT PRIMARY KEY,
    application_id INT NOT NULL,
    previous_status VARCHAR(50),
    new_status VARCHAR(50) NOT NULL,
    remarks TEXT,
    changed_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    FOREIGN KEY (application_id) REFERENCES applications(id) ON DELETE CASCADE
) ENGINE=InnoDB;

-- 27. Internships Table
CREATE TABLE IF NOT EXISTS internships (
    id INT AUTO_INCREMENT PRIMARY KEY,
    title VARCHAR(150) NOT NULL,
    company_id INT NOT NULL,
    industry_id INT,
    duration_weeks INT DEFAULT 12,
    stipend_amount VARCHAR(50) DEFAULT '₹15,000 / month',
    is_paid TINYINT(1) DEFAULT 1,
    location VARCHAR(100) DEFAULT 'Remote',
    work_mode VARCHAR(50) DEFAULT 'Remote', -- 'Remote', 'On-Site', 'Hybrid'
    skills_required TEXT,
    eligibility TEXT,
    apply_url VARCHAR(255),
    deadline DATE,
    status VARCHAR(50) DEFAULT 'ACTIVE',
    verification_status VARCHAR(50) DEFAULT 'DEMO',
    source_url VARCHAR(255),
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    FOREIGN KEY (company_id) REFERENCES companies(id) ON DELETE CASCADE,
    FOREIGN KEY (industry_id) REFERENCES industries(id) ON DELETE SET NULL
) ENGINE=InnoDB;

-- 28. Scholarships Table
CREATE TABLE IF NOT EXISTS scholarships (
    id INT AUTO_INCREMENT PRIMARY KEY,
    title VARCHAR(200) NOT NULL,
    provider_organization VARCHAR(150) NOT NULL,
    eligible_qualification_ids VARCHAR(100), -- Comma separated or related
    eligibility_criteria TEXT,
    award_amount VARCHAR(100),
    category VARCHAR(100) DEFAULT 'Merit & Need Based',
    state_eligibility VARCHAR(100) DEFAULT 'All India',
    application_deadline DATE,
    official_application_url VARCHAR(255),
    verification_status VARCHAR(50) DEFAULT 'DEMO',
    disclaimer VARCHAR(255) DEFAULT 'Verify dates and eligibility from the official notification before applying.',
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
) ENGINE=InnoDB;

-- 29. Interview Question Bank
CREATE TABLE IF NOT EXISTS interview_questions (
    id INT AUTO_INCREMENT PRIMARY KEY,
    job_role_id INT,
    company_id INT,
    question TEXT NOT NULL,
    round_type VARCHAR(50) DEFAULT 'Technical', -- 'Aptitude', 'Coding', 'Technical', 'HR / Behavioral'
    difficulty VARCHAR(50) DEFAULT 'Medium',    -- 'Easy', 'Medium', 'Hard'
    topic VARCHAR(100),
    sample_answer TEXT,
    explanation TEXT,
    preparation_resource_url VARCHAR(255),
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    FOREIGN KEY (job_role_id) REFERENCES job_roles(id) ON DELETE SET NULL,
    FOREIGN KEY (company_id) REFERENCES companies(id) ON DELETE SET NULL,
    INDEX idx_q_role (job_role_id),
    INDEX idx_q_diff (difficulty)
) ENGINE=InnoDB;

-- 30. Mock Interviews Table
CREATE TABLE IF NOT EXISTS mock_interviews (
    id INT AUTO_INCREMENT PRIMARY KEY,
    user_id INT NOT NULL,
    job_role_id INT NOT NULL,
    category VARCHAR(50) DEFAULT 'HR', -- 'HR', 'Technical', 'Coding', 'Aptitude'
    score DECIMAL(4,1) DEFAULT 0.0,
    feedback TEXT,
    completed_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    FOREIGN KEY (user_id) REFERENCES users(id) ON DELETE CASCADE,
    FOREIGN KEY (job_role_id) REFERENCES job_roles(id) ON DELETE CASCADE
) ENGINE=InnoDB;

-- 31. Resumes Table
CREATE TABLE IF NOT EXISTS resumes (
    id INT AUTO_INCREMENT PRIMARY KEY,
    user_id INT NOT NULL,
    title VARCHAR(150) DEFAULT 'My Primary Resume',
    full_name VARCHAR(100),
    email VARCHAR(100),
    phone VARCHAR(20),
    linkedin_url VARCHAR(255),
    github_portfolio_url VARCHAR(255),
    professional_summary TEXT,
    education_json JSON,
    skills_json JSON,
    experience_json JSON,
    certifications_json JSON,
    achievements_json JSON,
    template_name VARCHAR(50) DEFAULT 'modern', -- 'modern', 'classic', 'minimal', 'technical'
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
    FOREIGN KEY (user_id) REFERENCES users(id) ON DELETE CASCADE
) ENGINE=InnoDB;

-- 32. Resume Projects Table
CREATE TABLE IF NOT EXISTS resume_projects (
    id INT AUTO_INCREMENT PRIMARY KEY,
    resume_id INT NOT NULL,
    title VARCHAR(150) NOT NULL,
    technologies VARCHAR(255),
    description TEXT,
    live_demo_url VARCHAR(255),
    github_url VARCHAR(255),
    FOREIGN KEY (resume_id) REFERENCES resumes(id) ON DELETE CASCADE
) ENGINE=InnoDB;

-- 33. Notifications Table
CREATE TABLE IF NOT EXISTS notifications (
    id INT AUTO_INCREMENT PRIMARY KEY,
    user_id INT NOT NULL,
    title VARCHAR(150) NOT NULL,
    message TEXT NOT NULL,
    notification_type VARCHAR(50) DEFAULT 'info', -- 'deadline', 'interview', 'job_alert', 'roadmap_reminder'
    is_read TINYINT(1) DEFAULT 0,
    link_url VARCHAR(255),
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    FOREIGN KEY (user_id) REFERENCES users(id) ON DELETE CASCADE,
    INDEX idx_user_notif (user_id, is_read)
) ENGINE=InnoDB;

-- 34. Career Discovery Quiz Questions
CREATE TABLE IF NOT EXISTS career_quiz_questions (
    id INT AUTO_INCREMENT PRIMARY KEY,
    question_text TEXT NOT NULL,
    question_category VARCHAR(100) -- 'Interests', 'Work Environment', 'Problem Solving', 'Subjects'
) ENGINE=InnoDB;

-- 35. Career Discovery Quiz Options
CREATE TABLE IF NOT EXISTS career_quiz_options (
    id INT AUTO_INCREMENT PRIMARY KEY,
    question_id INT NOT NULL,
    option_text TEXT NOT NULL,
    aligned_career_area VARCHAR(100) NOT NULL, -- e.g., 'Software Development', 'Data & Analytics', 'Hardware & Core Engineering', 'Healthcare Admin', 'Biotechnology'
    weight DECIMAL(3,2) DEFAULT 1.0,
    FOREIGN KEY (question_id) REFERENCES career_quiz_questions(id) ON DELETE CASCADE
) ENGINE=InnoDB;

-- 36. User Quiz Answers
CREATE TABLE IF NOT EXISTS user_quiz_answers (
    id INT AUTO_INCREMENT PRIMARY KEY,
    user_id INT NOT NULL,
    question_id INT NOT NULL,
    selected_option_id INT NOT NULL,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    FOREIGN KEY (user_id) REFERENCES users(id) ON DELETE CASCADE,
    FOREIGN KEY (question_id) REFERENCES career_quiz_questions(id) ON DELETE CASCADE,
    FOREIGN KEY (selected_option_id) REFERENCES career_quiz_options(id) ON DELETE CASCADE
) ENGINE=InnoDB;

-- 37. Career Recommendations Table
CREATE TABLE IF NOT EXISTS career_recommendations (
    id INT AUTO_INCREMENT PRIMARY KEY,
    user_id INT NOT NULL,
    job_role_id INT NOT NULL,
    match_percentage INT NOT NULL,
    explanation_json JSON,
    generated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    FOREIGN KEY (user_id) REFERENCES users(id) ON DELETE CASCADE,
    FOREIGN KEY (job_role_id) REFERENCES job_roles(id) ON DELETE CASCADE
) ENGINE=InnoDB;

-- 38. Search History Table
CREATE TABLE IF NOT EXISTS search_history (
    id INT AUTO_INCREMENT PRIMARY KEY,
    user_id INT,
    query_text VARCHAR(255) NOT NULL,
    results_count INT DEFAULT 0,
    searched_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    INDEX idx_search_query (query_text)
) ENGINE=InnoDB;

-- 39. User Preferences Table
CREATE TABLE IF NOT EXISTS user_preferences (
    user_id INT PRIMARY KEY,
    theme VARCHAR(20) DEFAULT 'light', -- 'light' or 'dark'
    language VARCHAR(10) DEFAULT 'en',  -- 'en', 'te', 'hi'
    email_alerts TINYINT(1) DEFAULT 1,
    in_app_alerts TINYINT(1) DEFAULT 1,
    FOREIGN KEY (user_id) REFERENCES users(id) ON DELETE CASCADE
) ENGINE=InnoDB;

-- 40. Government Opportunities Table
CREATE TABLE IF NOT EXISTS government_opportunities (
    id INT AUTO_INCREMENT PRIMARY KEY,
    exam_title VARCHAR(200) NOT NULL,
    organization VARCHAR(150) NOT NULL,   -- 'UPSC', 'SSC', 'ISRO', 'DRDO', 'Railways (RRB)', 'SBI', 'ICAR'
    category VARCHAR(100) DEFAULT 'Central Government', -- 'Central Government', 'State Government', 'PSU', 'Banking', 'Railways', 'Defence', 'Healthcare', 'Agriculture'
    eligible_qualifications TEXT NOT NULL,
    age_criteria VARCHAR(100),
    selection_stages TEXT,
    salary_scale VARCHAR(100),
    official_notification_url VARCHAR(255),
    official_apply_url VARCHAR(255),
    application_window VARCHAR(100),
    disclaimer VARCHAR(255) DEFAULT 'Verify dates and eligibility from the official notification before applying.',
    verification_status VARCHAR(50) DEFAULT 'DEMO',
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
) ENGINE=InnoDB;
