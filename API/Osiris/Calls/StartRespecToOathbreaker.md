### Description

A call that brings up the character customization screen for a respec (To change your class/skills/abilities) but in this case, specifically from being a traditional Paladin to an Oathbreaker.

Parameters:

- `_Target` the target to be respecced.

### Full Definitions

`call StartRespecToOathbreaker((GUIDSTRING)_Target)`

### Example(s)

```
PROC
PROC_LaunchRespec((CHARACTER)_Character, "GLO_OathbreakerRespec")
THEN
StartRespecToOathbreaker(_Character);
```

### See Also

- [StartRespec](StartRespec.md)
- [StartRespecRestore](StartRespecRestore.md)
- [StartRespecToSubclass](StartRespecToSubclass.md)

### Links

- [BG3 Search Engine](https://bg3.norbyte.dev/search?q=type%3Aosiris+StartRespecToOathbreaker)
- [BG3 Modding Wiki](https://docs.baldursgate3.game/index.php?title=StartRespecToOathbreaker)
- [Source](https://docs.baldursgate3.game/index.php?title=StartRespecToOathbreaker)
