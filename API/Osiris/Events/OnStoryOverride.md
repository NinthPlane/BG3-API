### Description

Event thrown when story overrides what `_Target` character was doing: teleport, movement, on/offstage.

### Full Definitions

`event OnStoryOverride((CHARACTER)_Target)`

### Example(s)

```
IF
OnStoryOverride(_Origin)
THEN
PROC_Inclusion_RemoveOrigin(_Origin);
```

### Links

- [BG3 Search Engine](https://bg3.norbyte.dev/search?q=type%3Aosiris+OnStoryOverride)
- [BG3 Modding Wiki](https://docs.baldursgate3.game/index.php?title=OnStoryOverride)
- [Source](https://docs.baldursgate3.game/index.php?title=OnStoryOverride)
