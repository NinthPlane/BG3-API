### Description

Thrown once a new combat with ID `_CombatGuid` has started and initialised.

### Full Definitions

`event CombatStarted((GUIDSTRING)_CombatGuid)`

### Example(s)

```
IF
CombatStarted(_CombatID)
AND
DB_GlobalFlag((FLAG)_CRE_Lance_State_ExplosionCountdownActive)
THEN
DB_CRE_CombatDuringCountdown(_CombatID);
```

### See Also

- [EnteredCombat](EnteredCombat.md)
- [LeftCombat](LeftCombat.md)

### Links

- [BG3 Search Engine](https://bg3.norbyte.dev/search?q=type%3Aosiris+CombatStarted)
- [BG3 Modding Wiki](https://docs.baldursgate3.game/index.php?title=CombatStarted)
- [Source](https://docs.baldursgate3.game/index.php?title=CombatStarted)
