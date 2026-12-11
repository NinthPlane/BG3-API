### Description

Blocks characters from fleeing.

Parameters:

- `_Character`: the character affected

### Full Definitions

`call BlockFlee((GUIDSTRING)_Character)`

### Example(s)

```
IF
DB_CombatFlee_BlockedInLevel(_Level)
AND
DB_CurrentLevel(_Level)
AND
DB_PartyMembers(_Player)
THEN
BlockFlee(_Player);
```

### See Also

- [UnblockFlee](UnblockFlee.md)

### Links

- [BG3 Search Engine](https://bg3.norbyte.dev/search?q=type%3Aosiris+BlockFlee)
- [BG3 Modding Wiki](https://docs.baldursgate3.game/index.php?title=BlockFlee)
- [Source](https://docs.baldursgate3.game/index.php?title=BlockFlee)
