### Description

Set the experience level of a character.

Parameters:

- `_Object`: the entity for which to set the level. In practice, this call only works for character
- `_Level`: the new experience level for the character

### Full Definitions

`call SetLevel((GUIDSTRING)_Object, (INTEGER)_Level)`

### Example(s)

```
PROC
PROC_DEN_WyllRecruitment_Init()
AND
NOT DB_Players((CHARACTER)_Player_Wyll)
THEN
SetLevel((CHARACTER)_Player_Wyll, 2);
```

### See Also

- [GetLevel](../Queries/GetLevel.md)

### Links

- [BG3 Search Engine](https://bg3.norbyte.dev/search?q=type%3Aosiris+SetLevel)
- [BG3 Modding Wiki](https://docs.baldursgate3.game/index.php?title=SetLevel)
- [Source](https://docs.baldursgate3.game/index.php?title=SetLevel)
