drop database if exists clearsky;
create database clearsky;
use clearsky;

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
  status               boolean DEFAULT false NOT NULL, 
  PRIMARY KEY (id));
  
CREATE TABLE questions (
  grade_id    int NOT NULL, 
  question_id int NOT NULL, 
  grade       int, 
  weight      int, 
  PRIMARY KEY (grade_id, question_id));
  
CREATE TABLE institutions (
  id   int NOT NULL AUTO_INCREMENT, 
  name varchar(255) NOT NULL UNIQUE,
  street_address varchar(255) NOT NULL,
  city varchar(255) NOT NULL,
  zip_code varchar(5) NOT NULL,
  PRIMARY KEY (id));
  
CREATE TABLE reviews (
  grade_id    int NOT NULL, 
  status      boolean DEFAULT false NOT NULL, 
  review_text varchar(255), 
  reply_text  varchar(255), 
  PRIMARY KEY (grade_id));
  
CREATE TABLE roles (
  id   int NOT NULL AUTO_INCREMENT, 
  type varchar(255) NOT NULL, 
  PRIMARY KEY (id));
  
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
  
CREATE TABLE admin (
    username VARCHAR(255) NOT NULL PRIMARY KEY,
    password VARCHAR(255) NOT NULL
);

ALTER TABLE users ADD CONSTRAINT FK_Users_Role FOREIGN KEY (role_id) REFERENCES roles (id);

ALTER TABLE users  ADD CONSTRAINT FK_Users_Institution FOREIGN KEY (institution_id) REFERENCES institutions (id);

ALTER TABLE users ADD CONSTRAINT unique_reg_id_per_institution UNIQUE (reg_id, institution_id);

ALTER TABLE classes ADD CONSTRAINT FK_Classes_Institution FOREIGN KEY (institution_id) REFERENCES institutions (id);

ALTER TABLE classes_users ADD CONSTRAINT FK_Classes_Users_Class FOREIGN KEY (class_id, class_institution_id) REFERENCES classes (id, institution_id);

ALTER TABLE classes_users ADD CONSTRAINT FK_Classes_Users_User FOREIGN KEY (user_id) REFERENCES users (id);

ALTER TABLE grades ADD CONSTRAINT FK_Grades_User FOREIGN KEY (user_id) REFERENCES users (id);

ALTER TABLE grades ADD CONSTRAINT FK_Grades_Class FOREIGN KEY (class_id, class_institution_id) REFERENCES classes (id, institution_id);

ALTER TABLE reviews ADD CONSTRAINT FK_Reviews_Grade FOREIGN KEY (grade_id) REFERENCES grades (id);

ALTER TABLE questions ADD CONSTRAINT FK_Questions_Grade FOREIGN KEY (grade_id) REFERENCES grades (id);