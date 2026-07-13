INSERT INTO users (full_name, email, password, phone, role) VALUES
('Admin User','admin@bloodconnect.com','$2a$10$samplehash1','9876543200','ADMIN'),

('Rahul Sharma','rahul@gmail.com','$2a$10$samplehash2','9876543201','DONOR'),
('Priya Reddy','priya@gmail.com','$2a$10$samplehash3','9876543202','DONOR'),
('Arjun Kumar','arjun@gmail.com','$2a$10$samplehash4','9876543203','DONOR'),
('Sneha Patel','sneha@gmail.com','$2a$10$samplehash5','9876543204','DONOR'),
('Amit Verma','amit@gmail.com','$2a$10$samplehash6','9876543205','DONOR'),
('Neha Singh','neha@gmail.com','$2a$10$samplehash7','9876543206','DONOR'),
('Rohit Gupta','rohit@gmail.com','$2a$10$samplehash8','9876543207','DONOR'),
('Anjali Rao','anjali@gmail.com','$2a$10$samplehash9','9876543208','DONOR'),
('Vikram Das','vikram@gmail.com','$2a$10$samplehash10','9876543209','DONOR'),

('Kiran Rao','kiran@gmail.com','$2a$10$samplehash11','9876543210','RECIPIENT'),
('Pooja Sharma','pooja@gmail.com','$2a$10$samplehash12','9876543211','RECIPIENT'),
('Farhan Khan','farhan@gmail.com','$2a$10$samplehash13','9876543212','RECIPIENT'),
('Divya Nair','divya@gmail.com','$2a$10$samplehash14','9876543213','RECIPIENT'),
('Ramesh Kumar','ramesh@gmail.com','$2a$10$samplehash15','9876543214','RECIPIENT');

INSERT INTO admins (user_id, designation)
VALUES
(1, 'Super Administrator');

SELECT user_id, full_name, role
FROM users
ORDER BY user_id;

INSERT INTO donors
(user_id, blood_group, gender, date_of_birth, weight, city, state, address, last_donation_date, available)
VALUES
(2,'O+','MALE','2001-05-12',72.50,'Hyderabad','Telangana','Madhapur, Hyderabad','2026-02-10',TRUE),

(3,'A+','FEMALE','2002-03-20',60.00,'Hyderabad','Telangana','Kukatpally, Hyderabad','2026-01-15',TRUE),

(4,'B+','MALE','2000-11-08',75.20,'Secunderabad','Telangana','Maredpally','2025-12-20',TRUE),

(5,'AB+','FEMALE','1999-08-18',58.50,'Hyderabad','Telangana','Gachibowli','2026-03-01',FALSE),

(6,'O-','MALE','1998-06-25',80.00,'Warangal','Telangana','Hanamkonda','2025-11-10',TRUE),

(7,'A-','FEMALE','2001-10-10',55.50,'Karimnagar','Telangana','Tower Circle','2026-01-25',TRUE),

(8,'B-','MALE','1999-02-14',70.00,'Nizamabad','Telangana','Main Road','2025-10-15',TRUE),

(9,'AB-','FEMALE','2003-01-09',59.00,'Khammam','Telangana','Wyra Road','2026-02-05',TRUE),

(10,'O+','MALE','1997-09-30',78.00,'Hyderabad','Telangana','Ameerpet','2025-12-01',TRUE);

INSERT INTO recipients
(user_id, blood_group, gender, date_of_birth, hospital_name, city, state, address, emergency_contact_name, emergency_contact_phone)
VALUES

(11,'A+','MALE','1995-02-20','Apollo Hospital','Hyderabad','Telangana','Jubilee Hills','Ravi Rao','9000000001'),

(12,'O-','FEMALE','1998-04-15','Yashoda Hospital','Hyderabad','Telangana','Somajiguda','Mahesh Sharma','9000000002'),

(13,'B+','MALE','1992-06-18','KIMS Hospital','Secunderabad','Telangana','Begumpet','Imran Khan','9000000003'),

(14,'AB+','FEMALE','1996-09-11','CARE Hospital','Hyderabad','Telangana','Banjara Hills','Suresh Nair','9000000004'),

