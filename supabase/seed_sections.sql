-- =============================================================
-- Seed data for page_sections table
-- Run AFTER schema.sql in Supabase SQL Editor
-- =============================================================

-- ── Home page "Why Choose WCC" cards ─────────────────────────
INSERT INTO page_sections (page_slug, section_type, icon, title, content, display_order) VALUES
('home', 'card', '🎓', 'Internationally Recognised Degrees', 'Study programs delivered through Philippine Christian University — your qualification is recognised beyond Papua New Guinea.', 1),
('home', 'card', '✝️', 'Christ-Centred Values', 'Every program is grounded in faith, integrity and service. We develop the whole person, not just the professional.', 2),
('home', 'card', '💰', 'Affordable Tuition', 'Transparent, structured fees designed for PNG families. Flexible payment options and no hidden costs.', 3),
('home', 'card', '🏛️', 'Modern Campus Facilities', 'Purpose-built classrooms, a conference centre, computer labs and student spaces in the heart of Waigani.', 4),
('home', 'card', '👨‍🏫', 'Experienced Faculty', 'Learn from qualified lecturers with real-world experience across education, business, theology and technology.', 5),
('home', 'card', '🤝', 'Industry Partnerships', 'We connect students with churches, businesses and organisations for practical learning and future employment.', 6);

-- ── Home page FAQ items (stored as "feature" type) ───────────
INSERT INTO page_sections (page_slug, section_type, title, content, display_order) VALUES
('home', 'feature', 'What programs does WCC offer?', 'WCC offers diploma and bachelor degree programs in areas including Education, Business Management, Information Technology, Theology and Community Development — all delivered through our partnership with Philippine Christian University (PCU).', 1),
('home', 'feature', 'How do I apply?', 'You can apply online through our website or download a paper application form. You will need your Grade 12 results, a personal statement and guardian details. Visit the Apply page for the full process.', 2),
('home', 'feature', 'What are the entry requirements?', 'Applicants must have completed Grade 12 (or equivalent) with a minimum GPA that varies by program. Mature-age entry is available for students who have been out of school for two or more years.', 3),
('home', 'feature', 'Is WCC accredited?', 'WCC programs are delivered through Philippine Christian University (PCU), which is internationally recognised. Our programs are undergoing accreditation with Papua New Guinea Department of Higher Education, Research, Science and Technology (DHERST).', 4),
('home', 'feature', 'What are the fees and payment options?', 'Fees vary by program and are structured per semester. We offer instalment plans so families can spread the cost. Visit the Fee Structure page for a full breakdown by program.', 5),
('home', 'feature', 'Where is WCC located?', 'Waigani Christian College is located in Waigani, Port Moresby, National Capital District, Papua New Guinea. We are accessible by public transport and have on-campus parking.', 6);

-- ── Overview page cards ──────────────────────────────────────
INSERT INTO page_sections (page_slug, section_type, icon, title, content, display_order) VALUES
('overview', 'card', '✝️', 'Faith', 'Christ-centred education that shapes character, strengthens families and builds servant leaders for Papua New Guinea.', 1),
('overview', 'card', '📖', 'Excellence', 'Rigorous academic programs delivered through an international university partnership with qualified faculty.', 2),
('overview', 'card', '🤝', 'Service', 'Every graduate is prepared to serve their community, their church and their nation with competence and compassion.', 3),
('overview', 'card', '🌏', 'Unity', 'We welcome students from every province and denomination, united in the pursuit of learning and purpose.', 4);

-- ── Overview CTA ─────────────────────────────────────────────
INSERT INTO page_sections (page_slug, section_type, subtitle, title, link_label, link_url, content, icon, display_order) VALUES
('overview', 'cta', 'Join us', 'Discover what makes WCC different.', 'Explore programs', '/programs', 'Apply now', '/apply', 10);

-- ── Vision & Mission cards ───────────────────────────────────
INSERT INTO page_sections (page_slug, section_type, icon, title, content, display_order) VALUES
('vision-mission', 'card', '👁️', 'Vision', 'To be a leading Christ-centred tertiary institution in Papua New Guinea, developing transformational leaders who value unity in diversity and pursue academic excellence.', 1),
('vision-mission', 'card', '🎯', 'Mission', 'To provide accessible, quality higher education grounded in Christian values that equips students spiritually, academically and professionally to serve their communities and nation.', 2),
('vision-mission', 'card', '📜', 'Motto', '"But seek ye first the kingdom of God, and His righteousness; and all these things shall be added unto you." — Matthew 6:33', 3);

