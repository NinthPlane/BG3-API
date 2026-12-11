### Description

Thrown in case the timeline of the dialog that’s ending has `FadeOut` property set to true and the fade is started.

### Full Definitions

`event TimelineScreenFadeStarted((INTEGER)_UserID, (INTEGER)_DialogInstanceId, (DIALOGRESOURCE)_Dialog)`

### Example(s)

```
IF
TimelineScreenFadeStarted(_UserID,_DialogInstanceID,_Dialog)
AND
DialogIsAutomated(_Dialog,0)
AND
ConcatenateInteger("DIALOGS_TimelineFadeForceCancelTimer_",_UserID,_TimerName)
THEN
PROC_Dialogs_CancelExistingTimelineClearWait(_UserID);
DB_DialogTimelineFaded(_UserID,_DialogInstanceID,_TimerName);
PROC_GLO_Dialogs_FadeTimerCheckDialogEnded(_DialogInstanceID,_TimerName);
```

### Links

- [BG3 Search Engine](https://bg3.norbyte.dev/search?q=type%3Aosiris+TimelineScreenFadeStarted)
- [BG3 Modding Wiki](https://docs.baldursgate3.game/index.php?title=TimelineScreenFadeStarted)
- [Source](https://docs.baldursgate3.game/index.php?title=TimelineScreenFadeStarted)
