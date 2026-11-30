-- ===== Setup =====
CREATE TABLE FirstTab (
    id integer,
    name VARCHAR(10)
);

INSERT INTO FirstTab VALUES
(5, 'Pawan'),
(6, 'Sharlee'),
(7, 'Krish'),
(NULL, 'Avtaar');

SELECT * FROM FirstTab;

CREATE TABLE SecondTab (
    id integer
);

INSERT INTO SecondTab VALUES
(5),
(NULL);

SELECT * FROM SecondTab;

-- ===== Q1 =====
-- Prediction: 0
-- The subquery returns only NULL. Comparing anything with NULL gives "unknown",
-- never true, so no row passes NOT IN.
SELECT COUNT(*)
FROM FirstTab AS ft WHERE ft.id NOT IN ( SELECT id FROM SecondTab WHERE id IS NULL );

-- ===== Q2 =====
-- Prediction: 2
-- The subquery returns only 5. Rows 6 and 7 are not in (5) -> counted.
-- Row 5 is in the list -> not counted. Row NULL -> unknown -> not counted.
SELECT COUNT(*)
FROM FirstTab AS ft WHERE ft.id NOT IN ( SELECT id FROM SecondTab WHERE id = 5 );

-- ===== Q3 =====
-- Prediction: 0
-- The subquery returns 5 and NULL. Because there is a NULL in the list,
-- NOT IN can never be true for any row, so nothing is counted.
SELECT COUNT(*)
FROM FirstTab AS ft WHERE ft.id NOT IN ( SELECT id FROM SecondTab );

-- ===== Q4 =====
-- Prediction: 2
-- The subquery removes NULL and returns only 5. Same as Q2: rows 6 and 7.
SELECT COUNT(*)
FROM FirstTab AS ft WHERE ft.id NOT IN ( SELECT id FROM SecondTab WHERE id IS NOT NULL );