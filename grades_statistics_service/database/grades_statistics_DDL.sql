drop database if exists grades_statistics_db;
create database grades_statistics_db;
use grades_statistics_db;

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

ALTER TABLE questions ADD CONSTRAINT FK_Questions_Grade FOREIGN KEY (grade_id) REFERENCES grades (id);