### Description

Causes entity event `_Event` to be thrown for every character within `_Radius` meters of `_Center`. Once the last such character has been iterated, an additional entity event `_CompletionEvent` will be thrown for object `NULL_00000000-0000-0000-0000-000000000000`, so that you can perform any necessary clean-up or finalize processing.

### Full Definitions

`call IterateCharactersAround((GUIDSTRING)_Center, (REAL)_Radius, (STRING)_Event, (STRING)_CompletionEvent)`

### Example(s)

```
IF
TimerFinished("BattleHorn_Used")
AND
DB_BattleHorn_UsedBy(_Player)
THEN
IterateCharactersAround(_Player,45.0,"BattleHorn_Buff","BattleHorn_Buff_Completion");
```

### See Also

- [IterateCharacters](IterateCharacters.md)

### Links

- [BG3 Search Engine](https://bg3.norbyte.dev/search?q=type%3Aosiris+IterateCharactersAround)
- [BG3 Modding Wiki](https://docs.baldursgate3.game/index.php?title=IterateCharactersAround)
- [Source](https://docs.baldursgate3.game/index.php?title=IterateCharactersAround)
