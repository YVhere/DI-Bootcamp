-- ===== From the lesson: create the actors table =====
CREATE TABLE actors(
    actor_id SERIAL PRIMARY KEY,
    first_name VARCHAR (50) NOT NULL,
    last_name VARCHAR (100) NOT NULL,
    age DATE NOT NULL,
    number_oscars SMALLINT NOT NULL
);

-- ===== From the lesson: first two actors =====
INSERT INTO actors (first_name, last_name, age, number_oscars)
VALUES('Matt','Damon','08/10/1970', 5);

INSERT INTO actors (first_name, last_name, age, number_oscars)
VALUES('George','Clooney','06/05/1961', 2);

-- ===== Lesson exercise: two female actors, one by one =====
INSERT INTO actors (first_name, last_name, age, number_oscars)
VALUES('Meryl','Streep','06/22/1949', 3);

INSERT INTO actors (first_name, last_name, age, number_oscars)
VALUES('Julia','Roberts','10/28/1967', 1);

-- ===== Lesson exercise: three more actors in one query =====
INSERT INTO actors (first_name, last_name, age, number_oscars)
VALUES
    ('Tom','Hanks','07/09/1956', 2),
    ('Leonardo','DiCaprio','11/11/1974', 1),
    ('Denzel','Washington','12/28/1954', 2);

-- ===== Daily Challenge =====

-- 1. Count how many actors are in the table
SELECT COUNT(*) FROM actors;

-- 2. Try to add a new actor with some blank fields
-- Outcome: ERROR, the columns age and number_oscars are NOT NULL,
-- so the database refuses to add a row with missing values.
INSERT INTO actors (first_name, last_name)
VALUES ('Brad', 'Pitt');