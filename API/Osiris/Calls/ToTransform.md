### Description

Moves and rotates `_Item`. The position and rotation are updated instantly and without animation.

### Further Information

This call requires `_Pitch`, `_Yaw` and `_Roll` to be given in radians while all other calls and queries use degrees to measure angles. Degrees can be converted to radians by multiplying them by 0.0174533.

This is the only call that can change the amount of an existing item in the world (e.g. a gold pile).

### Full Definitions

`call ToTransform((ITEM)_Item, (REAL)_X, (REAL)_Y, (REAL)_Z, (REAL)_Pitch, (REAL)_Yaw, (REAL)_Roll)`

### Example(s)

```
IF
DestroyedBy(_Chest, _, _, _)
AND
DB_FOR_ThayanCellar_AmbushStopped(0)
AND
DB_FOR_ThayanCellar_UndeadContainer(_Chest, _Undead)
AND
GetWorldTransformFromLocal(_Chest, 0.0, 0.0, 0.0, 0.0 ,-90.0, 0.0, _DestX, _Y, _DestZ, _RotX, _RotY, _RotZ)
AND
RealSum(_Y, 2.0, _DestY)
THEN
ToTransform(_SpawnHelper, _DestX, _DestY, _DestZ, 0.0, _RotY, 0.0);
```

### Links

- [BG3 Search Engine](https://bg3.norbyte.dev/search?q=type%3Aosiris+ToTransform)
- [BG3 Modding Wiki](https://docs.baldursgate3.game/index.php?title=ToTransform)
- [Source](https://docs.baldursgate3.game/index.php?title=ToTransform)
