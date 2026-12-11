### Description

Adds `_Number` to the end of `_String` and returns result in `_Result`.

### Full Definitions

`query ConcatenateInteger((STRING)_String, (INTEGER)_Number, [out](STRING)_Result)`

### Example(s)

```
IF
TimelineScreenFadeStarted(_UserID,_DialogInstanceID,_Dialog)
AND
// Sanity checks, should never fail
DialogIsAutomated(_Dialog,0)
AND
ConcatenateInteger("DIALOGS_TimelineFadeForceCancelTimer_",_UserID,_TimerName)
THEN
PROC_Dialogs_CancelExistingTimelineClearWait(_UserID);
DB_DialogTimelineFaded(_UserID,_DialogInstanceID,_TimerName);
PROC_GLO_Dialogs_FadeTimerCheckDialogEnded(_DialogInstanceID,_TimerName);
```

### Links

- [BG3 Search Engine](https://bg3.norbyte.dev/search?q=type%3Aosiris+ConcatenateInteger)
- [BG3 Modding Wiki](https://docs.baldursgate3.game/index.php?title=ConcatenateInteger)
- [Source](https://docs.baldursgate3.game/index.php?title=ConcatenateInteger)
