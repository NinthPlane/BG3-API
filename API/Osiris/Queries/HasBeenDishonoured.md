
### Full Definitions

`query HasBeenDishonoured([out](INTEGER)_Bool)`

### Example(s)

```
PROC
PROC_Achievements_BG3_EndingAchievementsHook_EndgameOnly()
AND
DB_Achievements_BG3_Quest54_AchievementPossible(1)
AND
CheckRulesetModifierBool(IRONMAN_MODE_338450d9-d77d-4950-9e1e-0e7f12210bb3,1,1)
AND
CheckRulesetModifierBool(HONOUR_STATS_ef0506df-da9f-40e2-903a-1349523c1ae4,1,1)
AND
HasBeenDishonoured(0)
THEN
PROC_Achievements_Unlock("BG3_Quest53");
PROC_Achievements_Unlock("BG3_Quest54");
```
[Source](https://bg3.norbyte.dev/search?iid=Script.GustavDev.GLO_Achievements_Gustav)

### Links

- [BG3 Search Engine](https://bg3.norbyte.dev/search?q=type%3Aosiris+HasBeenDishonoured)
