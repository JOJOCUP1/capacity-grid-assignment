# Worklog

Running notes on how this got built — decisions, assumptions, dead ends, and anything
left unfinished. Append as you go; a line or two per entry is right.

---

- hours_per_day values are all 1 or less, so they can't be hours. Every assignment is 15 rows (14 at x, one at 2x), adds up to 16x = 2 to 8 h/day. Summing all rows, not deduping.
- Weekends don't count. Some assignments run Fri to Mon or end on a Sunday, with weekends I got 56h weeks for 40h people.
- Eli has 0 capacity but 20h booked, showing it as over.
- 1 Jan counts as a normal day, no holiday data.
- Checked the first 3 weeks by hand (Ana 40/0/30, Bo 0/32/8, Cem 0/4/12, Dee 45/40 in week 2). API matches.
- Weeks are Mon to Sun, from/to get widened to full weeks.
- Capacity sent per week, not per person, so holidays/time off can go in weeklyCapacity() later.
- Paging 100 people, max 53 weeks. Full year for all 500 was ~0.65s on my machine, would look at this first with thousands of people.
- Added person=ID to the capacity endpoint so I can reload one row after an edit.
- After a save I reload just that row from the API. Not optimistic, I want capacity calculated in one place (server).
- Failed save keeps what you typed + shows the reason. Esc/Undo goes back. Grid numbers don't change until the save works.
- Possible race: a page load started before a save could come back with the old hours. Didn't fix, rare.
- Editing hours changes past weeks too since weekly_hours has no history. Left a tooltip, real fix needs a schema change.
- Not done: "only over-allocated" filter, holidays, virtualized rows.
- 53 weeks was too short, the brief says up to two years. Raised to 106 (two years snapped to full weeks can be 106). Two years for 100 people is ~0.5s / 325KB locally.
- The race above was real and easy to hit: save, then change the dates while it's saving, and the old hours stay on screen. Row refresh now uses the current range, and a page load that started before a save gets fetched again. Added a test for it, fails on the old code.
- If the save worked but the row reload failed, Undo showed the old hours and hid the warning while the DB had the new value. Now the saved value stays in the box, no Undo, row is greyed out with a Refresh button. Test for it fails on the old code.
- One more race: a slow Refresh that finished after a newer save put the old hours back (screen 24, DB 32). Each row now only listens to its latest request, a save or refresh makes older ones get ignored. Test for it fails on the old code.
