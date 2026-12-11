### Description

Returns whether `_Door` is opening. This query only works for doors.

### Full Definitions

`query IsOpening((ITEM)_Door, [out](INTEGER)_Opening)`

### Example(s)

```
PROC
PROC_DEN_DruidAttack_LockPrison()
AND
IsOpening(_PrisonMainDoor,1)
THEN
Close(_PrisonMainDoor);
```

### See Also

- [IsClosed](IsClosed.md)
- [IsOpened](IsOpened.md)
- [IsClosing](IsClosing.md)

### Links

- [BG3 Search Engine](https://bg3.norbyte.dev/search?q=type%3Aosiris+IsOpening)
- [BG3 Modding Wiki](https://docs.baldursgate3.game/index.php?title=IsOpening)
- [Source](https://docs.baldursgate3.game/index.php?title=IsOpening)