(15,'O+','MALE','1994-12-30','Gandhi Hospital','Hyderabad','Telangana','Musheerabad','Anil Kumar','9000000005');

INSERT INTO blood_banks
(bank_name, license_number, email, phone, address, city, state, pincode, latitude, longitude, operating_hours)
VALUES

('Hyderabad Blood Bank','BB001','hydbloodbank@gmail.com','9011111111','Banjara Hills','Hyderabad','Telangana','500034',17.412627,78.448288,'24 Hours'),

('Red Cross Blood Bank','BB002','redcross@gmail.com','9022222222','Nampally','Hyderabad','Telangana','500001',17.385044,78.486671,'24 Hours'),

('Apollo Blood Centre','BB003','apollo@gmail.com','9033333333','Jubilee Hills','Hyderabad','Telangana','500033',17.423900,78.473800,'24 Hours'),

('KIMS Blood Bank','BB004','kims@gmail.com','9044444444','Secunderabad','Hyderabad','Telangana','500003',17.439900,78.498300,'24 Hours'),

('Yashoda Blood Bank','BB005','yashoda@gmail.com','9055555555','Somajiguda','Hyderabad','Telangana','500082',17.423000,78.456400,'24 Hours');

INSERT INTO blood_requests
(recipient_id, bank_id, blood_group, units_required, hospital_name, hospital_address, city, state, required_date, urgency, status, additional_notes)
VALUES

(1,1,'A+',2,'Apollo Hospital','Jubilee Hills','Hyderabad','Telangana','2026-07-20','HIGH','PENDING','Emergency surgery'),

(2,2,'O-',1,'Yashoda Hospital','Somajiguda','Hyderabad','Telangana','2026-07-18','EMERGENCY','APPROVED','Accident case'),

(3,3,'B+',3,'KIMS Hospital','Begumpet','Secunderabad','Telangana','2026-07-25','MEDIUM','PENDING','Scheduled surgery'),

(4,4,'AB+',2,'CARE Hospital','Banjara Hills','Hyderabad','Telangana','2026-07-22','HIGH','COMPLETED','Cancer treatment'),

(5,5,'O+',1,'Gandhi Hospital','Musheerabad','Hyderabad','Telangana','2026-07-21','LOW','PENDING','Routine transfusion');

INSERT INTO donations
(donor_id, recipient_id, request_id, blood_group, units_donated, donation_date, donation_location, status, remarks)
VALUES

(1,1,1,'A+',2,'2026-07-19','Apollo Hospital','COMPLETED','Successful donation'),

(2,2,2,'O-',1,'2026-07-18','Yashoda Hospital','COMPLETED','Emergency donation'),

(3,3,3,'B+',2,'2026-07-24','KIMS Hospital','SCHEDULED','Scheduled donation'),

(4,4,4,'AB+',2,'2026-07-21','CARE Hospital','COMPLETED','Donation completed successfully'),

(5,5,5,'O+',1,'2026-07-20','Gandhi Hospital','SCHEDULED','Awaiting donor confirmation');

INSERT INTO contact_messages
(name, email, phone, subject, message)
VALUES

('Mezan Khan','mezan@gmail.com','9876543210','Become a Donor',
'I want to register as a blood donor.'),

('Rahul Sharma','rahul@gmail.com','9876543201','Donation Query',
'When can I donate again after my last donation?'),

('Priya Reddy','priya@gmail.com','9876543202','Profile Update',
'How can I update my donor profile?'),

('Farhan Khan','farhan@gmail.com','9876543212','Blood Availability',
'Is B+ blood currently available?'),

('Divya Nair','divya@gmail.com','9876543213','Website Feedback',
'The BloodConnect website is very easy to use.');

SELECT COUNT(*) AS users FROM users;
SELECT COUNT(*) AS admins FROM admins;
SELECT COUNT(*) AS donors FROM donors;
SELECT COUNT(*) AS recipients FROM recipients;
SELECT COUNT(*) AS blood_banks FROM blood_banks;
SELECT COUNT(*) AS blood_requests FROM blood_requests;
SELECT COUNT(*) AS donations FROM donations;
SELECT COUNT(*) AS contact_messages FROM contact_messages;