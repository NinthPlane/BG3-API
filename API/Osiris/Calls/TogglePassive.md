### Description

Toggles the `_Entity's` specific passive to turn on and off based on the inputted `_PassiveID`.

### Full Definitions

`call TogglePassive((GUIDSTRING)_Entity, (STRING)_PassiveID)`

### Example(s)

```
IF
EnteredCombat(_FlamingSphere, _)
AND
DB_GLO_Spells_FlamingSphere_AuraToggled((CHARACTER)_FlamingSphere)
AND
DB_GLO_Spells_FlamingSpheres(_FlamingSphere, _StatusAura)
AND
HasActiveStatus(_FlamingSphere, _StatusAura, 0)
AND
DB_GLO_Spells_FlamingSphere_Auras(_StatusAura, _Passive)
THEN
TogglePassive(_FlamingSphere, _Passive);
NOT DB_GLO_Spells_FlamingSphere_AuraToggled(_FlamingSphere);
```

### See Also

- [AddPassive](AddPassive.md)
- [RemovePassive](RemovePassive.md)
- [HasPassive](../Queries/HasPassive.md)

### Links

- [BG3 Search Engine](https://bg3.norbyte.dev/search?q=type%3Aosiris+TogglePassive)
- [BG3 Modding Wiki](https://docs.baldursgate3.game/index.php?title=TogglePassive)
- [Source](https://docs.baldursgate3.game/index.php?title=TogglePassive)
