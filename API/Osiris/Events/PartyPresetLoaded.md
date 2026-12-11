### Description

The event is triggered when a party preset `_PartyPreset` is fully loaded in level `_LevelName`.

### Full Definitions

`event PartyPresetLoaded((STRING)_PartyPreset, (STRING)_LevelName)`

### Example(s)

```
IF
PartyPresetLoaded(_,_)
AND
DB_Debug_PartyPreset_Level(_Level)
THEN
NOT DB_Debug_PartyPreset_Level(_Level);
```

### Links

- [BG3 Search Engine](https://bg3.norbyte.dev/search?q=type%3Aosiris+PartyPresetLoaded)
- [BG3 Modding Wiki](https://docs.baldursgate3.game/index.php?title=PartyPresetLoaded)
- [Source](https://docs.baldursgate3.game/index.php?title=PartyPresetLoaded)
