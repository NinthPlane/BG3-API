### Description

Returns whether `_Item` is closed.

### Further Information

This query works both for doors and for items with an open/close use action. For items that cannot open/close, the query can either fail or return **0**.

### Full Definitions

`query IsClosed((ITEM)_Item, [out](INTEGER)_Closed)`

### Example(s)

```
IF
UseFinished(_Player, (ITEM)_LossDoor, _)
AND
DB_Players(_Player)
AND
DB_GlobalFlag((FLAG)_State_ViconiaDefeated)
AND
IsClosed((ITEM)_LossDoor, 1)
AND
QRY_OnlyOnce("LossDoorInteract")
THEN
PROC_TryStartAD((DIALOGRESOURCE)_SharGrotto_PAD_LossDoor, _Player);
```

### See Also

- [IsOpened](IsOpened.md)
- [IsOpening](IsOpening.md)
- [IsClosing](IsClosing.md)

### Links

- [BG3 Search Engine](https://bg3.norbyte.dev/search?q=type%3Aosiris+IsClosed)
- [BG3 Modding Wiki](https://docs.baldursgate3.game/index.php?title=IsClosed)
- [Source](https://docs.baldursgate3.game/index.php?title=IsClosed)
