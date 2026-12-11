### Description

Sets hit points of `_Entity` to the `_HP` absolute value, but not more than entity’s hit points maximum, and not less than zero.

### Further Information

- If it increases the hit points of the entity, it will be considered as healing. In that case The `_HealingTypes` can be specified as following:
  - “Guaranteed” (default value) - heals target of any type,
  - “Living” - will not heal undead or constructs,
  - “Construct” - will not heal undead or living,
  - “Undead” - will not heal constructs or living.
- Setting `_HP` to zero may kill/destroy the target entity (if it can be killed/destroyed).

### Full Definitions

`call SetHitpoints((GUIDSTRING)_Entity, (INTEGER)_HP, (STRING)_HealTypes)`

`call SetHitpoints((GUIDSTRING)_Entity, (INTEGER)_HP)`

### Example(s)

```
PROC
PROC_GlobalFlagReactionAfterDialog((FLAG)_YouthTraining_State_BoyNonFatal)
THEN
SetHitpoints(_GithBoy, 1);
```

### See Also

- [SetHitpointsPercentage](SetHitpointsPercentage.md)
- [HitpointsChanged](../Events/HitpointsChanged.md)

### Links

- [BG3 Search Engine](https://bg3.norbyte.dev/search?q=type%3Aosiris+SetHitpoints)
- [BG3 Modding Wiki](https://docs.baldursgate3.game/index.php?title=SetHitpoints)
- [Source](https://docs.baldursgate3.game/index.php?title=SetHitpoints)