-- ── Vision & Mission goals ───────────────────────────────────
INSERT INTO page_sections (page_slug, section_type, content, display_order) VALUES
('vision-mission', 'goal', 'Deliver internationally recognised diploma and bachelor degree programs through the PCU partnership.', 1),
('vision-mission', 'goal', 'Nurture spiritual growth and Christian character in every student.', 2),
('vision-mission', 'goal', 'Provide affordable and accessible tertiary education for Papua New Guinean families.', 3),
('vision-mission', 'goal', 'Equip graduates with practical skills and professional competence for the workforce.', 4),
('vision-mission', 'goal', 'Foster a diverse, inclusive and respectful campus community.', 5),
('vision-mission', 'goal', 'Engage with churches, communities and industry partners to serve the nation.', 6);

-- ── Vision & Mission CTA ─────────────────────────────────────
INSERT INTO page_sections (page_slug, section_type, subtitle, title, link_label, link_url, content, icon, display_order) VALUES
('vision-mission', 'cta', 'Live the mission', 'Be part of a college built on purpose.', 'Meet the team', '/leadership', 'Our history', '/history', 20);

-- ── History timeline ─────────────────────────────────────────
INSERT INTO page_sections (page_slug, section_type, subtitle, title, content, display_order) VALUES
('history', 'timeline', '2015', 'The vision is born', 'Church leaders in Port Moresby identify the need for a Christ-centred tertiary college serving Papua New Guinean students who deserve another chance at education.', 1),
('history', 'timeline', '2017', 'WCC is established', 'Waigani Christian College is formally registered and begins preparing its campus, curriculum and governance structures in Waigani, NCD.', 2),
('history', 'timeline', '2019', 'PCU partnership signed', 'WCC signs a memorandum of understanding with Philippine Christian University to deliver internationally recognised diploma and bachelor programs.', 3),
('history', 'timeline', '2021', 'First students enrol', 'The inaugural cohort of students begins classes in Education, Business Management and Theology, marking a milestone for the college.', 4),
('history', 'timeline', '2023', 'Campus expansion', 'New classrooms, a conference centre and improved facilities open to serve a growing student body. Additional programs in IT and Community Development launch.', 5),
('history', 'timeline', '2025', 'DHERST accreditation progress', 'WCC advances through the national accreditation process with the Department of Higher Education, Research, Science and Technology.', 6),
('history', 'timeline', '2027', 'Looking ahead', 'Applications are open for the new academic year with expanded program offerings, more faculty and plans for a second campus.', 7);

-- ── History CTA ──────────────────────────────────────────────
INSERT INTO page_sections (page_slug, section_type, subtitle, title, link_label, link_url, content, icon, display_order) VALUES
('history', 'cta', 'Be part of the story', 'The best chapters are still being written.', 'Apply now', '/apply', 'Meet the leadership', '/leadership', 20);

-- ── Director's Message CTA ───────────────────────────────────
INSERT INTO page_sections (page_slug, section_type, subtitle, title, link_label, link_url, content, icon, display_order) VALUES
('director-message', 'cta', 'Connect with WCC', 'The Director and leadership team welcome your enquiry.', 'Contact us', '/contact', 'Leadership team', '/leadership', 1);

-- ── Admissions steps ─────────────────────────────────────────
INSERT INTO page_sections (page_slug, section_type, icon, title, content, display_order) VALUES
('admissions', 'step', '01', 'Choose your program', 'Browse our diploma and bachelor programs. Check the entry requirements and fee structure for the program you are interested in.', 1),
('admissions', 'step', '02', 'Prepare your documents', 'You will need your Grade 12 results (or equivalent), a certified copy of your ID, a passport-size photo and your personal statement.', 2),
('admissions', 'step', '03', 'Submit your application', 'Apply online through the WCC website or download and submit a paper application form to the admissions office.', 3),
('admissions', 'step', '04', 'Receive your offer', 'The admissions team reviews applications and contacts successful candidates with an offer letter and enrolment instructions.', 4);

