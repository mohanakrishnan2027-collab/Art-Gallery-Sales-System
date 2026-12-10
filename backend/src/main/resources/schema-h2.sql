CREATE TABLE IF NOT EXISTS artist (id INT PRIMARY KEY, name VARCHAR(120) NOT NULL, profile_image VARCHAR(500), biography VARCHAR(2000), specialization VARCHAR(120), email VARCHAR(180));
CREATE TABLE IF NOT EXISTS artwork (id INT PRIMARY KEY, title VARCHAR(180) NOT NULL, artist_id INT, artist_name VARCHAR(120), category VARCHAR(80), description VARCHAR(3000), price DECIMAL(12,2), image_url VARCHAR(500), status VARCHAR(20), FOREIGN KEY (artist_id) REFERENCES artist(id));
CREATE TABLE IF NOT EXISTS exhibition (id INT PRIMARY KEY, name VARCHAR(180), image_url VARCHAR(500), description VARCHAR(3000), exhibition_date DATE, venue VARCHAR(180), status VARCHAR(30));
CREATE TABLE IF NOT EXISTS sales (id INT PRIMARY KEY AUTO_INCREMENT, sale_code VARCHAR(30) UNIQUE, artwork_id INT NOT NULL, buyer_name VARCHAR(180), buyer_email VARCHAR(180), sale_price DECIMAL(12,2), sale_date DATE, FOREIGN KEY (artwork_id) REFERENCES artwork(id));
CREATE TABLE IF NOT EXISTS admin (id INT PRIMARY KEY, username VARCHAR(80) UNIQUE, password_hash VARCHAR(255), full_name VARCHAR(120));
ALTER TABLE artist ADD COLUMN IF NOT EXISTS location VARCHAR(180);
ALTER TABLE artist ADD COLUMN IF NOT EXISTS profile_status VARCHAR(30) DEFAULT 'Approved';
ALTER TABLE artist ADD COLUMN IF NOT EXISTS years_experience INT;
ALTER TABLE artwork ADD COLUMN IF NOT EXISTS approval_status VARCHAR(30) DEFAULT 'Approved';
ALTER TABLE artwork ADD COLUMN IF NOT EXISTS dimensions VARCHAR(120);
ALTER TABLE artwork ADD COLUMN IF NOT EXISTS medium VARCHAR(120);
ALTER TABLE artwork ADD COLUMN IF NOT EXISTS rejection_reason VARCHAR(500);

CREATE TABLE IF NOT EXISTS artist_accounts (
  id INT AUTO_INCREMENT PRIMARY KEY,
  artist_id INT,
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
