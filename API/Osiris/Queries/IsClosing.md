### Description

Returns whether `_Door` is closing. This query only works for doors.

### Full Definitions

`query IsClosing((ITEM)_Door, [out](INTEGER)_Closing)`

### Example(s)

```
QRY
QRY_DEN_Gate_IsOpeningOrClosing()
AND
DB_DEN_GateInUse(_Gate)
AND
IsClosing(_Gate, 1)
THEN
DB_NOOP(1);
```

### See Also

- [IsClosed](IsClosed.md)
- [IsOpened](IsOpened.md)
- [IsOpening](IsOpening.md)

### Links

- [BG3 Search Engine](https://bg3.norbyte.dev/search?q=type%3Aosiris+IsClosing)
- [BG3 Modding Wiki](https://docs.baldursgate3.game/index.php?title=IsClosing)
- [Source](https://docs.baldursgate3.game/index.php?title=IsClosing)
