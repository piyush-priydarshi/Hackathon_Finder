-- ============================================================
-- HACKFORGE — Migration 004: Skills, Interests & Sample Hackathons
-- ============================================================

-- Curated Technical & Non-Technical Skills
insert into public.skills (name, slug, category) values
  ('React', 'react', 'technical'),
  ('Next.js', 'nextjs', 'technical'),
  ('TypeScript', 'typescript', 'technical'),
  ('JavaScript', 'javascript', 'technical'),
  ('Tailwind CSS', 'tailwind-css', 'technical'),
  ('Node.js', 'nodejs', 'technical'),
  ('Python', 'python', 'technical'),
  ('FastAPI', 'fastapi', 'technical'),
  ('PyTorch', 'pytorch', 'technical'),
  ('TensorFlow', 'tensorflow', 'technical'),
  ('PostgreSQL', 'postgresql', 'technical'),
  ('Supabase', 'supabase', 'technical'),
  ('Go', 'go', 'technical'),
  ('Rust', 'rust', 'technical'),
  ('Java', 'java', 'technical'),
  ('C++', 'cpp', 'technical'),
  ('Docker', 'docker', 'technical'),
  ('AWS', 'aws', 'technical'),
  ('React Native', 'react-native', 'technical'),
  ('Flutter', 'flutter', 'technical'),
  ('Swift', 'swift', 'technical'),
  ('Solidity', 'solidity', 'technical'),
  ('GraphQL', 'graphql', 'technical'),
  ('Redis', 'redis', 'technical'),
  ('Arduino / IoT', 'arduino-iot', 'technical'),
  ('Figma', 'figma', 'non_technical'),
  ('UI/UX Design', 'ui-ux-design', 'non_technical'),
  ('Product Management', 'product-management', 'non_technical'),
  ('Pitching & Storytelling', 'pitching-storytelling', 'non_technical'),
  ('Market Research', 'market-research', 'non_technical'),
  ('Video & Demo Production', 'video-demo-production', 'non_technical'),
  ('Technical Writing', 'technical-writing', 'non_technical'),
  ('Community & Growth', 'community-growth', 'non_technical')
on conflict (slug) do nothing;

-- Curated Domains & Interests
insert into public.interests (name, slug) values
  ('AI & Machine Learning', 'ai-ml'),
  ('FinTech & Payments', 'fintech'),
  ('Developer Tools', 'devtools'),
  ('HealthTech', 'healthtech'),
  ('Climate & Sustainability', 'climate-tech'),
  ('EdTech', 'edtech'),
  ('Cybersecurity & Privacy', 'cybersecurity'),
  ('Web3 & Cryptography', 'web3'),
  ('Robotics & Hardware', 'robotics-hardware'),
  ('Civic & Social Impact', 'social-impact'),
  ('AR / VR & Gaming', 'ar-vr-gaming'),
  ('Open Source Infrastructure', 'open-source')
on conflict (slug) do nothing;

-- Clearly Labelled Sample Hackathons (is_sample = true)
insert into public.hackathons (
  title,
  slug,
  description,
  organizer,
  mode,
  location,
  start_date,
  end_date,
  registration_deadline,
  requirements,
  tracks,
  is_sample
) values
  (
    'Sample Event: Campus Build Week 2026',
    'sample-campus-build-week-2026',
    'Clearly labelled sample hackathon event for testing team creation and cross-college discovery. Build practical developer or student productivity software in 48 hours.',
    'HACKFORGE Sample Organizers',
    'hybrid',
    'Bengaluru & Online',
    '2026-12-18',
    '2026-12-20',
    '2026-12-15',
    'Teams of 2-4 builders. Open to college students, recent grads, and independent developers.',
    array['Developer Tools', 'Campus Utility', 'Open Source'],
    true
  ),
  (
    'Sample Event: Global FinTech & Payments Sprint',
    'sample-global-fintech-sprint',
    'Clearly labelled sample online hackathon focused on accessible financial infrastructure, fraud detection, and real-time payments.',
    'HACKFORGE Sample Organizers',
    'online',
    'Worldwide (Remote)',
    '2027-01-15',
    '2027-01-17',
    '2027-01-12',
    'Teams of 1-5 builders worldwide. Working prototype and 3-minute demo video required.',
    array['FinTech', 'Fraud Detection', 'APIs'],
    true
  ),
  (
    'Sample Event: Climate & Urban Systems Hack',
    'sample-climate-urban-hack',
    'Clearly labelled sample hybrid hackathon exploring clean energy, urban mobility, and civic infrastructure.',
    'HACKFORGE Sample Organizers',
    'hybrid',
    'London / Remote',
    '2027-02-06',
    '2027-02-08',
    '2027-02-01',
    'Open to cross-college and interdisciplinary teams including engineers, designers, and domain researchers.',
    array['Climate Tech', 'Mobility', 'Civic Tech'],
    true
  ),
  (
    'Sample Event: Open Systems & AI Buildathon',
    'sample-open-systems-ai-buildathon',
    'Clearly labelled sample hackathon challenging builders to ship reliable AI workflows, local-first tools, and accessible interfaces.',
    'HACKFORGE Sample Organizers',
    'in_person',
    'Cambridge, MA',
    '2027-03-12',
    '2027-03-14',
    '2027-03-08',
    'Teams of 2-4 builders. Cross-university collaboration encouraged.',
    array['AI/ML', 'Systems', 'Accessibility'],
    true
  )
on conflict (slug) do nothing;
