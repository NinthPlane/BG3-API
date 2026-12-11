### Description

A call that brings up the character customization screen for a respec (To change your class/skills/abilities).

Parameters:

- `_Target` the target to be respecced.

### Full Definitions

`call StartRespec((GUIDSTRING)_Target)`

### Example(s)

```
PROC
PROC_FlagReactionAfterDialog(_Player,_Respec_Start,_)
THEN
ClearFlag(_Respec_Start,_Player,0);
StartRespec(_Player);
```

### See Also

- [StartRespecRestore](StartRespecRestore.md)
- [StartRespecToSubclass](StartRespecToSubclass.md)
- [StartRespecToOathbreaker](StartRespecToOathbreaker.md)

### Links

- [BG3 Search Engine](https://bg3.norbyte.dev/search?q=type%3Aosiris+StartRespec)
- [BG3 Modding Wiki](https://docs.baldursgate3.game/index.php?title=StartRespec)
- [Source](https://docs.baldursgate3.game/index.php?title=StartRespec)
