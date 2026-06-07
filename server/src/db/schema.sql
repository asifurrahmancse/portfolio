DROP TABLE IF EXISTS statistics CASCADE;
DROP TABLE IF EXISTS banking_expertise CASCADE;
DROP TABLE IF EXISTS contact_messages CASCADE;
DROP TABLE IF EXISTS blogs CASCADE;
DROP TABLE IF EXISTS education CASCADE;
DROP TABLE IF EXISTS experience CASCADE;
DROP TABLE IF EXISTS projects CASCADE;
DROP TABLE IF EXISTS skills CASCADE;
DROP TABLE IF EXISTS profile_info CASCADE;
DROP TABLE IF EXISTS admin_users CASCADE;

-- Admin users table for authentication
CREATE TABLE IF NOT EXISTS admin_users (
  id SERIAL PRIMARY KEY,
  username VARCHAR(50) UNIQUE NOT NULL,
  password_hash VARCHAR(255) NOT NULL,
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

-- Profile info table (typically holds 1 record)
CREATE TABLE IF NOT EXISTS profile_info (
  id SERIAL PRIMARY KEY,
  name VARCHAR(100) NOT NULL,
  professional_name VARCHAR(100) NOT NULL,
  title VARCHAR(100) NOT NULL,
  headline TEXT NOT NULL,
  bio_summary TEXT NOT NULL,
  bio_details TEXT NOT NULL,
  email VARCHAR(100) NOT NULL,
  phone VARCHAR(50) NOT NULL,
  location VARCHAR(100) NOT NULL,
  resume_url TEXT NOT NULL,
  github TEXT NOT NULL,
  linkedin TEXT NOT NULL,
  email_link TEXT NOT NULL,
  stat_experience VARCHAR(50) DEFAULT '4+ Years',
  stat_projects VARCHAR(50) DEFAULT '8+ Total',
  stat_education VARCHAR(50) DEFAULT 'B.Sc CSE',
  stat_company VARCHAR(50) DEFAULT 'Naztech Inc.',
  updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

-- Skills table
CREATE TABLE IF NOT EXISTS skills (
  id SERIAL PRIMARY KEY,
  name VARCHAR(100) NOT NULL,
  level VARCHAR(10) NOT NULL,
  category VARCHAR(50) NOT NULL,
  sort_order INTEGER DEFAULT 0
);

-- Projects table
CREATE TABLE IF NOT EXISTS projects (
  id VARCHAR(100) PRIMARY KEY,
  title VARCHAR(255) NOT NULL,
  tag VARCHAR(100) NOT NULL,
  desc_text TEXT NOT NULL,
  year VARCHAR(10) NOT NULL,
  role VARCHAR(100) NOT NULL,
  tech JSONB NOT NULL, -- Array of strings
  details JSONB NOT NULL, -- Array of strings
  live VARCHAR(255) DEFAULT '',
  repo VARCHAR(255) DEFAULT '',
  image_url VARCHAR(255) DEFAULT '',
  problem TEXT DEFAULT '',
  value_text TEXT DEFAULT '',
  is_featured BOOLEAN DEFAULT FALSE,
  sort_order INTEGER DEFAULT 0
);

-- Experience table
CREATE TABLE IF NOT EXISTS experience (
  id SERIAL PRIMARY KEY,
  role VARCHAR(100) NOT NULL,
  company VARCHAR(100) NOT NULL,
  duration VARCHAR(100) NOT NULL,
  responsibilities JSONB NOT NULL, -- Array of strings
  tech JSONB NOT NULL, -- Array of strings
  sort_order INTEGER DEFAULT 0
);

-- Education table
CREATE TABLE IF NOT EXISTS education (
  id SERIAL PRIMARY KEY,
  title VARCHAR(255) NOT NULL,
  location VARCHAR(255) NOT NULL,
  year VARCHAR(100) NOT NULL,
  desc_text TEXT NOT NULL,
  sort_order INTEGER DEFAULT 0
);

-- Blogs table
CREATE TABLE IF NOT EXISTS blogs (
  id VARCHAR(100) PRIMARY KEY,
  title VARCHAR(255) NOT NULL,
  excerpt TEXT NOT NULL,
  content TEXT NOT NULL,
  category VARCHAR(100) NOT NULL,
  read_time VARCHAR(50) NOT NULL,
  featured BOOLEAN DEFAULT FALSE,
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

-- Contact messages table
CREATE TABLE IF NOT EXISTS contact_messages (
  id SERIAL PRIMARY KEY,
  name VARCHAR(100) NOT NULL,
  email VARCHAR(100) NOT NULL,
  message TEXT NOT NULL,
  status VARCHAR(20) DEFAULT 'unread', -- 'unread', 'read'
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

-- Banking Expertise table
CREATE TABLE IF NOT EXISTS banking_expertise (
  id VARCHAR(50) PRIMARY KEY,
  title VARCHAR(100) NOT NULL,
  desc_text TEXT NOT NULL,
  impact TEXT NOT NULL,
  stack JSONB NOT NULL, -- Array of strings
  sort_order INTEGER DEFAULT 0
);

-- Statistics counters table
CREATE TABLE IF NOT EXISTS statistics (
  id SERIAL PRIMARY KEY,
  label VARCHAR(100) NOT NULL,
  stat_value INTEGER NOT NULL,
  suffix VARCHAR(20) NOT NULL,
  sort_order INTEGER DEFAULT 0
);
