### Description

Rotate an item to a specific rotation.

### Further Information

This call will take the input angle and convert it to a rotation. E.g., if you input `1000.0` into `_AngleDeg`, code will convert that to the rotation of `280.0` then rotate the item to that rotation instead of rotating the item 3 times.

This call will also cancel any active rotation calls on the item that is executing at the time.

### Full Definitions

`call ItemRotateYToAngle((ITEM)_Item, (REAL)_AngleDeg, (REAL)_SpeedDegPerSec)`

### Example(s)

```
PROC
PROC_RotateStatuesTo45Degrees()
AND
DB_Statues(_Statue)
THEN
ItemRotateYToAngle(_Statue, 45.0, 15.0);
```

### See Also

- [ItemRotateY](ItemRotateY.md)

### Links

- [BG3 Search Engine](https://bg3.norbyte.dev/search?q=type%3Aosiris+ItemRotateYToAngle)
- [BG3 Modding Wiki](https://docs.baldursgate3.game/index.php?title=ItemRotateYToAngle)
- [Source](https://docs.baldursgate3.game/index.php?title=ItemRotateYToAngle)
