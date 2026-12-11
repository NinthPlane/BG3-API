### Description

Returns the type of death that a character had as a string. This uses a `_String` rather than the newer Deathtype (Such as `DEATHTYPE:Physical`)

### Full Definitions

`query GetDeathType((CHARACTER)_Character, [out](STRING)_DeathType)`

### Example(s)

```
IF
Died(_Character)
AND
GetDeathType((CHARACTER)_Character, (STRING)_DeathType)
THEN
SetFlag(_Flag);
```

### Links

- [BG3 Search Engine](https://bg3.norbyte.dev/search?q=type%3Aosiris+GetDeathType)
- [BG3 Modding Wiki](https://docs.baldursgate3.game/index.php?title=GetDeathType)
- [Source](https://docs.baldursgate3.game/index.php?title=GetDeathType)
