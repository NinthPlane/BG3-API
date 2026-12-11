### Description

Attempts to force two entities to enter combat with each other.

### Further Information

It is possible for this call to fail if certain generic combat rules are not met.

- If there are no hostile entities to enter combat with.
- If the entities are too far from each other.
- If they or their allies do not have proper sight lines to the other entity.
- Some of this can be circumvented with combat groups, as any entity that is part of a combat group will bring all other entities within the same group into combat with them.
  - You can include opposing factions into the same combat group.
- This can also be avoided with Narrative Combat calls, which must be used with great caution as it removes **ALL** combat generics, such as removing characters on death or ending combat when there are no more hostile entities.

It is good to keep certain gameplay systems in mind such as stealth if you want to maintain believability.

### Full Definitions

`call EnterCombat((GUIDSTRING)_Source, (GUIDSTRING)_Target)`

### Example(s)

```
IF
EnteredTrigger(_Player, _EXA_TresspassTrigger)
AND
DB_Players(_Player)
AND
DB_EXA_Example_Guards(_Guard)
THEN
EnterCombat(_Guard, _Player);
```

### Links

- [BG3 Search Engine](https://bg3.norbyte.dev/search?q=type%3Aosiris+EnterCombat)
- [BG3 Modding Wiki](https://docs.baldursgate3.game/index.php?title=EnterCombat)
- [Source](https://docs.baldursgate3.game/index.php?title=EnterCombat)
