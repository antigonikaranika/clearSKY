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

ALTER TABLE users ADD CONSTRAINT unique_reg_id_per_institution UNIQUE (reg_id, institution_id);

ALTER TABLE classes_users ADD CONSTRAINT FK_Classes_Users_Class FOREIGN KEY (class_id, class_institution_id) REFERENCES classes (id, institution_id);

ALTER TABLE classes_users ADD CONSTRAINT FK_Classes_Users_User FOREIGN KEY (user_id) REFERENCES users (id);