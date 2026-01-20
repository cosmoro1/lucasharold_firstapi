CREATE DATABASE IF NOT EXISTS db_lucas;
USE db_lucas;

CREATE TABLE IF NOT EXISTS tbl_student (
    id INT(10) PRIMARY KEY AUTO_INCREMENT,
    firstname VARCHAR(50),
    lastname VARCHAR(50),
    gender VARCHAR(2),
    age INT(10),
    course_id INT(10),
    department_id INT(10),
    status VARCHAR(10)
);

INSERT INTO tbl_student (firstname, lastname, gender, age, course_id, department_id, status)
VALUES 
('John Harold', 'Lucas', 'M', 24, 1, 1, 'active');
