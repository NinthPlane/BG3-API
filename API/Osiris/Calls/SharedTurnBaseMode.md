### Description

Enables (if `_OnOff` is 1) or disables (if `_OnOff` is 0) forced turn-based (FTB) mode for all player characters in the level, regardless of how far they are from each other. They are all part of the same initiative sequence.

### Further Information

Does nothing if `_PlayerCharacter` is invalid, not player character, or it is already in any kind of FTB (shared or not).

### Full Definitions

`call SharedTurnBaseMode((CHARACTER)_PlayerCharacter, (INTEGER)_OnOff)`

### Example(s)

```
IF
CombatEnded(_CombatID)
AND
DB_CRE_CombatDuringCountdown(_CombatID)
AND
DB_GlobalFlag((FLAG)CRE_Lance_State_ExplosionCountdownActive)
AND
DB_Players(_Player)
THEN
SharedTurnBaseMode(_Player, 1);
```

### See Also

- [EnterSharedTurnBaseMode](EnterSharedTurnBaseMode.md)

### Links

- [BG3 Search Engine](https://bg3.norbyte.dev/search?q=type%3Aosiris+SharedTurnBaseMode)
- [BG3 Modding Wiki](https://docs.baldursgate3.game/index.php?title=SharedTurnBaseMode)
- [Source](https://docs.baldursgate3.game/index.php?title=SharedTurnBaseMode)
