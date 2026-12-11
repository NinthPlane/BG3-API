### Description

Loads `_Preset` party preset and teleports to `_TeleportToTarget`.

### Full Definitions

`call LoadPartyPreset((STRING)_Preset, (GUIDSTRING)_TeleportToTarget)`

### Example(s)

```
IF
GameModeStarted(_, _, 0)
AND
DB_PredefinePartyPreset(_PartyPreset)
AND
GetHostCharacter(_Player)
THEN
LoadPartyPreset(_PartyPreset, _Player);
NOT DB_PredefinePartyPreset(_PartyPreset);
DB_PredefinePartyPreset_Loaded(_PartyPreset);
```

### Links

- [BG3 Search Engine](https://bg3.norbyte.dev/search?q=type%3Aosiris+LoadPartyPreset)
- [BG3 Modding Wiki](https://docs.baldursgate3.game/index.php?title=LoadPartyPreset)
- [Source](https://docs.baldursgate3.game/index.php?title=LoadPartyPreset)
