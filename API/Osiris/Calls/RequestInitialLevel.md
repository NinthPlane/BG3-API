### Description

Sets the starting level for a character, allowing to manually level up towards the party level.

### Full Definitions

`call RequestInitialLevel((CHARACTER)_Target)`

### Example(s)

```
PROC
PROC_CheckFirstTimeRecruited((CHARACTER)_Companion)
AND
NOT DB_OnlyOncePerPlayer(_Companion,"Recruitment_Respec")
THEN
RequestInitialLevel(_Companion);
DB_OnlyOncePerPlayer(_Companion,"Recruitment_Respec");
```

### See Also

- [RequestAutoLevel](RequestAutoLevel.md)

### Links

- [BG3 Search Engine](https://bg3.norbyte.dev/search?q=type%3Aosiris+RequestInitialLevel)
- [BG3 Modding Wiki](https://docs.baldursgate3.game/index.php?title=RequestInitialLevel)
- [Source](https://docs.baldursgate3.game/index.php?title=RequestInitialLevel)