-- ── Admissions requirements ──────────────────────────────────
INSERT INTO page_sections (page_slug, section_type, title, display_order) VALUES
('admissions', 'requirement', 'Completed Grade 12 with a minimum GPA (varies by program)', 1),
('admissions', 'requirement', 'Certified copy of Grade 12 results or academic transcript', 2),
('admissions', 'requirement', 'National ID card or birth certificate', 3),
('admissions', 'requirement', 'Passport-size photo', 4),
('admissions', 'requirement', 'Personal statement or letter of intent', 5),
('admissions', 'requirement', 'Guardian or parent consent (for applicants under 18)', 6);

-- ── Admissions key dates ─────────────────────────────────────
INSERT INTO page_sections (page_slug, section_type, title, content, display_order) VALUES
('admissions', 'date', 'Applications open', 'October 2026', 1),
('admissions', 'date', 'Early bird deadline', 'January 2027', 2),
('admissions', 'date', 'Standard deadline', 'February 2027', 3),
('admissions', 'date', 'Late applications', 'Subject to availability', 4),
('admissions', 'date', 'Orientation week', 'March 2027', 5),
('admissions', 'date', 'Classes begin', 'March 2027', 6);

-- ── Admissions CTA ───────────────────────────────────────────
INSERT INTO page_sections (page_slug, section_type, subtitle, title, link_label, link_url, content, icon, display_order) VALUES
('admissions', 'cta', 'Start now', 'Don''t wait — secure your place at WCC.', 'Apply online', '/apply', 'View fees', '/fees', 20);

-- ── E-Learning features ──────────────────────────────────────
INSERT INTO page_sections (page_slug, section_type, icon, title, content, link_url, link_label, display_order) VALUES
('e-learning', 'feature', '💻', 'PCU MyPortal', 'Access your course materials, grades and academic records through Philippine Christian University''s online student portal.', 'https://myportal.pcu.edu.ph', 'Access portal', 1),
('e-learning', 'feature', '📚', 'PCU Bluebook LMS', 'Complete coursework, submit assignments and participate in online discussions through the Bluebook learning management system.', 'https://bluebook.pcu.edu.ph', 'Access portal', 2),
('e-learning', 'feature', '🎥', 'Video Lectures', 'Watch recorded lectures and tutorial sessions at your own pace. Great for revision and catching up on missed classes.', '', '', 3),
('e-learning', 'feature', '📱', 'Mobile Access', 'All learning platforms are mobile-friendly. Study from your phone or tablet, anywhere you have internet access.', '', '', 4);

-- ── E-Learning CTA ───────────────────────────────────────────
INSERT INTO page_sections (page_slug, section_type, subtitle, title, link_label, link_url, content, icon, display_order) VALUES
('e-learning', 'cta', 'Start learning', 'Access your coursework from anywhere.', 'Programs', '/programs', 'Contact support', '/contact', 10);

-- ── Facilities ───────────────────────────────────────────────
INSERT INTO page_sections (page_slug, section_type, icon, title, content, display_order) VALUES
('facilities', 'facility', '🏫', 'Modern Classrooms', 'Air-conditioned lecture rooms equipped with projectors, whiteboards and comfortable seating for focused learning.', 1),
('facilities', 'facility', '🖥️', 'Computer Laboratory', 'A dedicated computer lab with internet access for IT coursework, research and digital literacy skills.', 2),
('facilities', 'facility', '📖', 'Library & Study Areas', 'A growing collection of textbooks, reference materials and quiet study spaces for individual and group work.', 3),
('facilities', 'facility', '🏢', 'Conference Centre', 'A multi-purpose conference facility used for lectures, seminars, workshops and community events.', 4),
('facilities', 'facility', '🅿️', 'Parking & Transport Access', 'On-campus parking and convenient access to public transport routes serving the Waigani area.', 5),
('facilities', 'facility', '🌿', 'Campus Grounds', 'Green spaces and outdoor areas where students gather, study and build friendships in a safe environment.', 6);

-- ── Facilities CTA ───────────────────────────────────────────
INSERT INTO page_sections (page_slug, section_type, subtitle, title, link_label, link_url, content, icon, display_order) VALUES
('facilities', 'cta', 'Visit us', 'See the campus for yourself.', 'Contact us', '/contact', 'Gallery', '/gallery', 10);

-- ── Alumni CTA ───────────────────────────────────────────────
INSERT INTO page_sections (page_slug, section_type, subtitle, title, link_label, link_url, content, icon, display_order) VALUES
('alumni', 'cta', 'Stay connected', 'Once WCC, always WCC.', 'Contact us', '/contact', 'News & events', '/news', 1);
