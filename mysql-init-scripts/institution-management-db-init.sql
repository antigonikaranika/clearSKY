drop database if exists institution_management_db;
create database institution_management_db;
use institution_management_db;

CREATE TABLE institutions (
  id   int NOT NULL AUTO_INCREMENT, 
  name varchar(255) NOT NULL UNIQUE,
  street_address varchar(255) NOT NULL,
  city varchar(255) NOT NULL,
  zip_code varchar(5) NOT NULL,
  PRIMARY KEY (id));

CREATE TABLE admin (
    username VARCHAR(255) NOT NULL PRIMARY KEY,
    password VARCHAR(255) NOT NULL
);

INSERT INTO institutions (name,street_address,city,zip_code) VALUES ('Εθνικό Μετσόβιο Πολυτεχνείο','Ηρώων Πολυτεχνείου 9, Ζωγράφου','Αθήνα','15772');

insert into admin (username, password) values ("admin","$2b$10$Xod7kIbFZt0p1AdVCBKTqux4SPSdOE.fOUuMtI8nSYYJ2qnair3LW");