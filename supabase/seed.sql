insert into public.programs (title, slug, award, duration, summary, featured) values
('Early Childhood Education', 'early-childhood-education', 'Diploma', '2 years', 'Literacy foundations, inclusive education, safeguarding and play-based pedagogy.', true),
('Accounting & Finance', 'accounting-finance', 'Bachelor in Accountancy', '4 years', 'Prepare for professional accounting and finance roles.', true),
('Business Administration', 'business-administration', 'Bachelor in Business Administration', '4 years', 'Build practical management and leadership capability.', true),
('Micro-Finance', 'micro-finance', 'Bachelor in Micro-Finance', '4 years', 'Develop financial services skills for growing communities.', false),
('Church Management', 'church-management', 'Bachelor in Church Management', '4 years', 'Lead faith-based organisations with integrity and skill.', false),
('Social Work', 'social-work', 'Bachelor in Social Work', '4 years', 'Serve individuals, families and communities professionally.', false),
('Estate Management', 'estate-management', 'Bachelor in Real Estate Management', '4 years', 'Learn property, valuation and estate operations.', false),
('Hospitality Management', 'hospitality-management', 'Bachelor in Hospitality Management', '4 years', 'Build service and operations expertise for hospitality.', false),
('Tourism', 'tourism', 'Bachelor in Tourism', '4 years', 'Prepare to strengthen Papua New Guinea tourism.', false)
on conflict (slug) do nothing;

insert into public.site_settings (key, value) values
('identity', '{"name":"Waigani Christian College","division":"Tertiary Education","verse":"Matthew 6:33"}'),
('contact', '{"location":"Port Moresby, Papua New Guinea","phone":"+675 342 4899 / 342 4905","email":"info@wcc.ac.pg"}'),
('homepage', '{"eyebrow":"Applications open for 2026","headline":"Christ-centred education for Papua New Guinea’s next generation","intro":"Study locally through internationally aligned programs and a learning community built on faith, service and excellence."}')
on conflict (key) do nothing;
