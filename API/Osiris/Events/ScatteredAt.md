### Description

This event is sent when an item has been dropped in a random position around a coordinate point, usually as a result of the `ScatterAt` call. Shows the `_Item` scattered and its new `_X`, `_Y`, and `_Z` coordinates.

### Full Definitions

`event ScatteredAt((ITEM)_Item, (REAL)_X, (REAL)_Y, (REAL)_Z)`

### Example(s)

```
IF
ScatteredAt(_Item, _X, _Y, _Z)
THEN
DB_TrackScatteredItems(_Item, _X, _Y, _Z);
```

### Links

- [BG3 Search Engine](https://bg3.norbyte.dev/search?q=type%3Aosiris+ScatteredAt)
- [BG3 Modding Wiki](https://docs.baldursgate3.game/index.php?title=ScatteredAt)
- [Source](https://docs.baldursgate3.game/index.php?title=ScatteredAt)
