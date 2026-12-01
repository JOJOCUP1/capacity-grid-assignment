# Worklog

Running notes on how this got built — decisions, assumptions, dead ends, and anything
left unfinished. Append as you go; a line or two per entry is right.

---

hours_per_day is never above 1 so it cant be hours. every assignment is 15 rows, 14 at x and one at 2x, so it sums to 2, 4, 5, 6 or 8 h/day. i sum all rows, no dedupe.

weekends dont count. some assignments go fri to mon or end on sunday, with weekends i got 56h weeks for 40h people.

eli has 0 capacity but 20h booked, i show it as over.

1 jan counts as a normal day, no holiday data.

checked the first 3 weeks by hand. ana 40/0/30, bo 0/32/8, cem 0/4/12, dee 45/40 in week 2. api matches.

weeks are mon to sun, from/to get widened to full weeks.

capacity is sent per week not per person, so holidays or time off can go in weeklyCapacity() later.

paging 100 people. full year for all 500 was about 0.65s on my machine, first thing id look at with thousands of people.

added person=ID to the capacity endpoint so i can reload one row after an edit.

after a save i reload just that row from the api. not optimistic, i want capacity calculated in one place, the server.

failed save keeps what you typed and shows the reason. esc or undo goes back. grid numbers dont change until the save works.

editing hours changes past weeks too since weekly_hours has no history. left a tooltip, real fix needs a schema change.

53 weeks was too short, brief says up to two years. raised it to 106 weeks. two years for 100 people is about 0.5s.

changing dates while a save was running left the old hours on screen. row reload now uses the current range and a page load that started before a save gets fetched again. test for it.

if the save worked but the row reload failed, undo showed old hours while the db had the new value. now the new value stays, row is greyed out with a refresh button. test for it.

a slow refresh that came back after a newer save put old hours back (24 on screen, 32 in db). each row now ignores responses older than its latest save or refresh. test for it.

not done yet: only over allocated filter, holidays, virtual rows.