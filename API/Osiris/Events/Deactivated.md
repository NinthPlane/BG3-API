### Description

Event is triggered when object `_Object` is deactivated.

### Full Definitions

`event Deactivated((GUIDSTRING)_Object)`

### Example(s)

```
IF
Deactivated(_Hag)
AND
DB_GlobalFlag((FLAG)_Hag_State_ReadyForLair)
AND
NOT DB_GlobalFlag((FLAG)_Hag_State_HagInLair)
AND
NOT DB_GlobalFlag((FLAG)_Hag_State_HagDefeated)
THEN
SetEntityEvent(_Hag, "HagEscape_PastAtHatch");
```

### Links

- [BG3 Search Engine](https://bg3.norbyte.dev/search?q=type%3Aosiris+Deactivated)
- [BG3 Modding Wiki](https://docs.baldursgate3.game/index.php?title=Deactivated)
- [Source](https://docs.baldursgate3.game/index.php?title=Deactivated)
