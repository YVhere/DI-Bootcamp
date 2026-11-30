-- ===== Create the tables =====
CREATE TABLE items (
    item_id SERIAL PRIMARY KEY,
    item_name VARCHAR(50) NOT NULL,
    price INTEGER NOT NULL
);

CREATE TABLE customers (
    customer_id SERIAL PRIMARY KEY,
    first_name VARCHAR(50) NOT NULL,
    last_name VARCHAR(50) NOT NULL
);

-- ===== 1. Add the items =====
INSERT INTO items (item_name, price)
VALUES
    ('Small Desk', 100),
    ('Large desk', 300),
    ('Fan', 80);

-- ===== 2. Add 5 new customers =====
INSERT INTO customers (first_name, last_name)
VALUES
    ('Greg', 'Jones'),
    ('Sandra', 'Jones'),
    ('Scott', 'Scott'),
    ('Trevor', 'Green'),
    ('Melanie', 'Johnson');

-- ===== 3. Fetch the data =====

-- 3.1 All the items
SELECT * FROM items;

-- 3.2 All the items with a price above 80 (80 not included)
SELECT * FROM items WHERE price > 80;

-- 3.3 All the items with a price below 300 (300 included)
SELECT * FROM items WHERE price <= 300;

-- 3.4 All customers whose last name is 'Smith'
-- Outcome: an empty result, no customer has the last name 'Smith'
SELECT * FROM customers WHERE last_name = 'Smith';

-- 3.5 All customers whose last name is 'Jones'
SELECT * FROM customers WHERE last_name = 'Jones';

-- 3.6 All customers whose first name is not 'Scott'
SELECT * FROM customers WHERE first_name != 'Scott';