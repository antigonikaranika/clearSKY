drop database if exists grades_review_db;
create database grades_review_db;
use grades_review_db;

CREATE TABLE reviews (
  grade_id    int NOT NULL, 
  status      boolean DEFAULT false NOT NULL, 
  review_text varchar(255), 
  reply_text  varchar(255), 
  PRIMARY KEY (grade_id));