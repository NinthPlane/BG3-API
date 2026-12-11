### Description

Returns a random integer value between 0 and (`_Modulo` - 1). For a negative `_Modulo`, the result will be between `_Modulo` and 0.

### Full Definitions

`query Random((INTEGER)_Modulo, [out](INTEGER)_Random)`

### Example(s)

```
IF
EntityEvent((CHARACTER)_Gur, "GurTeleported")
AND
Random(1500, _Random)
THEN
RealtimeObjectTimerLaunch(_Gur, "AppearDelay", _Random);
```

### Links

- [BG3 Search Engine](https://bg3.norbyte.dev/search?q=type%3Aosiris+Random)
- [BG3 Modding Wiki](https://docs.baldursgate3.game/index.php?title=Random)
- [Source](https://docs.baldursgate3.game/index.php?title=Random)
