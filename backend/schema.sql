CREATE DATABASE IF NOT EXISTS civic_issues_db;
USE civic_issues_db;

CREATE TABLE IF NOT EXISTS Citizen (
    citizen_id INT AUTO_INCREMENT PRIMARY KEY,
    name VARCHAR(255) NOT NULL,
    email VARCHAR(255) UNIQUE NOT NULL,
    mobile VARCHAR(20) NOT NULL,
    area VARCHAR(255) NOT NULL,
    password VARCHAR(255) NOT NULL,
    role ENUM('citizen', 'admin') DEFAULT 'citizen',
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

CREATE TABLE IF NOT EXISTS Issue (
    issue_id INT AUTO_INCREMENT PRIMARY KEY,
    title VARCHAR(255) NOT NULL,
    description TEXT NOT NULL,
    area VARCHAR(255) NOT NULL,
    category ENUM('Roads', 'Water', 'Sanitation', 'Electricity', 'Parks', 'Others') NOT NULL DEFAULT 'Others',
    severity ENUM('Low', 'Medium', 'High') NOT NULL,
    priority_score INT DEFAULT 0,
    status ENUM('Open', 'In Progress', 'Resolved') DEFAULT 'Open',
    report_date TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    resolution_date TIMESTAMP NULL,
    citizen_id INT NOT NULL,
    FOREIGN KEY (citizen_id) REFERENCES Citizen(citizen_id) ON DELETE CASCADE
);

CREATE TABLE IF NOT EXISTS Issue_Priority_Log (
    log_id INT AUTO_INCREMENT PRIMARY KEY,
    issue_id INT NOT NULL,
    old_priority INT,
    new_priority INT,
    change_date TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    FOREIGN KEY (issue_id) REFERENCES Issue(issue_id) ON DELETE CASCADE
);

-- Triggers

DELIMITER //

CREATE TRIGGER before_issue_insert
BEFORE INSERT ON Issue
FOR EACH ROW
BEGIN
    IF NEW.severity = 'High' THEN
        SET NEW.priority_score = 90;
    ELSEIF NEW.severity = 'Medium' THEN
        SET NEW.priority_score = 60;
    ELSEIF NEW.severity = 'Low' THEN
        SET NEW.priority_score = 30;
    END IF;
END //

CREATE TRIGGER after_issue_insert
AFTER INSERT ON Issue
FOR EACH ROW
BEGIN
    INSERT INTO Issue_Priority_Log (issue_id, old_priority, new_priority)
    VALUES (NEW.issue_id, NULL, NEW.priority_score);
END //

CREATE TRIGGER before_issue_update
BEFORE UPDATE ON Issue
FOR EACH ROW
BEGIN
    IF NEW.severity != OLD.severity THEN
        IF NEW.severity = 'High' THEN
            SET NEW.priority_score = 90;
        ELSEIF NEW.severity = 'Medium' THEN
            SET NEW.priority_score = 60;
        ELSEIF NEW.severity = 'Low' THEN
            SET NEW.priority_score = 30;
        END IF;
    END IF;
END //

CREATE TRIGGER after_issue_update
AFTER UPDATE ON Issue
FOR EACH ROW
BEGIN
    IF NEW.priority_score != OLD.priority_score THEN
        INSERT INTO Issue_Priority_Log (issue_id, old_priority, new_priority)
        VALUES (NEW.issue_id, OLD.priority_score, NEW.priority_score);
    END IF;
END //

DELIMITER ;
