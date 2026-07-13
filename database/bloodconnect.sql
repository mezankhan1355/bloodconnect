-- ============================================
-- BloodConnect Database
-- Blood Donation Management System
-- ============================================

-- Remove the database if it already exists
DROP DATABASE IF EXISTS bloodconnect_db;

-- Create the database
CREATE DATABASE bloodconnect_db;

-- Select the database
USE bloodconnect_db;

-- ============================================
-- Table: users
-- Stores login and basic user information
-- ============================================

CREATE TABLE users (

    user_id INT AUTO_INCREMENT PRIMARY KEY,

    full_name VARCHAR(100) NOT NULL,

    email VARCHAR(100) NOT NULL UNIQUE,

    password VARCHAR(255) NOT NULL,

    phone VARCHAR(15) NOT NULL UNIQUE,

    role ENUM('ADMIN','DONOR','RECIPIENT') NOT NULL,

    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP

);
show tables;

SELECT * FROM users;
-- ============================================
-- Table: admins
-- Stores administrator-specific information
-- ============================================

CREATE TABLE admins (

    admin_id INT AUTO_INCREMENT PRIMARY KEY,

    user_id INT NOT NULL,

    designation VARCHAR(100) NOT NULL,

    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,

    CONSTRAINT fk_admin_user
        FOREIGN KEY (user_id)
        REFERENCES users(user_id)
        ON DELETE CASCADE
        ON UPDATE CASCADE

);

show tables;

describe admins;


select * from admins;

SELECT
    u.user_id,
    u.full_name,
    u.email,
    u.role,
    a.designation
FROM users u
JOIN admins a
ON u.user_id = a.user_id;

-- ============================================
-- Table: donors
-- Stores donor-specific information
-- ============================================

CREATE TABLE donors (

    donor_id INT AUTO_INCREMENT PRIMARY KEY,

    user_id INT NOT NULL UNIQUE,

    blood_group ENUM(
        'A+','A-',
        'B+','B-',
        'AB+','AB-',
        'O+','O-'
    ) NOT NULL,

    gender ENUM(
        'MALE',
        'FEMALE',
        'OTHER'
    ) NOT NULL,

    date_of_birth DATE NOT NULL,

    weight DECIMAL(5,2) NOT NULL,

    city VARCHAR(100) NOT NULL,

    state VARCHAR(100) NOT NULL,

    address TEXT,

    last_donation_date DATE NULL,

    available BOOLEAN DEFAULT TRUE,

    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,

    CONSTRAINT fk_donor_user
        FOREIGN KEY (user_id)
        REFERENCES users(user_id)
        ON DELETE CASCADE
        ON UPDATE CASCADE

);
SHOW TABLES;
DESCRIBE donors;


SELECT
    u.user_id,
    u.full_name,
    u.email,
    d.blood_group,
    d.city,
    d.state,
    d.available
FROM users u
JOIN donors d
ON u.user_id = d.user_id;

-- ============================================
-- Table: recipients
-- Stores recipient-specific information
-- ============================================

CREATE TABLE recipients (

    recipient_id INT AUTO_INCREMENT PRIMARY KEY,

    user_id INT NOT NULL UNIQUE,

    blood_group ENUM(
        'A+','A-',
        'B+','B-',
        'AB+','AB-',
        'O+','O-'
    ) NOT NULL,

    gender ENUM(
        'MALE',
        'FEMALE',
        'OTHER'
    ) NOT NULL,

    date_of_birth DATE NOT NULL,

    hospital_name VARCHAR(150) NOT NULL,

    city VARCHAR(100) NOT NULL,

    state VARCHAR(100) NOT NULL,

    address TEXT,

    emergency_contact_name VARCHAR(100) NOT NULL,

    emergency_contact_phone VARCHAR(15) NOT NULL,

    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,

    CONSTRAINT fk_recipient_user
        FOREIGN KEY (user_id)
        REFERENCES users(user_id)
        ON DELETE CASCADE
        ON UPDATE CASCADE

);

SHOW TABLES;

DESCRIBE recipients;


SELECT
    u.user_id,
    u.full_name,
    u.email,
    r.blood_group,
    r.hospital_name,
    r.city,
    r.state
FROM users u
JOIN recipients r
ON u.user_id = r.user_id;

-- ============================================
-- Table: blood_banks
-- Stores blood bank information
-- ============================================

CREATE TABLE blood_banks (

    bank_id INT AUTO_INCREMENT PRIMARY KEY,

    bank_name VARCHAR(150) NOT NULL,

    license_number VARCHAR(50) NOT NULL UNIQUE,

    email VARCHAR(100) NOT NULL UNIQUE,

    phone VARCHAR(15) NOT NULL UNIQUE,

    address TEXT NOT NULL,

    city VARCHAR(100) NOT NULL,

    state VARCHAR(100) NOT NULL,

    pincode VARCHAR(10) NOT NULL,

    latitude DECIMAL(10,8),

    longitude DECIMAL(11,8),

    operating_hours VARCHAR(100),

    is_active BOOLEAN DEFAULT TRUE,

    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP

);

SHOW TABLES;

DESCRIBE blood_banks;


SELECT * FROM blood_banks;

-- ============================================
-- Table: blood_requests
-- Stores blood request information
-- ============================================

