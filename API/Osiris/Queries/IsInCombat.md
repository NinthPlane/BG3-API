### Description

Returns true or false if the entity passed into the query is in combat. The entity can be a character or item.

### Full Definitions

`query IsInCombat((GUIDSTRING)_Entity, [out](INTEGER)_Bool)`

### Example(s)

```
IF
EnteredTrigger(_Player, S_EXA_ExampleTrigger_XXXXXXXX-XXXX-XXXX-XXXX-XXXXXXXXXXXX)
AND
DB_Players(_Player)
AND
IsInCombat(_Player, 0)
THEN
SetFlag(EXA_Example_State_EnteredTriggerOutOfCombat_XXXXXXXX-XXXX-XXXX-XXXX-XXXXXXXXXXXX, _Player);
```

### Links

- [BG3 Search Engine](https://bg3.norbyte.dev/search?q=type%3Aosiris+IsInCombat)
- [BG3 Modding Wiki](https://docs.baldursgate3.game/index.php?title=IsInCombat)
- [Source](https://docs.baldursgate3.game/index.php?title=IsInCombat)
