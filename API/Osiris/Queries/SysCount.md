
### Full Definitions

`query SysCount((STRING)_Predicate, (INTEGER)_Arity, [out](INTEGER)_Count)`

### Example(s)

```
PROC
PROC_MOO_Jailbreak_GetAccompanyingInvestigators((TRIGGER)_Pos)
AND
DB_MOO_Jailbreak_Guards(_Guard)
AND
NOT DB_MOO_Alarm_ScryingEyes(_Guard)
AND
SysCount("DB_MOO_Jailbreak_AccompanyingInvestigatingGuard", 2, _FollowerSize)
AND
_FollowerSize < 3
AND
NOT DB_MOO_Jailbreak_LeadInvestigatingGuard(_Guard, _, _)
THEN
DB_MOO_Jailbreak_AccompanyingInvestigatingGuard(_Guard, _Pos);
```
[Source](https://bg3.norbyte.dev/search?iid=Script.GustavDev.Act2_MOO_Jailbreak)

### Links

- [BG3 Search Engine](https://bg3.norbyte.dev/search?q=type%3Aosiris+SysCount)
