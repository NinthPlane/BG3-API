### Description

Returns whether `_Speaker` is already in an interactive dialog.

### Full Definitions

`query IsSpeakerReserved((GUIDSTRING)_Speaker, [out](INTEGER)_Success)`

### Example(s)

```
IF
EnteredCombat(_Goblin, _)
AND
DB_FOR_GnomeGoblins((CHARACTER)_Goblin, _, _, _)
AND
DB_FOR_GnomeGoblins(_OtherGoblin, _, _, _)
AND
IsSpeakerReserved(_OtherGoblin, 1)
THEN
PROC_ForceStopDialog(_OtherGoblin);
```

### Links

- [BG3 Search Engine](https://bg3.norbyte.dev/search?q=type%3Aosiris+IsSpeakerReserved)
- [BG3 Modding Wiki](https://docs.baldursgate3.game/index.php?title=IsSpeakerReserved)
- [Source](https://docs.baldursgate3.game/index.php?title=IsSpeakerReserved)
