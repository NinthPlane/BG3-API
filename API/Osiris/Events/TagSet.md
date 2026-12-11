### Description

Event that triggers when a `_Target` has a specific `_Tag` set on it.

### Full Definitions

`event TagSet((GUIDSTRING)_Target, (TAG)_Tag)`

### Example(s)

```
IF
TagSet((CHARACTER)_Character, _BLOCK_RESURRECTION)
THEN
NOT DB_CanBeResurrected(_Character);
```

### See Also

- [TagCleared](TagCleared.md)

### Links

- [BG3 Search Engine](https://bg3.norbyte.dev/search?q=type%3Aosiris+TagSet)
- [BG3 Modding Wiki](https://docs.baldursgate3.game/index.php?title=TagSet)
- [Source](https://docs.baldursgate3.game/index.php?title=TagSet)
