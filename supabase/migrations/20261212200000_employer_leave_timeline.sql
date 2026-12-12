-- Replace user-facing military wording on live roadmap and mission rows.
-- Seed migrations stay as history. These updates change the copy members read.
-- This does not say who qualifies for leave.

UPDATE public.build_milestones
SET detail = 'Tell your employer your due date and your leave timeline.'
WHERE title = 'Tell your leadership'
   OR detail ILIKE '%command/employer%';

UPDATE public.build_milestones
SET detail = 'Life insurance, 401k, IRA, and other policies: every one checked and current.'
WHERE title = 'Beneficiaries updated'
   OR detail ILIKE '%SGLI%';

UPDATE public.missions
SET directive = 'Learn the three stages of labor and your job in each. Then walk her through it and let her tell you what you missed.'
WHERE title = 'Brief the Delivery'
   OR directive ILIKE '%op order%';
