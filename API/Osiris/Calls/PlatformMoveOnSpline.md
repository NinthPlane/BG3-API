### Description

Moves the `_Platform` along a specified spline set by the `_Spline` parameter. The start and end of the spline path to follow is can be set by inputting the desired starting and ending indexes of the spline into `_StartNodeId` and `_EndNodeId`.

The speed of the movement can be set in the `_Speed` parameter.

The movement of the platform can also be set to ignore turn based rules with the `_IgnoreTurnbased` parameter with the values of 0 for false and 1 for true.

The event ID for this movement can also be captured through `_EventId`.

### Further Information

Works like [PlatformMoveTo](PlatformMoveTo.md) except moves along a spline rather than just moving straight to a set position.

### Full Definitions

`call PlatformMoveOnSpline((GUIDSTRING)_Platform, (SPLINE)_Spline, (INTEGER)_StartNodeId, (INTEGER)_EndNodeId, (REAL)_Speed, (STRING)_EventId, (INTEGER)_IgnoreTurnbased)`

### Example(s)

```
IF
EntityEvent(_Student, "CRE_YouthTraining_StudentReachBoy")
AND
GetPosition(_Student, _X, _Y, _Z)
AND
RealSum(_Y, 1.3, _NewY)
AND
RealSum(_X, 0.5, _NewX)
AND
RealSum(_Z, 0.2, _NewZ)
THEN
PlatformMoveOnSpline(_CRE_FloatingBed, _CRE_FloatingBed_PathToBoy, 0, 5, 3.0, "FloatingBed_ArrivedNearBoy", 0);
```

### See Also

- [PlatformMoveTo](PlatformMoveTo.md)

### Links

- [BG3 Search Engine](https://bg3.norbyte.dev/search?q=type%3Aosiris+PlatformMoveOnSpline)
- [BG3 Modding Wiki](https://docs.baldursgate3.game/index.php?title=PlatformMoveOnSpline)
- [Source](https://docs.baldursgate3.game/index.php?title=PlatformMoveOnSpline)
