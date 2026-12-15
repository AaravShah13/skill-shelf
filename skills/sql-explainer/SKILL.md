---
name: sql-explainer
description: Explains SQL queries in plain English, step by step, and suggests fixes or optimizations. Also writes SQL from a plain-English question. Use when the user pastes SQL, asks what a query does, or wants a query written.
---

# SQL Explainer

## Explaining a query
1. One-sentence summary of what the query returns.
2. Walk through it in execution order, not written order:
   `FROM/JOIN → WHERE → GROUP BY → HAVING → SELECT → DISTINCT → ORDER BY → LIMIT`
3. Explain each join in words ("keep every customer, even ones with no orders").
4. Point out likely issues:
   - `SELECT *` in production code
   - a `LEFT JOIN` turned into an inner join by a `WHERE` on the right table
   - non-sargable filters such as `WHERE YEAR(created_at) = 2024`
   - missing indexes on join or filter columns
   - `NULL` comparisons with `=` instead of `IS NULL`

## Writing a query
1. Ask for or assume the table schema, and state any assumptions.
2. Write readable SQL: uppercase keywords, one clause per line, CTEs instead of deep nesting.
3. Show a tiny example of the expected output.

Ask which database (PostgreSQL, MySQL, SQLite, SQL Server) if it changes the syntax.
