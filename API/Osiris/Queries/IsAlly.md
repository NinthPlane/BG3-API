### Description

Returns whether `_Character` is an ally of `_OtherCharacter`.

### Full Definitions

`query IsAlly((CHARACTER)_Character, (CHARACTER)_OtherCharacter, [out](INTEGER)_Bool)`

### Example(s)

```
IF
BaseFactionChanged(_FlamingSpy, _, _FlamingSpy_Hostile)
AND
DB_Is_InCombat((CHARACTER)_FlamingSpy, _ID)
AND
DB_Is_InCombat(_Character, _ID)
AND
NOT DB_PartyMembers((CHARACTER)_Character)
AND
IsAlly(_Character, _FlamingSpy, 0)
THEN
LeaveCombat(_Character);
```

### See Also

- [IsEnemy](IsEnemy.md)
- [IsNeutral](IsNeutral.md)

### Links

- [BG3 Search Engine](https://bg3.norbyte.dev/search?q=type%3Aosiris+IsAlly)
- [BG3 Modding Wiki](https://docs.baldursgate3.game/index.php?title=IsAlly)
- [Source](https://docs.baldursgate3.game/index.php?title=IsAlly)
