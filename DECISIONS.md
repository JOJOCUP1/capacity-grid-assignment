# Decisions

## What did the spec not tell you?

- what hours_per_day actually means. it can be 0.125 to 1. all assignments get saved as 15 rows (14 at x and 1 at 2x). When summed up they add to 2, 4, 5, 6 or 8 h/day - that's for 40h weeks so i'll just sum.
- weekends. Sat/Sun is part of assignments, I only count Mon-Fri.
- week boundaries. I use ISO weeks. Mon-Sun. in the api I expand/reduce from/to full weeks and return actual from/to.
- history of capacity. weekly_hours is a single number. So changing it changes previous weeks as well. left it, added tooltip on that column.
- what happens to the grid after change. I only re-fetch that persons row from the API - that means I only ever calculate capacity on the server.

## What did you notice that looked wrong?

- Eli Nakamura has 0 weekly hours but 20h allocated. i show it over.
- Dee Okafor 45/40 in week of 5 Jan (two projects overlap). Fatima Al-Rashid 30/20 in week of 29 Dec. Checked in DB. Real.
- 1 Jan is a working day. No holidays data. Left it.
- range was capped at 53 weeks but the brief says up to two years. raised it to two years.
- if you changed the dates while a save was going, old hours stayed on screen even though the save worked. confirmed it with a test and fixed it.
- if the save worked but reloading the row failed, Undo showed the old hours and hid the warning, but the DB had the new value. now the new value stays, the row is greyed out with a Refresh button. also has a test.
- if Refresh was slow and you saved again before it came back, the old response put the old hours back on screen (24 on screen, 32 in DB). now each row ignores responses older than its latest save/refresh. test for this too.

## What did the AI get wrong that you caught?

- the "is this row over capacity" helper function was written by AI to return function instead of boolean. That would've broken the over capacity counter. i noticed it when reading the code and fixed it before commit.

## What would you do differently with a week?

- effective dated capacity. holidays/time off
- "only over allocated" filter and sorting by load. on server.
- virtual rows. lighter payload for thousands people for two years.
