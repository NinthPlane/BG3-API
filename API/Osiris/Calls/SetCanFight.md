### Description

Sets whether `_Entity` can fight in combats (get a turn in combat) depending on whether `_Enabled` is `0` (no) or `1` (yes).

### Further Information

- Fighting in a combat means performing actions to heal/hurt other participants in the combat. Controlling whether or not a character/item will enter the turn-based mode of combats happens using [SetCanJoinCombat](SetCanJoinCombat.md).
- Disabling this for NPCs means that they will not perform any actions when it is their turn in combat. Note that this can easily wreak havoc due to interactions with other systems, such as the crime system.
- If `CanFight` is disabled for all enemies in combat, the combat will end immediately. Attacking a single, non-allied enemy whose `CanFight` is disabled may therefore start and immediately end a combat.
- If you disable this for a player during a scripted event, ensure it is re-enabled in all possible exits!
- If you have an entity that is marked as *Inspector* in the editor side bar, this normally means that it will join nearby combats (mainly so that its statuses switch to turn-based mode), but it will never initiate combat nor keep a combat ongoing by itself. The `CanFight` property in the editor sidebar, and hence also this call, can override that: if an entity can fight, then by definition it is no longer an inspector and hence it will keep a combat ongoing (as long as it has enemies in the combat, and can join combat, call [SetCanJoinCombat](SetCanJoinCombat.md)).

### Full Definitions

`call SetCanFight((GUIDSTRING)_Entity, (INTEGER)_Enabled)`

### Example(s)

```
IF
StatusRemoved(_Nightsong, "GLO_NIGHTSONGRESURRECTION", _, _)
AND
NOT DB_CurrentLevel("SCL_Main_A")
THEN
NOT DB_Dead(_Nightsong);
NOT DB_PermaDefeated(_Nightsong);
SetCanJoinCombat(_Nightsong, 1);
SetCanFight(_Nightsong, 1);
```

### See Also

- [CanFight](../Queries/CanFight.md)
- [SetCanJoinCombat](SetCanJoinCombat.md)

### Links

- [BG3 Search Engine](https://bg3.norbyte.dev/search?q=type%3Aosiris+SetCanFight)
- [BG3 Modding Wiki](https://docs.baldursgate3.game/index.php?title=SetCanFight)
- [Source](https://docs.baldursgate3.game/index.php?title=SetCanFight)
