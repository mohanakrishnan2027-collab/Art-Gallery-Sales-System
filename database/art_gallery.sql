CREATE DATABASE IF NOT EXISTS art_gallery;
USE art_gallery;

CREATE TABLE artist (
  id INT PRIMARY KEY,
  name VARCHAR(120) NOT NULL,
  profile_image VARCHAR(500),
  biography VARCHAR(2000),
  specialization VARCHAR(120),
  email VARCHAR(180)
);

CREATE TABLE artwork (
  id INT PRIMARY KEY,
  title VARCHAR(180) NOT NULL,
  artist_id INT,
  artist_name VARCHAR(120),
  category VARCHAR(80),
  description VARCHAR(3000),
  price DECIMAL(12,2) NOT NULL,
  image_url VARCHAR(500),
  status ENUM('Available','Reserved','Sold') DEFAULT 'Available',
  FOREIGN KEY (artist_id) REFERENCES artist(id)
);

CREATE TABLE exhibition (
  id INT PRIMARY KEY,
  name VARCHAR(180) NOT NULL,
  image_url VARCHAR(500),
  description VARCHAR(3000),
  exhibition_date DATE,
  venue VARCHAR(180),
  status VARCHAR(30)
);

CREATE TABLE exhibition_artwork (
  exhibition_id INT,
  artwork_id INT,
  PRIMARY KEY(exhibition_id,artwork_id),
  FOREIGN KEY(exhibition_id) REFERENCES exhibition(id),
  FOREIGN KEY(artwork_id) REFERENCES artwork(id)
);

CREATE TABLE sales (
  id INT AUTO_INCREMENT PRIMARY KEY,
  sale_code VARCHAR(30) UNIQUE NOT NULL,
  artwork_id INT NOT NULL,
  buyer_name VARCHAR(180),
  buyer_email VARCHAR(180),
  sale_price DECIMAL(12,2) NOT NULL,
  sale_date DATE NOT NULL,
  UNIQUE KEY unique_sold_artwork (artwork_id),
  FOREIGN KEY(artwork_id) REFERENCES artwork(id)
);

CREATE TABLE admin (
  id INT PRIMARY KEY,
  username VARCHAR(80) UNIQUE NOT NULL,
  password_hash VARCHAR(255) NOT NULL,
  full_name VARCHAR(120)
);

INSERT INTO artist VALUES
(1,'Ananya Rao','https://images.unsplash.com/photo-1494790108377-be9c29b29330','Exploring memory and landscape through layered colour.','Abstract Expressionism','ananya@example.com'),
(2,'Kabir Sen','https://images.unsplash.com/photo-1500648767791-00dcc994a43e','A practice grounded in material, ritual and form.','Contemporary Painting','kabir@example.com'),
(3,'Meera Iyer','https://images.unsplash.com/photo-1534528741775-53994a69daeb','Quiet compositions inspired by the natural world.','Modern Landscape','meera@example.com');

INSERT INTO artwork VALUES
(101,'Silent Horizon',1,'Ananya Rao','Abstract','A meditative study of light, distance and memory.',48000,'https://images.unsplash.com/photo-1547891654-e66ed7ebb968?auto=format&fit=crop&w=900&q=85','Available'),
(102,'Golden Reverie',2,'Kabir Sen','Modern','Layered forms in ochre and umber explore dreams.',72000,'https://images.unsplash.com/photo-1549490349-8643362247b5?auto=format&fit=crop&w=900&q=85','Reserved'),
(103,'Blue Stillness',3,'Meera Iyer','Painting','A quiet blue landscape shaped by rhythm and reflection.',56000,'https://images.unsplash.com/photo-1541961017774-22349e4a1262?auto=format&fit=crop&w=900&q=85','Available'),
(104,'Inherited Form',2,'Kabir Sen','Sculpture','A contemporary sculpture rooted in traditional craft.',92000,'https://images.unsplash.com/photo-1554188248-986adbb73be4?auto=format&fit=crop&w=900&q=85','Sold');

INSERT INTO exhibition VALUES
(1,'Forms of Tomorrow','https://images.unsplash.com/photo-1554907984-15263bfd63bd','An immersive presentation of five artists redefining material, scale and visual language.','2026-01-12','The Main Gallery','Upcoming');

INSERT INTO admin VALUES (1,'admin','replace_with_bcrypt_hash_in_production','Gallery Administrator');

ALTER TABLE artist ADD COLUMN location VARCHAR(180);
ALTER TABLE artist ADD COLUMN profile_status VARCHAR(30) DEFAULT 'Approved';
ALTER TABLE artist ADD COLUMN years_experience INT;
ALTER TABLE artwork ADD COLUMN approval_status VARCHAR(30) DEFAULT 'Approved';
ALTER TABLE artwork ADD COLUMN dimensions VARCHAR(120);
ALTER TABLE artwork ADD COLUMN medium VARCHAR(120);
ALTER TABLE artwork ADD COLUMN rejection_reason VARCHAR(500);

CREATE TABLE IF NOT EXISTS artist_accounts (
  id INT AUTO_INCREMENT PRIMARY KEY,
  artist_id INT UNIQUE,
  email VARCHAR(180) UNIQUE NOT NULL,
  password_hash VARCHAR(255) NOT NULL,
  phone VARCHAR(30),
  account_status VARCHAR(30) DEFAULT 'Pending',
  FOREIGN KEY (artist_id) REFERENCES artist(id)
);

CREATE TABLE IF NOT EXISTS artwork_images (
  id INT AUTO_INCREMENT PRIMARY KEY,
  artwork_id INT NOT NULL,
  image_url VARCHAR(500) NOT NULL,
  is_main BOOLEAN DEFAULT FALSE,
  FOREIGN KEY (artwork_id) REFERENCES artwork(id)
);

CREATE TABLE IF NOT EXISTS customers (
  id INT AUTO_INCREMENT PRIMARY KEY,
  name VARCHAR(180) NOT NULL,
  email VARCHAR(180),
  phone VARCHAR(30)
);

CREATE TABLE IF NOT EXISTS purchase_orders (
  id INT AUTO_INCREMENT PRIMARY KEY,
  order_code VARCHAR(40) UNIQUE NOT NULL,
  artwork_id INT NOT NULL,
  customer_id INT,
  buyer_name VARCHAR(180) NOT NULL,
  buyer_email VARCHAR(180),
  buyer_phone VARCHAR(30),
  order_status VARCHAR(30) DEFAULT 'Pending',
  total_amount DECIMAL(12,2) NOT NULL,
  order_date DATE,
  FOREIGN KEY (artwork_id) REFERENCES artwork(id),
  FOREIGN KEY (customer_id) REFERENCES customers(id)
);
