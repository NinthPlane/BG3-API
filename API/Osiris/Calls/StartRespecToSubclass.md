### Description

A call that brings up the character customization screen for a respec (To change your class/skills/abilities)

Parameters:

- `_Target` the target to be respecced.
- `_Subclass` the subclass to respec into.
  - A list of Subclasses can be found in the UUID object editor, under Shared > Class Descriptions

### Full Definitions

`call StartRespecToSubclass((GUIDSTRING)_Target, (GUIDSTRING)_Subclass)`

### Example(s)

```
PROC
PROC_FlagReactionAfterDialog(_Player,_Respec_Start,_)
THEN
ClearFlag(_Respec_Start,_Player,0);
StartRespecToSubclass(_Player);
```

### See Also

- [StartRespec](StartRespec.md)
- [StartRespecRestore](StartRespecRestore.md)
- [StartRespecToOathbreaker](StartRespecToOathbreaker.md)

### Links

- [BG3 Search Engine](https://bg3.norbyte.dev/search?q=type%3Aosiris+StartRespecToSubclass)
- [BG3 Modding Wiki](https://docs.baldursgate3.game/index.php?title=StartRespecToSubclass)
- [Source](https://docs.baldursgate3.game/index.php?title=StartRespecToSubclass)
