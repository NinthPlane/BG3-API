### Description

Immediately ends the turn of `_Target`.

### Full Definitions

`call EndTurn((GUIDSTRING)_Target)`

### Example(s)

```
IF
TurnStarted(_Char)
AND
DB_CharacterSkipTurn(_Char)
THEN
EndTurn(_Char);
```

### See Also

- [CombatStarted](../Events/CombatStarted.md)
- [TurnStarted](../Events/TurnStarted.md)
- [TurnEnded](../Events/TurnEnded.md)

### Links

- [BG3 Search Engine](https://bg3.norbyte.dev/search?q=type%3Aosiris+EndTurn)
- [BG3 Modding Wiki](https://docs.baldursgate3.game/index.php?title=EndTurn)
- [Source](https://docs.baldursgate3.game/index.php?title=EndTurn)
