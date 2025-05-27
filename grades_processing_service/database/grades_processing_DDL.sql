drop database if exists grades_processing_db;
create database grades_processing_db;
use grades_processing_db;

CREATE TABLE users (
  id             int NOT NULL AUTO_INCREMENT, 
  full_name      varchar(255) NOT NULL, 
  username       varchar(255) NOT NULL UNIQUE, 
  password       varchar(255) NOT NULL, 
  email          varchar(255) NOT NULL, 
  reg_id         varchar(255) NOT NULL, 
  role_id        int NOT NULL, 
  institution_id int NOT NULL, 
  PRIMARY KEY (id));

CREATE TABLE grades (
  id                   int NOT NULL AUTO_INCREMENT, 
  grade                int, 
  user_id              int NOT NULL, 
  class_id             int NOT NULL, 
  class_institution_id int NOT NULL, 
  exam_period          varchar(255) NOT NULL, 
  date_added           DATE,
  date_finalized       DATE,
  status               boolean DEFAULT false NOT NULL, 
  PRIMARY KEY (id));

CREATE TABLE questions (
  grade_id    int NOT NULL, 
  question_id int NOT NULL, 
  grade       int, 
  weight      int, 
  PRIMARY KEY (grade_id, question_id));

ALTER TABLE users ADD CONSTRAINT unique_reg_id_per_institution UNIQUE (reg_id, institution_id);

ALTER TABLE grades ADD CONSTRAINT FK_Grades_User FOREIGN KEY (user_id) REFERENCES users (id);

ALTER TABLE questions ADD CONSTRAINT FK_Questions_Grade FOREIGN KEY (grade_id) REFERENCES grades (id);