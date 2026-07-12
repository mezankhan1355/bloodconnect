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
INSERT INTO users
(full_name, email, password, phone, role)
VALUES
(
'Admin User',
'admin@bloodconnect.com',
'admin123',
'9876543210',
'ADMIN'
);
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
INSERT INTO admins (user_id, designation)
VALUES (1, 'Super Administrator');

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