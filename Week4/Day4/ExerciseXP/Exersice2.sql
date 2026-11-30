-- 1. All the columns from the customer table
SELECT * FROM customer;

-- 2. Names with an alias "full_name"
SELECT first_name || ' ' || last_name AS full_name
FROM customer;

-- 3. All the create dates, without duplicates
SELECT DISTINCT create_date
FROM customer;

-- 4. All customer details, in descending order by first name
SELECT * FROM customer
ORDER BY first_name DESC;

-- 5. Film id, title, description, release year and rental rate, ascending by rental rate
SELECT film_id, title, description, release_year, rental_rate
FROM film
ORDER BY rental_rate ASC;

-- 6. Address and phone of all customers in the Texas district
SELECT address, phone
FROM address
WHERE district = 'Texas';

-- 7. All movie details where the movie id is 15 or 150
SELECT * FROM film
WHERE film_id IN (15, 150);

-- 8. Check if my favorite movie exists
SELECT film_id, title, description, length, rental_rate
FROM film
WHERE title = 'Titanic';

-- 9. Movies starting with the first two letters of my favorite movie
SELECT film_id, title, description, length, rental_rate
FROM film
WHERE title LIKE 'Ti%';

-- 10. The 10 cheapest movies
SELECT film_id, title, rental_rate
FROM film
ORDER BY rental_rate ASC, film_id ASC
LIMIT 10;

-- 11. The next 10 cheapest movies (bonus: without LIMIT)
SELECT film_id, title, rental_rate
FROM film
ORDER BY rental_rate ASC, film_id ASC
OFFSET 10 ROWS
FETCH NEXT 10 ROWS ONLY;

-- 12. Customer names with the amount and date of every payment, ordered by customer id
SELECT customer.first_name, customer.last_name, payment.amount, payment.payment_date
FROM customer
INNER JOIN payment ON customer.customer_id = payment.customer_id
ORDER BY customer.customer_id;

-- 13. All the movies which are not in inventory
SELECT film.film_id, film.title
FROM film
LEFT JOIN inventory ON film.film_id = inventory.film_id
WHERE inventory.inventory_id IS NULL;

-- 14. Which city is in which country
SELECT city.city, country.country
FROM city
INNER JOIN country ON city.country_id = country.country_id;

-- 15. Bonus: customer id, names, amount and date of payment, ordered by staff id
SELECT customer.customer_id, customer.first_name, customer.last_name,
       payment.amount, payment.payment_date
FROM customer
INNER JOIN payment ON customer.customer_id = payment.customer_id
ORDER BY payment.staff_id;