### Description

Checks whether the `_Item` is falling.

### Full Definitions

`query IsFalling((ITEM)_Item, [out](INTEGER)_Bool)`

### Example(s)

```
IF
DestroyedBy((ITEM)_My_Table,_,_,_)
AND
IsFalling((ITEM)_My_Cup,0)
THEN
SetGravity((ITEM)_My_Cup, GRAVITYTYPE.Enabled);
```

### Links

- [BG3 Search Engine](https://bg3.norbyte.dev/search?q=type%3Aosiris+IsFalling)
- [BG3 Modding Wiki](https://docs.baldursgate3.game/index.php?title=IsFalling)
- [Source](https://docs.baldursgate3.game/index.php?title=IsFalling)
