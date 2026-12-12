-- The "Leave paperwork filed" milestone was seeded with military-leave wording.
-- Name paternity leave or FMLA instead. This does not say who qualifies.

UPDATE public.build_milestones
SET detail = 'File your paternity leave or FMLA paperwork with your employer.'
WHERE title = 'Leave paperwork filed'
   OR detail ILIKE '%military leave%'
   OR why_it_matters ILIKE '%military leave%';
