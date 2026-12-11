### Description

Finds a valid position for an object on the AI-grid near a source position using a flood fill up to a specified radius.

If `_Object` is non-null and an item or a character, the returned position will have enough space to fit its AI-bounds, and the object itself will be ignored while looking for a new valid position (if you look for a new position for a giant object one metre from its current position, the object would "collide" with itself when placed at that position it were not ignored).

### Full Definitions

`query FindValidPosition((REAL)_SourceX, (REAL)_SourceY, (REAL)_SourceZ, (REAL)_Radius, (GUIDSTRING)_Object, (INTEGER)_AvoidDangerousSurfaces, [out](REAL)_ValidPositionX, [out](REAL)_ValidPositionY, [out](REAL)_ValidPositionZ)`

### Example(s)

```
PROC
PROC_TUT_LowerDeck_TeleportCharToImpRoom((CHARACTER)_Char)
AND
GetPosition(_ImpRoom_CombatPlayerPosition, _X, _Y, _Z)
AND
FindValidPosition(_X, _Y, _Z, 10.0, _Char, 1, _Xf, _Yf, _Zf)
THEN
DB_TUT_LowerDeck_Teleported(1);
TeleportToPosition(_Char, _Xf, _Yf, _Zf, "TeleportedToImpRoom", 0, 1, 0, 0, 1);
```

### Links

- [BG3 Search Engine](https://bg3.norbyte.dev/search?q=type%3Aosiris+FindValidPosition)
- [BG3 Modding Wiki](https://docs.baldursgate3.game/index.php?title=FindValidPosition)
- [Source](https://docs.baldursgate3.game/index.php?title=FindValidPosition)
