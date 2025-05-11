drop database if exists user_management_db;
create database user_management_db;
use user_management_db;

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
  
  CREATE TABLE roles (
  id   int NOT NULL AUTO_INCREMENT, 
  type varchar(255) NOT NULL, 
  PRIMARY KEY (id));
  
  CREATE TABLE admin (
    username VARCHAR(255) NOT NULL PRIMARY KEY,
    password VARCHAR(255) NOT NULL
);
  
  ALTER TABLE users ADD CONSTRAINT unique_reg_id_per_institution UNIQUE (reg_id, institution_id);
  ALTER TABLE users ADD CONSTRAINT FK_Users_Role FOREIGN KEY (role_id) REFERENCES roles (id);