### Description

Sets whether or not `_Target` can enter combats depending on whether `_Enabled` is `0` (no) or `1` (yes).

### Further Information

- Joining a combat means "participating in the turn order of a combat", i.e., not moving around in real time while nearby characters/items are in a combat, and having statuses applied to them switch to turn-based mode. It does not mean that the character/item will also actively participate in the combat (perform actions during its turns in a combat). Controlling whether or not a character/item in a combat will do so happens using [SetCanFight](SetCanFight.md).
- If `_Target` is currently in a combat and 0 is passed to `_Enabled`, `_Target` will leave this combat immediately.
- Disabling this can easily wreak havoc due to interactions with other systems, such as the crime system.
- If you disable this for a player during a scripted event, ensure it is re-enabled in all possible exits.

### Full Definitions

`call SetCanJoinCombat((GUIDSTRING)_Entity, (INTEGER)_Enabled)`

### Example(s)

```
PROC
PROC_ReadyToMoveOn(_Character, "DisappearGroupInterrupted_Notify")
AND
DB_ShowPatrons_DisappearGroup(_Scene, _Character, _SceneTrigger, _LeaveToTrigger)
THEN
NOT DB_ShowPatrons_DisappearGroup(_Scene, _Character, _SceneTrigger, _LeaveToTrigger);
SetCanJoinCombat(_Character, 0);
PROC_SetCanFight(_Character, 0);
PROC_DisappearOutOfSightTo(_Character, _LeaveToTrigger, "Sprint", 0, "");
```

### See Also

- [CanJoinCombat](../Queries/CanJoinCombat.md)
- [SetCanFight](SetCanFight.md)

### Links

- [BG3 Search Engine](https://bg3.norbyte.dev/search?q=type%3Aosiris+SetCanJoinCombat)
- [BG3 Modding Wiki](https://docs.baldursgate3.game/index.php?title=SetCanJoinCombat)
- [Source](https://docs.baldursgate3.game/index.php?title=SetCanJoinCombat)