CREATE TABLE blood_requests (

    request_id INT AUTO_INCREMENT PRIMARY KEY,

    recipient_id INT NOT NULL,

    bank_id INT,

    blood_group ENUM(
        'A+','A-',
        'B+','B-',
        'AB+','AB-',
        'O+','O-'
    ) NOT NULL,

    units_required INT NOT NULL,

    hospital_name VARCHAR(150) NOT NULL,

    hospital_address TEXT NOT NULL,

    city VARCHAR(100) NOT NULL,

    state VARCHAR(100) NOT NULL,

    required_date DATE NOT NULL,

    urgency ENUM(
        'LOW',
        'MEDIUM',
        'HIGH',
        'EMERGENCY'
    ) NOT NULL,

    status ENUM(
        'PENDING',
        'APPROVED',
        'COMPLETED',
        'REJECTED'
    ) DEFAULT 'PENDING',

    additional_notes TEXT,

    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,

    CONSTRAINT fk_request_recipient
        FOREIGN KEY (recipient_id)
        REFERENCES recipients(recipient_id)
        ON DELETE CASCADE
        ON UPDATE CASCADE,

    CONSTRAINT fk_request_bank
        FOREIGN KEY (bank_id)
        REFERENCES blood_banks(bank_id)
        ON DELETE SET NULL
        ON UPDATE CASCADE

);

SHOW TABLES;

DESCRIBE blood_requests;


SELECT * FROM blood_requests;

-- ============================================
-- Table: donations
-- Stores completed blood donation records
-- ============================================

CREATE TABLE donations (

    donation_id INT AUTO_INCREMENT PRIMARY KEY,

    donor_id INT NOT NULL,

    recipient_id INT NOT NULL,

    request_id INT,

    blood_group ENUM(
        'A+','A-',
        'B+','B-',
        'AB+','AB-',
        'O+','O-'
    ) NOT NULL,

    units_donated INT NOT NULL,

    donation_date DATE NOT NULL,

    donation_location VARCHAR(150) NOT NULL,

    status ENUM(
        'SCHEDULED',
        'COMPLETED',
        'CANCELLED'
    ) DEFAULT 'SCHEDULED',

    remarks TEXT,

    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,

    CONSTRAINT fk_donation_donor
        FOREIGN KEY (donor_id)
        REFERENCES donors(donor_id)
        ON DELETE CASCADE
        ON UPDATE CASCADE,

    CONSTRAINT fk_donation_recipient
        FOREIGN KEY (recipient_id)
        REFERENCES recipients(recipient_id)
        ON DELETE CASCADE
        ON UPDATE CASCADE,

    CONSTRAINT fk_donation_request
        FOREIGN KEY (request_id)
        REFERENCES blood_requests(request_id)
        ON DELETE SET NULL
        ON UPDATE CASCADE

);


SELECT * FROM donations;

-- ============================================
-- Table: contact_messages
-- Stores messages submitted through Contact Us
-- ============================================

CREATE TABLE contact_messages (

    message_id INT AUTO_INCREMENT PRIMARY KEY,

    name VARCHAR(100) NOT NULL,

    email VARCHAR(100) NOT NULL,

    phone VARCHAR(15),

    subject VARCHAR(150) NOT NULL,

    message TEXT NOT NULL,

    status ENUM(
        'NEW',
        'IN_PROGRESS',
        'RESOLVED',
        'CLOSED'
    ) DEFAULT 'NEW',

    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP

);



-- ============================================
-- INDEXES FOR USERS TABLE
-- ============================================

CREATE INDEX idx_users_email
ON users(email);

CREATE INDEX idx_users_role
ON users(role);

-- ============================================
-- INDEXES FOR DONORS TABLE
-- ============================================

CREATE INDEX idx_donors_blood_group
ON donors(blood_group);

CREATE INDEX idx_donors_city
ON donors(city);

CREATE INDEX idx_donors_state
ON donors(state);

CREATE INDEX idx_donors_available
ON donors(available);

CREATE INDEX idx_donors_city_blood
ON donors(city, blood_group);

-- ============================================
-- INDEXES FOR RECIPIENTS TABLE
-- ============================================

CREATE INDEX idx_recipients_blood_group
ON recipients(blood_group);

CREATE INDEX idx_recipients_city
ON recipients(city);

CREATE INDEX idx_recipients_state
ON recipients(state);

-- ============================================
-- INDEXES FOR BLOOD BANKS TABLE
-- ============================================

CREATE INDEX idx_blood_banks_city
ON blood_banks(city);

CREATE INDEX idx_blood_banks_state
ON blood_banks(state);

CREATE INDEX idx_blood_banks_active
ON blood_banks(is_active);

-- ============================================
-- INDEXES FOR BLOOD REQUESTS TABLE
-- ============================================

CREATE INDEX idx_requests_status
ON blood_requests(status);

CREATE INDEX idx_requests_urgency
ON blood_requests(urgency);

CREATE INDEX idx_requests_blood_group
ON blood_requests(blood_group);

CREATE INDEX idx_requests_required_date
ON blood_requests(required_date);

-- ============================================
-- INDEXES FOR DONATIONS TABLE
-- ============================================

CREATE INDEX idx_donations_date
ON donations(donation_date);

CREATE INDEX idx_donations_status
ON donations(status);

-- ============================================
-- INDEXES FOR CONTACT MESSAGES TABLE
-- ============================================

CREATE INDEX idx_contact_status
ON contact_messages(status);

CREATE INDEX idx_contact_created
ON contact_messages(created_at);

SHOW INDEX FROM donors;

SHOW INDEX FROM users;

SHOW INDEX FROM blood_requests;

SHOW INDEX FROM blood_banks;
