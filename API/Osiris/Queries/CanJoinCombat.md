### Description

Checks the entity property `CanJoinCombat` and returns 0 (false) or 1 (true). This property dictates if the entity can be assigned a combat `GUID`.

### Further Information

- This property can be seen in the side bar of the editor on both characters and items.
- If an entity has CanJoinCombat set to false, it will take precedence over Can Fight. So a player attacking the entity will not trigger combat between the entities, even though Can Fight is true.

### Full Definitions

`query CanJoinCombat((GUIDSTRING)_Entity, [out](INTEGER)_Bool)`

### Example(s)

```
IF
EnteredTrigger(_Character, S_EXA_CageTrigger_XXXXXXXX-XXXX-XXXX-XXXX-XXXXXXXXXXXX)
AND
CanJoinCombat(_Character, 1)
THEN
SetCanJoinCombat(_Character, 0);

IF
LeftTrigger(_Character, S_EXA_CageTrigger_XXXXXXXX-XXXX-XXXX-XXXX-XXXXXXXXXXXX)
AND
CanJoinCombat(_Character, 0)
THEN
SetCanJoinCombat(_Character, 1);
```

### See Also

- [SetCanJoinCombat](../Calls/SetCanJoinCombat.md)
- [CanFight](CanFight.md)

### Links

- [BG3 Search Engine](https://bg3.norbyte.dev/search?q=type%3Aosiris+CanJoinCombat)
- [BG3 Modding Wiki](https://docs.baldursgate3.game/index.php?title=CanJoinCombat)
- [Source](https://docs.baldursgate3.game/index.php?title=CanJoinCombat)
