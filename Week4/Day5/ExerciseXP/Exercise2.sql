-- 1. Change the language of some films (valid language ids from the language table)
UPDATE film SET language_id = 2 WHERE film_id IN (1, 2, 3);   -- Italian
UPDATE film SET language_id = 5 WHERE film_id IN (4, 5);      -- French

SELECT film.film_id, film.title, language.name
FROM film
INNER JOIN language ON film.language_id = language.language_id
WHERE film.film_id IN (1, 2, 3, 4, 5);

-- 2. Which foreign keys are defined for the customer table?
SELECT conname AS constraint_name,
       pg_get_constraintdef(oid) AS definition
FROM pg_constraint
WHERE conrelid = 'customer'::regclass AND contype = 'f';
-- Answer: customer.address_id references the address table.
-- So before we INSERT a new customer, the address must already exist
-- in the address table, otherwise we get a foreign key error.

-- 3. Drop the customer_review table
DROP TABLE customer_review;
-- Answer: it is an easy step. customer_review points to other tables,
-- but no other table points to customer_review, so nothing depends on it.

-- 4. How many rentals are still outstanding (not returned yet)
SELECT COUNT(*) AS outstanding_rentals
FROM rental
WHERE return_date IS NULL;

-- 5. The 30 most expensive movies which are outstanding
SELECT film.film_id, film.title, film.rental_rate
FROM rental
INNER JOIN inventory ON rental.inventory_id = inventory.inventory_id
INNER JOIN film ON inventory.film_id = film.film_id
WHERE rental.return_date IS NULL
ORDER BY film.rental_rate DESC
LIMIT 30;

-- 6.1 A film about a sumo wrestler, with the actor Penelope Monroe
SELECT film.film_id, film.title, film.description
FROM film
INNER JOIN film_actor ON film.film_id = film_actor.film_id
INNER JOIN actor ON film_actor.actor_id = actor.actor_id
WHERE film.description ILIKE '%sumo%'
  AND actor.first_name = 'Penelope'
  AND actor.last_name = 'Monroe';

-- 6.2 A short documentary (less than 1 hour), rated "R"
SELECT film.film_id, film.title, film.length, film.rating
FROM film
INNER JOIN film_category ON film.film_id = film_category.film_id
INNER JOIN category ON film_category.category_id = category.category_id
WHERE category.name = 'Documentary'
  AND film.length < 60
  AND film.rating = 'R';

-- 6.3 Rented by Matthew Mahan, paid over $4.00, returned between 28 July and 1 August 2005
SELECT film.film_id, film.title, payment.amount, rental.return_date
FROM customer
INNER JOIN rental ON customer.customer_id = rental.customer_id
INNER JOIN payment ON rental.rental_id = payment.rental_id
INNER JOIN inventory ON rental.inventory_id = inventory.inventory_id
INNER JOIN film ON inventory.film_id = film.film_id
WHERE customer.first_name = 'Matthew'
  AND customer.last_name = 'Mahan'
  AND payment.amount > 4.00
  AND rental.return_date BETWEEN '2005-07-28' AND '2005-08-01';

-- 6.4 Watched by Matthew Mahan, "boat" in the title or description, very expensive to replace
SELECT film.film_id, film.title, film.description, film.replacement_cost
FROM customer
INNER JOIN rental ON customer.customer_id = rental.customer_id
INNER JOIN inventory ON rental.inventory_id = inventory.inventory_id
INNER JOIN film ON inventory.film_id = film.film_id
WHERE customer.first_name = 'Matthew'
  AND customer.last_name = 'Mahan'
  AND (film.title ILIKE '%boat%' OR film.description ILIKE '%boat%')
ORDER BY film.replacement_cost DESC
LIMIT 1;