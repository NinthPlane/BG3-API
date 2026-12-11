### Description

Returns the rotation of the `_Target` as rotations around the X, Y and Z axes (Y = vertical axis). It works on any kind of game object.

### Further Information

If `_Target` is an item and the item is inside the inventory of a character or a container, this call returns the rotation of the character/outermost container.

The results of this call correspond to the Xr, Yr and Zr values you can see in the editor when selecting an object (as long as it hasn't rotated since the game started).

All returned angles are in the interval [-180, 360].

The rotation angle increases when rotating in the clockwise direction.

### Full Definitions

`query GetRotation((GUIDSTRING)_Target, [out](REAL)_XDeg, [out](REAL)_YDeg, [out](REAL)_ZDeg)`

### Example(s)

```
PROC
PROC_CRE_StatuePuzzle_EvaluateRotations()
AND
GetRotation(_LathanderStatue_Sunrise, _, _SunriseY, _)
AND
GetRotation(_LathanderStatue_Sunset, _, _SunsetY, _)
AND
DB_CRE_LathanderStatues(_LathanderStatue_Sunrise, _SunriseMinY, _SunriseMaxY)
AND
DB_CRE_LathanderStatues(_LathanderStatue_Sunset, _SunsetMinY, _SunsetMaxY)
AND
_SunriseY>=_SunriseMinY
AND
_SunriseY<=_SunriseMaxY
AND
_SunsetY>=_SunsetMinY
AND
_SunsetY<=_SunsetMaxY
THEN
PROC_CRE_StatuePuzzle_OpenSecretDoor();
```

### See Also

- [GetPosition](GetPosition.md)

### Links

- [BG3 Search Engine](https://bg3.norbyte.dev/search?q=type%3Aosiris+GetRotation)
- [BG3 Modding Wiki](https://docs.baldursgate3.game/index.php?title=GetRotation)
- [Source](https://docs.baldursgate3.game/index.php?title=GetRotation)
