### Description

Rotates an item to the given angle in degrees.

### Further Information

This call rotates the object in raw degrees. E.g., passing `720.0` for `_AngleDeg` will rotate the object in a full circle twice. Use this call if you want to rotate the object an X amount of degrees and are not concerned about the final angle of the item.

If the item is already rotating when this is called, the call will fail.

### Full Definitions

`call ItemRotateY((ITEM)_Item, (REAL)_AngleDeg, (REAL)_SpeedDegPerSec)`

### Example(s)

```
PROC
PROC_RotateStatues90Degrees()
AND
DB_Statues(_Statue)
THEN
ItemRotateY(_Statue, 90.0, 45.0);
```

### See Also

- [ItemRotateYToAngle](ItemRotateYToAngle.md)

### Links

- [BG3 Search Engine](https://bg3.norbyte.dev/search?q=type%3Aosiris+ItemRotateY)
- [BG3 Modding Wiki](https://docs.baldursgate3.game/index.php?title=ItemRotateY)
- [Source](https://docs.baldursgate3.game/index.php?title=ItemRotateY)
