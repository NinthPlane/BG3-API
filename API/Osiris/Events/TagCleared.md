### Description

Event that triggers went the `_Target` has a specific `_Tag` cleared from it.

### Full Definitions

`event TagCleared((GUIDSTRING)_Target, (TAG)_Tag)`

### Example(s)

```
IF
TagCleared((CHARACTER)_Character, _BLOCK_RESURRECTION)
AND
DB_GLO_Playable(_Character)
THEN
DB_CanBeResurrected(_Character);
```

### See Also

- [TagSet](TagSet.md)

### Links

- [BG3 Search Engine](https://bg3.norbyte.dev/search?q=type%3Aosiris+TagCleared)
- [BG3 Modding Wiki](https://docs.baldursgate3.game/index.php?title=TagCleared)
- [Source](https://docs.baldursgate3.game/index.php?title=TagCleared)
