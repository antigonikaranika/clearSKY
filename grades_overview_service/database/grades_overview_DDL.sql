drop database if exists grades_overview_db;
create database grades_overview_db;
use grades_overview_db;

CREATE TABLE classes (
  id             int NOT NULL, 
  institution_id int NOT NULL, 
  name           varchar(255), 
  PRIMARY KEY (id, institution_id));
  
CREATE TABLE classes_users (
  class_id             int NOT NULL, 
  class_institution_id int NOT NULL, 
  user_id              int NOT NULL, 
  PRIMARY KEY (class_id, class_institution_id, user_id));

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

ALTER TABLE grades ADD CONSTRAINT FK_Grades_Class FOREIGN KEY (class_id, class_institution_id) REFERENCES classes (id, institution_id);

ALTER TABLE classes_users ADD CONSTRAINT FK_Classes_Users_Class FOREIGN KEY (class_id, class_institution_id) REFERENCES classes (id, institution_id);

ALTER TABLE questions ADD CONSTRAINT FK_Questions_Grade FOREIGN KEY (grade_id) REFERENCES grades (id);