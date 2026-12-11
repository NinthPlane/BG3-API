### Description

Checks if the combat `GUID` is still active.

### Further Information

This is a way to check the validity of a combat `GUID` that is entity agnostic.

### Full Definitions

`query CombatIsActive((GUIDSTRING)_CombatGuid, [out](INTEGER)_Active)`

### Example(s)

```
IF
CombatStarted(_CombatGUID)
THEN
DB_Example_CombatGUIDs(_CombatGUID);

IF
LeftTrigger(_Player, _Trigger)
AND
DB_Players(_Player)
AND
DB_Example_Trigger(_Trigger)
AND
DB_Example_CombatGUIDs(_CombatGUID)
AND
CombatIsActive(_CombatGUID, 1)
THEN
EndCombat(_CombatGUID);
NOT DB_Example_CombatGUIDs(_CombatGUID);
```

### Links

- [BG3 Search Engine](https://bg3.norbyte.dev/search?q=type%3Aosiris+CombatIsActive)
- [BG3 Modding Wiki](https://docs.baldursgate3.game/index.php?title=CombatIsActive)
- [Source](https://docs.baldursgate3.game/index.php?title=CombatIsActive)
