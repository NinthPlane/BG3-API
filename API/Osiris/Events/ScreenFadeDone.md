### Description

An event sent when a previously activated Screen Fade has finished and successfully faded the screen to black. This is specifically thrown when the Screen has successfully faded to black.

### Full Definitions

`event ScreenFadeDone((INTEGER)_UserID, (STRING)_FadeID)`

### Example(s)

```
IF
ScreenFadeDone(_ID, _FadeName)
THEN
RealtimeObjectTimerLaunch(_Player, _TimerName, _Time);
```

### See Also

- [ScreenFadeCleared](ScreenFadeCleared.md)

### Links

- [BG3 Search Engine](https://bg3.norbyte.dev/search?q=type%3Aosiris+ScreenFadeDone)
- [BG3 Modding Wiki](https://docs.baldursgate3.game/index.php?title=ScreenFadeDone)
- [Source](https://docs.baldursgate3.game/index.php?title=ScreenFadeDone)
