### Description

Returns the `_Surface` in the ground layer at the `_Target`**'**s location.

### Full Definitions

`query GetSurfaceGroundAt((GUIDSTRING)_Target, [out](STRING)_Surface)`

### Example(s)

```
IF
TurnStarted(_Volo)
AND
HasActiveStatus(_Volo,"TIED_TO_CHAIR",1)
AND
GetSurfaceGroundAt(_VoloFate_ExecutionCart,"SurfaceFire")
THEN
PROC_TryStartAD((DIALOGRESOURCE)_VoloFate_AD_CryHelpEachTurn,_Volo);
```

### See Also

- [GetSurfaceGroundOwnerAt](GetSurfaceGroundOwnerAt.md)
- [GetSurfaceNameByTypeIndex](GetSurfaceNameByTypeIndex.md)
- [DrawSurfaceOnPath](DrawSurfaceOnPath.md)
- [GetSurfaceSize](GetSurfaceSize.md)
- [GetSurfaceTurns](GetSurfaceTurns.md)

### Links

- [BG3 Search Engine](https://bg3.norbyte.dev/search?q=type%3Aosiris+GetSurfaceGroundAt)
- [BG3 Modding Wiki](https://docs.baldursgate3.game/index.php?title=GetSurfaceGroundAt)
- [Source](https://docs.baldursgate3.game/index.php?title=GetSurfaceGroundAt)
