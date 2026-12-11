### Description

The `_Entity` has started falling. If someone else has caused this fall, they are passed as `_Cause`.

### Further Information

When the fall ends, a [Fell](Fell.md) event is thrown.

### Full Definitions

`event Falling((GUIDSTRING)_Entity, (GUIDSTRING)_Cause)`

### Example(s)

```
IF
Falling(_Player,_)
THEN
PROC_TryStartAD((DIALOGRESOURCE)_WilhelmScream,_Player);
```

### See Also

- [Fell](Fell.md)
- [GotUp](GotUp.md)

### Links

- [BG3 Search Engine](https://bg3.norbyte.dev/search?q=type%3Aosiris+Falling)
- [BG3 Modding Wiki](https://docs.baldursgate3.game/index.php?title=Falling)
- [Source](https://docs.baldursgate3.game/index.php?title=Falling)
