### Description

`DownedChanged` gets thrown with `_IsDowned` 1 when `_Character` becomes downed.

`DownedChanged` gets thrown with `_IsDowned` 0 when `_Character` is no longer downed.

### Further Information

- Used in low level systemic pipelines that allow scripting to check if a character becomes downed.

### Full Definitions

`event DownedChanged((CHARACTER)_Character, (INTEGER)_IsDowned)`

`db DB_Downed((CHARACTER)_Character)`

`proc PROC_Downed((CHARACTER)_Character)`

### Example(s)

```
IF
DownedChanged(_Character,1)
THEN
RealtimeObjectTimerLaunch(_Character,"GLO_Downed_VerifyStillDowned",500);

IF
DownedChanged(_Character,0)
THEN
RealtimeObjectTimerCancel(_Character,"GLO_Downed_VerifyStillDowned");

IF
ObjectTimerFinished(_Character,"GLO_Downed_VerifyStillDowned")
THEN
DB_DefeatedCauses(_Character, "Downed", 0);
DB_Downed((CHARACTER)_Character);
PROC_Downed(_Character);
```

### Links

- [BG3 Search Engine](https://bg3.norbyte.dev/search?q=type%3Aosiris+DownedChanged)
- [BG3 Modding Wiki](https://docs.baldursgate3.game/index.php?title=DownedChanged)
- [Source](https://docs.baldursgate3.game/index.php?title=DownedChanged)
