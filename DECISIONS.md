# Decisions

## What did the spec not tell you?

what hours_per_day actually means. 0.125 - 1 can be. 15 rows stored for every assignment (14 at x. 1 at 2x)
sums to 2, 4, 5, 6, 8 h/day. sum for 40h weeks. so just sum.
weekends. part of assignments Sat/Sun. only count Mon-Fri.
week boundaries. i use ISO weeks. Mon-Sun. expand/shrink from/to full weeks in api. return actual from/to.
capacity history. single number weekly_hours. so if you change it you also change prior weeks. left it. added tooltip on that column.
what happened to grid after change. i only re-fetch that persons row from the api. so only do capacity calc on server ever.

## What did you notice that looked wrong?

eli nakamura 0 weekly hours but 20h allocated. i show over.
dee okafor 45/40 week of 5 jan. (2 projects overlap) fatima al-rashid 30/20 week of 29 dec. db check. real.
1 jan - working day. no holidays data. left it.
capped range at 53 weeks. brief says up to 2 years. changed to 2 years.
if you change dates and you're in the middle of saving. old hours on screen even though save works. confirmed it with a test. fixed.
if save works but failing to reload row. then undo shows old hours. hides warning but db is new value. new value stays. greyed out row. refresh button. also test.
if refresh takes a long time. and you try to save again before it comes back. old response. puts old hours back on screen. 24 on screen 32 in db. now, each row ignores responses older than its latest save/refresh. also test for this.

## What did the AI get wrong that you caught?
"is this row over capacity" helper function was written by AI. function instead of boolean. would break over capacity counter. noticed it as i was reading code. fixed before commit.
## What would you do differently with a week?

effective dated capacity. holidays/time off.
only over allocated filter. sort by load. on server.
virtual rows. so lighter payload. thousands of people. 2 years.
