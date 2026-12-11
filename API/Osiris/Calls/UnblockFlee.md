### Description

Unblocks a character from fleeing.

Parameters:

- `_Character`: Character no longer blocked from fleeing.

### Full Definitions

`call UnblockFlee((GUIDSTRING)_Character)`

### Example(s)

```
IF
DB_CombatFlee_BlockedFor(_Player)
AND
NOT DB_InCamp(_Player)
AND
NOT DB_InDangerZone(_Player,_)
AND
DB_CurrentLevel(_Level)
AND
NOT DB_CombatFlee_BlockedInLevel(_Level)
THEN
UnblockFlee(_Player);
NOT DB_CombatFlee_BlockedFor(_Player);
```

### See Also

- [BlockFlee](BlockFlee.md)

### Links

- [BG3 Search Engine](https://bg3.norbyte.dev/search?q=type%3Aosiris+UnblockFlee)
- [BG3 Modding Wiki](https://docs.baldursgate3.game/index.php?title=UnblockFlee)
- [Source](https://docs.baldursgate3.game/index.php?title=UnblockFlee)
