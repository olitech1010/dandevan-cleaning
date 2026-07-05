-- Seed site_config
INSERT INTO site_config (social_id, company_name, contact_email, contact_phone)
VALUES ('dandevangroup', 'Dandevan Group', 'info@dandevangroup.com', '+1-555-0123');

-- Seed blog_posts
INSERT INTO blog_posts (title, slug, content, excerpt, published_at)
VALUES 
('The Future of Engineering', 'future-of-engineering', 'Content goes here. This is an exploration of future trends.', 'An exploration of future engineering trends.', '2026-06-01T10:00:00Z'),
('Innovations in Technology', 'innovations-in-technology', 'Content goes here. Tech is moving fast.', 'How fast is tech really moving?', '2026-06-15T12:00:00Z'),
('Building Resilient Systems', 'building-resilient-systems', 'Content goes here. Resilience is key.', 'Why resilient systems matter.', '2026-07-01T09:30:00Z'),
('Dandevan Group Updates', 'dandevan-group-updates', 'Content goes here. New things are coming.', 'What is next for Dandevan Group?', '2026-05-20T14:15:00Z'),
('Sustainable Tech Solutions', 'sustainable-tech-solutions', 'Content goes here. Green tech is important.', 'The importance of green technology.', '2026-04-10T11:45:00Z');

-- Seed services
INSERT INTO services (title, slug, description, icon)
VALUES
('Software Development', 'software-development', 'Custom software solutions for your business.', 'code'),
('Cloud Architecture', 'cloud-architecture', 'Scalable cloud infrastructure design and implementation.', 'cloud'),
('Technical Consulting', 'technical-consulting', 'Expert advice on technical strategy and execution.', 'briefcase');
