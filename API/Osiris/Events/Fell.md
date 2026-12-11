### Description

Thrown when an `_Entity` stops falling. If someone else has caused this fall, they are passed as `_Cause`.

### Further Information

When it starts falling a [Falling](Falling.md) event is thrown.

After getting back up, a [GotUp](GotUp.md) event is thrown.

### Full Definitions

`event Fell((GUIDSTRING)_Entity, (GUIDSTRING)_Cause)`

### Example(s)

```
IF
Fell(_Player,_)
THEN
PROC_TryStartAD((DIALOGRESOURCE)GLO_Ouch,_Player);
```

### See Also

- [Falling](Falling.md)
- [GotUp](GotUp.md)

### Links

- [BG3 Search Engine](https://bg3.norbyte.dev/search?q=type%3Aosiris+Fell)
- [BG3 Modding Wiki](https://docs.baldursgate3.game/index.php?title=Fell)
- [Source](https://docs.baldursgate3.game/index.php?title=Fell)
