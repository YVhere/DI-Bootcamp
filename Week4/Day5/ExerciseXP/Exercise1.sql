-- 1. All the languages
SELECT * FROM language;

-- 2. All films joined with their languages
SELECT film.title, film.description, language.name AS language_name
FROM film
INNER JOIN language ON film.language_id = language.language_id;

-- 3. All languages, even if there are no films in those languages
SELECT film.title, film.description, language.name AS language_name
FROM language
LEFT JOIN film ON language.language_id = film.language_id;

-- 4. New table new_film + some new films
CREATE TABLE new_film (
    id SERIAL PRIMARY KEY,
    name VARCHAR(100) NOT NULL
);

INSERT INTO new_film (name)
VALUES
    ('Inception'),
    ('Interstellar'),
    ('The Matrix');

SELECT * FROM new_film;

-- 5. New table customer_review
CREATE TABLE customer_review (
    review_id SERIAL PRIMARY KEY,
    film_id INTEGER NOT NULL REFERENCES new_film (id) ON DELETE CASCADE,
    language_id INTEGER NOT NULL REFERENCES language (language_id),
    title VARCHAR(100) NOT NULL,
    score INTEGER NOT NULL CHECK (score BETWEEN 1 AND 10),
    review_text TEXT,
    last_update TIMESTAMP DEFAULT NOW()
);

-- 6. Add 2 movie reviews
INSERT INTO customer_review (film_id, language_id, title, score, review_text)
VALUES
    (1, 1, 'Mind-blowing', 9, 'A smart movie about dreams inside dreams. I watched it twice.'),
    (2, 1, 'Beautiful and emotional', 10, 'Amazing space visuals and a very touching story.');

SELECT * FROM customer_review;

-- 7. Delete a film that has a review
DELETE FROM new_film WHERE id = 1;

SELECT * FROM customer_review;
-- Outcome: the review of film 1 (Inception) was deleted automatically,
-- because of ON DELETE CASCADE. Only the review of film 2 is left.