### Description

Thrown for `_Object` entity when its obscurity state is changed.

### Further Information

Obscured state represents D&D lighting rules which impact gameplay:

- Heavily obscured = No visibility
- Lightly obscured (half lit) = Half visibility
- Clear (un-obscured) = Full visibility

### Full Definitions

`event ObscuredStateChanged((GUIDSTRING)_Object, (STRING)_ObscuredState)`

### Example(s)

```
IF
ObscuredStateChanged(_Player, "Clear")
AND
DB_InCursedArea(_Player)
AND
NOT DB_InBlightedArea(_Player)
AND
DB_Players((CHARACTER)_Player)
AND
HasActiveStatus(_Player, "SCL_AREA", 1)
AND
NOT DB_CantTalk_IgnoreCombat(_Player)
AND
QRY_OncePerUserAndNearbyPlayers_IsSet(_Player, "EntryPoint_VB")
AND
QRY_OncePerUserAndNearbyPlayers(_Player, "EntryPoint_RemovedCurseByLight")
THEN
PROC_TryStartAD((DIALOGRESOURCE)_PAD_CurseRemovedByLight, _Player);
```

### Links

- [BG3 Search Engine](https://bg3.norbyte.dev/search?q=type%3Aosiris+ObscuredStateChanged)
- [BG3 Modding Wiki](https://docs.baldursgate3.game/index.php?title=ObscuredStateChanged)
- [Source](https://docs.baldursgate3.game/index.php?title=ObscuredStateChanged)
