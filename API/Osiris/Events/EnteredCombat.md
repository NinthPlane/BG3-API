### Description

Thrown when `_Object` enters a combat with ID `_CombatGuid`.

### Full Definitions

`event EnteredCombat((GUIDSTRING)_Object, (GUIDSTRING)_CombatGuid)`

### Example(s)

```
IF
EnteredCombat(_CRE_CrecheCaptain, _CombatID)
THEN
DB_CRE_CaptainCombatID(_CombatID);
```

### See Also

- [CombatStarted](CombatStarted.md)
- [LeftCombat](LeftCombat.md)

### Links

- [BG3 Search Engine](https://bg3.norbyte.dev/search?q=type%3Aosiris+EnteredCombat)
- [BG3 Modding Wiki](https://docs.baldursgate3.game/index.php?title=EnteredCombat)
- [Source](https://docs.baldursgate3.game/index.php?title=EnteredCombat)
