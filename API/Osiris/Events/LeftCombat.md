### Description

Thrown when `_Object` leaves a combat with ID `_CombatGuid`.

### Full Definitions

`event LeftCombat((GUIDSTRING)_Object, (GUIDSTRING)_CombatGuid)`

### Example(s)

```
IF
LeftCombat((CHARACTER)_Player, _ID)
AND
DB_WildMagic_ADCombatCooldown(_Player, _Spell, _ID)
THEN
NOT DB_WildMagic_ADCombatCooldown(_Player, _Spell, _ID);
```

### See Also

- [EnteredCombat](EnteredCombat.md)
- [CombatStarted](CombatStarted.md)

### Links

- [BG3 Search Engine](https://bg3.norbyte.dev/search?q=type%3Aosiris+LeftCombat)
- [BG3 Modding Wiki](https://docs.baldursgate3.game/index.php?title=LeftCombat)
- [Source](https://docs.baldursgate3.game/index.php?title=LeftCombat)
