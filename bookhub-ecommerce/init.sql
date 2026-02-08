-- Database initialization script for BookHub

-- Insert Categories
INSERT INTO categories (name, description, created_at, updated_at) VALUES
('Fiction', 'Novels and fictional literature', NOW(), NOW()),
('Non-Fiction', 'Real-world topics and factual content', NOW(), NOW()),
('Science', 'Scientific and technical books', NOW(), NOW()),
('Technology', 'Programming, IT, and tech books', NOW(), NOW()),
('Business', 'Business and management books', NOW(), NOW()),
('Self-Help', 'Personal development and motivation', NOW(), NOW())
ON CONFLICT DO NOTHING;

-- Insert Admin User (password: admin123)
-- Password hash for "admin123": $2a$10$N9qo8uLOickgx2ZMRZoMyeIjZAgcfl7p92ldGxad68LJZdL17lhWy
INSERT INTO users (email, password, first_name, last_name, phone, role, active, created_at, updated_at) VALUES
('admin@bookhub.com', '$2a$10$N9qo8uLOickgx2ZMRZoMyeIjZAgcfl7p92ldGxad68LJZdL17lhWy', 'Admin', 'User', '1234567890', 'ADMIN', true, NOW(), NOW())
ON CONFLICT (email) DO NOTHING;

-- Insert Test Customer (password: user123)
-- Password hash for "user123": $2a$10$N9qo8uLOickgx2ZMRZoMyeIjZAgcfl7p92ldGxad68LJZdL17lhWy
INSERT INTO users (email, password, first_name, last_name, phone, role, active, created_at, updated_at) VALUES
('user@bookhub.com', '$2a$10$N9qo8uLOickgx2ZMRZoMyeIjZAgcfl7p92ldGxad68LJZdL17lhWy', 'Test', 'User', '0987654321', 'CUSTOMER', true, NOW(), NOW())
ON CONFLICT (email) DO NOTHING;

-- Insert Sample Books
INSERT INTO books (title, author, isbn, description, price, stock_quantity, image_url, category_id, active, created_at, updated_at)
SELECT * FROM (VALUES
    ('The Great Gatsby', 'F. Scott Fitzgerald', '978-0-7432-7356-5', 'A classic American novel set in the Jazz Age', 12.99, 50, 'https://covers.openlibrary.org/b/isbn/9780743273565-L.jpg', 1, true, NOW(), NOW()),
    ('To Kill a Mockingbird', 'Harper Lee', '978-0-06-112008-4', 'A gripping tale of racial injustice and childhood innocence', 14.99, 45, 'https://covers.openlibrary.org/b/isbn/9780061120084-L.jpg', 1, true, NOW(), NOW()),
    ('1984', 'George Orwell', '978-0-452-28423-4', 'Dystopian social science fiction novel', 13.99, 60, 'https://covers.openlibrary.org/b/isbn/9780452284234-L.jpg', 1, true, NOW(), NOW()),
    ('Sapiens', 'Yuval Noah Harari', '978-0-06-231609-7', 'A brief history of humankind', 18.99, 40, 'https://covers.openlibrary.org/b/isbn/9780062316097-L.jpg', 2, true, NOW(), NOW()),
    ('Educated', 'Tara Westover', '978-0-399-59050-4', 'A memoir about education and family', 16.99, 35, 'https://covers.openlibrary.org/b/isbn/9780399590504-L.jpg', 2, true, NOW(), NOW()),
    ('Clean Code', 'Robert C. Martin', '978-0-13-235088-4', 'A handbook of agile software craftsmanship', 42.99, 30, 'https://covers.openlibrary.org/b/isbn/9780132350884-L.jpg', 4, true, NOW(), NOW()),
    ('The Pragmatic Programmer', 'David Thomas', '978-0-13-595705-9', 'Your journey to mastery', 39.99, 25, 'https://covers.openlibrary.org/b/isbn/9780135957059-L.jpg', 4, true, NOW(), NOW()),
    ('Thinking, Fast and Slow', 'Daniel Kahneman', '978-0-374-53355-7', 'Psychology of judgment and decision-making', 17.99, 50, 'https://covers.openlibrary.org/b/isbn/9780374533557-L.jpg', 6, true, NOW(), NOW())
) AS v(title, author, isbn, description, price, stock_quantity, image_url, category_id, active, created_at, updated_at)
WHERE NOT EXISTS (SELECT 1 FROM books WHERE isbn = v.isbn);