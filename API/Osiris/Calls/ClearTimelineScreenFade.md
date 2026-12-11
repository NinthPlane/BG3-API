### Description

A call used to clear an existing Timeline specific Screen Fade. Mostly used to catch cases where the game would still understand a Timeline fade to exists, but the dialog is over.

### Further Information

The `_UserID` is an integer here, which is looking for the player number rather than the character themselves. (E.g. Player assigned to the “1” slot, rather than a GUID).

The `_Seconds` here are in seconds rather than milliseconds, unlike most timers.

### Full Definitions

`call ClearTimelineScreenFade((INTEGER)_UserID, (REAL)_Seconds)`

### Example(s)

```
IF
TimerFinished(_TimerName)
THEN
ClearTimelineScreenFade(_UserID, _Time);
```

### Links

- [BG3 Search Engine](https://bg3.norbyte.dev/search?q=type%3Aosiris+ClearTimelineScreenFade)
- [BG3 Modding Wiki](https://docs.baldursgate3.game/index.php?title=ClearTimelineScreenFade)
- [Source](https://docs.baldursgate3.game/index.php?title=ClearTimelineScreenFade)
