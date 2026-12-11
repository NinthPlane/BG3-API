### Description

Returns `_Bool` whether `_Target` is currently under the influence of a status part of `_StatusGroup`.

- `_Target` is a `CHARACTER` or an `ITEM`.
- `_StatusGroup` is a string from `StatusGroup` column in any `StatusData` table in the Stats Editor.
- `_Bool`: 1 for true (hast the status group) and 0 to false.

### Full Definitions

`query HasActiveStatusWithGroup((GUIDSTRING)_Target, (STRING)_StatusGroup, [out](INTEGER)_Bool)`

### Example(s)

```
IF
TurnStarted(_GoblinRaider_Captain)
AND
NOT DB_CantTalk_IgnoreCombat(_GoblinRaider_Captain) 
AND
QRY_OnlyOnce("DEN_GoblinRaider_Captain_AD")
AND
HasActiveStatusWithGroup(_GoblinRaider_Captain, "SG_Unconscious", 0)
THEN
PROC_TryStartAD((DIALOGRESOURCE)_RaidingParty_AD_GoblinCaptain,_GoblinRaider_Captain);
```

### See Also

- [HasActiveStatus](HasActiveStatus.md)
- [HasAppliedStatus](HasAppliedStatus.md)

### Links

- [BG3 Search Engine](https://bg3.norbyte.dev/search?q=type%3Aosiris+HasActiveStatusWithGroup)
- [BG3 Modding Wiki](https://docs.baldursgate3.game/index.php?title=HasActiveStatusWithGroup)
- [Source](https://docs.baldursgate3.game/index.php?title=HasActiveStatusWithGroup)
