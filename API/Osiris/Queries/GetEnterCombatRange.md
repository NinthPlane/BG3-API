### Description

Returns `_EnterCombatRange` which is a range in which entities can enter combat.

### Full Definitions

`query GetEnterCombatRange([out](REAL)_EnterCombatRange)`

### Example(s)

```
IF
EnteredCombat(_Object,_Combat)
AND
DB_PartyMembers((CHARACTER)_Object)
AND
GetEnterCombatRange(_EnterCombatRange)
AND
DB_PartyMembers(_PartyMember)
AND
_PartyMember != _Object
AND
IsAlly(_PartyMember,_Object,1)
AND
GetDistanceTo(_PartyMember,_Object,_Distance)
AND
_Distance <= _EnterCombatRange
AND
NOT QRY_IsInAllowJoinCombatDialog(_PartyMember)
THEN
PROC_TEMP_RequestStopDialog(_PartyMember);
```

### Links

- [BG3 Search Engine](https://bg3.norbyte.dev/search?q=type%3Aosiris+GetEnterCombatRange)
- [BG3 Modding Wiki](https://docs.baldursgate3.game/index.php?title=GetEnterCombatRange)
- [Source](https://docs.baldursgate3.game/index.php?title=GetEnterCombatRange)
