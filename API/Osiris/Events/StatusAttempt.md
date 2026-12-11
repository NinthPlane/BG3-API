### Description

Thrown when `_Status` is applied to `_Object`, before determining if it will be blocked.

### Full Definitions

`event StatusAttempt((GUIDSTRING)_Object, (STRING)_Status, (GUIDSTRING)_Causee, (INTEGER)_StoryActionID)`

### Example(s)

```
IF
StatusAttempt((CHARACTER)_Player, "SNEAKING", _, _)
AND
DB_Players(_Player)
AND
DB_GLO_ScryingEye(_Eye,(TRIGGER)_Region)
AND
DB_InRegion(_Player,_Region)
AND
DB_Sees(_Eye, _Player)
AND
QRY_GLO_ScryingEye_IsInArea(_Player, _Eye)
THEN
PROC_GLO_ScryingEye_StartFollow(_Eye, _Player, "Sneaking");
```

### See Also

- [StatusApplied](StatusApplied.md)
- [StatusRemoved](StatusRemoved.md)

### Links

- [BG3 Search Engine](https://bg3.norbyte.dev/search?q=type%3Aosiris+StatusAttempt)
- [BG3 Modding Wiki](https://docs.baldursgate3.game/index.php?title=StatusAttempt)
- [Source](https://docs.baldursgate3.game/index.php?title=StatusAttempt)
