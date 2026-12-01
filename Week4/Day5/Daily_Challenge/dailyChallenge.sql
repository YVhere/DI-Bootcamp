-- ===== 1. Create the tables (One to One) =====
CREATE TABLE customer (
    id SERIAL PRIMARY KEY,
    first_name VARCHAR(50),
    last_name VARCHAR(50) NOT NULL
);

CREATE TABLE customer_profile (
    id SERIAL PRIMARY KEY,
    isLoggedIn BOOLEAN DEFAULT false,
    customer_id INTEGER UNIQUE NOT NULL REFERENCES customer (id) ON DELETE CASCADE
);

-- ===== 2. Insert the customers =====
INSERT INTO customer (first_name, last_name)
VALUES
    ('John', 'Doe'),
    ('Jerome', 'Lalu'),
    ('Lea', 'Rive');

-- ===== 3. Insert the customer profiles, using subqueries =====
INSERT INTO customer_profile (isLoggedIn, customer_id)
VALUES
    (true, (SELECT id FROM customer WHERE first_name = 'John')),
    (false, (SELECT id FROM customer WHERE first_name = 'Jerome'));

-- ===== 4. Joins =====

-- 4.1 The first_name of the LoggedIn customers
SELECT customer.first_name
FROM customer
INNER JOIN customer_profile ON customer.id = customer_profile.customer_id
WHERE customer_profile.isLoggedIn = true;

-- 4.2 All the customers first_name and isLoggedIn, even those without a profile
SELECT customer.first_name, customer_profile.isLoggedIn
FROM customer
LEFT JOIN customer_profile ON customer.id = customer_profile.customer_id;

-- 4.3 The number of customers that are not LoggedIn
SELECT COUNT(*) AS not_logged_in
FROM customer
LEFT JOIN customer_profile ON customer.id = customer_profile.customer_id
WHERE customer_profile.isLoggedIn = false
   OR customer_profile.isLoggedIn IS NULL;

   

-- ================= PART II =================

-- 1. Table Book
CREATE TABLE book (
    book_id SERIAL PRIMARY KEY,
    title VARCHAR(100) NOT NULL,
    author VARCHAR(100) NOT NULL
);

-- 2. Insert the books
INSERT INTO book (title, author)
VALUES
    ('Alice In Wonderland', 'Lewis Carroll'),
    ('Harry Potter', 'J.K Rowling'),
    ('To kill a mockingbird', 'Harper Lee');

-- 3. Table Student, the age is never bigger than 15
CREATE TABLE student (
    student_id SERIAL PRIMARY KEY,
    name VARCHAR(50) NOT NULL UNIQUE,
    age INTEGER CHECK (age <= 15)
);

-- 4. Insert the students
INSERT INTO student (name, age)
VALUES
    ('John', 12),
    ('Lera', 11),
    ('Patrick', 10),
    ('Bob', 14);

-- 5. Junction table Library (Many to Many)
CREATE TABLE library (
    book_fk_id INTEGER REFERENCES book (book_id) ON DELETE CASCADE ON UPDATE CASCADE,
    student_fk_id INTEGER REFERENCES student (student_id) ON DELETE CASCADE ON UPDATE CASCADE,
    borrowed_date DATE,
    PRIMARY KEY (book_fk_id, student_fk_id)
);

-- 6. Add 4 records, using subqueries
INSERT INTO library (book_fk_id, student_fk_id, borrowed_date)
VALUES
    ((SELECT book_id FROM book WHERE title = 'Alice In Wonderland'),
     (SELECT student_id FROM student WHERE name = 'John'), '2022-02-15'),
    ((SELECT book_id FROM book WHERE title = 'To kill a mockingbird'),
     (SELECT student_id FROM student WHERE name = 'Bob'), '2021-03-03'),
    ((SELECT book_id FROM book WHERE title = 'Alice In Wonderland'),
     (SELECT student_id FROM student WHERE name = 'Lera'), '2021-05-23'),
    ((SELECT book_id FROM book WHERE title = 'Harry Potter'),
     (SELECT student_id FROM student WHERE name = 'Bob'), '2021-08-12');

-- 7.1 All the columns from the junction table
SELECT * FROM library;

-- 7.2 The name of the student and the title of the borrowed books
SELECT student.name, book.title
FROM library
INNER JOIN student ON library.student_fk_id = student.student_id
INNER JOIN book ON library.book_fk_id = book.book_id;

-- 7.3 The average age of the children that borrowed Alice in Wonderland
SELECT AVG(student.age) AS average_age
FROM library
INNER JOIN student ON library.student_fk_id = student.student_id
INNER JOIN book ON library.book_fk_id = book.book_id
WHERE book.title = 'Alice In Wonderland';

-- 7.4 Delete a student from the Student table
DELETE FROM student WHERE name = 'Bob';

SELECT * FROM library;
-- Outcome: all the rows of Bob in the junction table were deleted automatically
-- (because of ON DELETE CASCADE). Only John's and Lera's rows are left.