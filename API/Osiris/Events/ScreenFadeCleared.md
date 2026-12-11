### Description

An event sent when a previously activated Screen Fade has been cleared and there is no longer a fade covering the screen.

### Full Definitions

`event ScreenFadeCleared((INTEGER)_UserID, (STRING)_FadeID)`

### Example(s)

```
IF
ScreenFadeCleared(_ID, _FadeName)
THEN
RealtimeObjectTimerLaunch(_Player, _TimerName, _Time);
```

### See Also

- [ScreenFadeDone](ScreenFadeDone.md)

### Links

- [BG3 Search Engine](https://bg3.norbyte.dev/search?q=type%3Aosiris+ScreenFadeCleared)
- [BG3 Modding Wiki](https://docs.baldursgate3.game/index.php?title=ScreenFadeCleared)
- [Source](https://docs.baldursgate3.game/index.php?title=ScreenFadeCleared)
