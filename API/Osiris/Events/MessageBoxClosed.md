### Description

Thrown when a message box is closed.

### Full Definitions

`event MessageBoxClosed((CHARACTER)_Character, (STRING)_Message)`

### Example(s)

```
IF
MessageBoxClosed(_, "GLO_CompanionLeftPermanently")
AND
DB_CAMP_Astarion_GurKidnapping_PlayPAD(_Avatar)
THEN
NOT DB_CAMP_Astarion_GurKidnapping_PlayPAD(_Avatar);
RealtimeObjectTimerLaunch(_Avatar, "CAMP_Astarion_GurKidnapping_PlayPAD", 2000);
```

### See Also

- [MessageBoxYesNoClosed](MessageBoxYesNoClosed.md)
- [OpenMessageBox](../Calls/OpenMessageBox.md)
- [OpenMessageBoxYesNo](../Calls/OpenMessageBoxYesNo.md)

### Links

- [BG3 Search Engine](https://bg3.norbyte.dev/search?q=type%3Aosiris+MessageBoxClosed)
- [BG3 Modding Wiki](https://docs.baldursgate3.game/index.php?title=MessageBoxClosed)
- [Source](https://docs.baldursgate3.game/index.php?title=MessageBoxClosed)
