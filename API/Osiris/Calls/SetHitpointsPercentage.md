### Description

Sets current hit points of `_Entity` to a `_Percentage` of its total maximum hit points. The result can’t exceed entity’s hit points maximum or be less than zero.

### Further Information

- The accepted values for the `_Percentage` are between **0.0** and **100.0**.
- If it increases the hit points of the entity, it will be considered as healing. In that case The `_HealingTypes` can be specified as following:
  - “Guaranteed” (default value) - heals target of any type,
  - “Living” - will not heal undead or constructs,
  - “Construct” - will not heal undead or living,
  - “Undead” - will not heal constructs or living.
- Setting `_Percentage` to zero may kill/destroy the target entity (if it can be killed/destroyed).

### Full Definitions

`call SetHitpointsPercentage((GUIDSTRING)_Entity, (REAL)_Percentage, (STRING)_HealTypes, (INTEGER)_OnlyIfDiffers)`

`call SetHitpointsPercentage((GUIDSTRING)_Entity, (REAL)_Percentage, (STRING)_HealTypes)`

`call SetHitpointsPercentage((GUIDSTRING)_Entity, (REAL)_Percentage)`

### Example(s)

```
SetHitpointsPercentage(_PortalGithyanki, 75.0);
```

### See Also

- [SetHitpoints](SetHitpoints.md)
- [HitpointsChanged](../Events/HitpointsChanged.md)

### Links

- [BG3 Search Engine](https://bg3.norbyte.dev/search?q=type%3Aosiris+SetHitpointsPercentage)
- [BG3 Modding Wiki](https://docs.baldursgate3.game/index.php?title=SetHitpointsPercentage)
- [Source](https://docs.baldursgate3.game/index.php?title=SetHitpointsPercentage)
