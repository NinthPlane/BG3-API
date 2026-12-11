### Description

Moves the `_Platform` to the location specified in the `_TargetX, _TargetY` and `_TargetZ` parameters.

The speed of the movement can be set in the `_Speed` parameter.

The movement of the platform can also be set to ignore turn based rules with the `_IgnoreTurnbased` parameter with the values of 0 for false and 1 for true.

The event ID for this movement can also be captured through `_EventId`.

### Further Information

call [PlatformMoveOnSpline](PlatformMoveOnSpline.md) works much like this call, but instead allows the platform to move along a set path made with a spline rather than directly moving toward a position automatically.

### Full Definitions

`call PlatformMoveTo((GUIDSTRING)_Platform, (REAL)_TargetX, (REAL)_TargetY, (REAL)_TargetZ, (REAL)_Speed, (STRING)_EventId, (INTEGER)_IgnoreTurnbased)`

### Example(s)

```
IF
UseStarted(_Player, _ElevatorLever)
AND
DB_DEN_General_ElevatorLevers(_ElevatorLever)
AND
DB_DEN_ElevatorPosition(_IsDown)
AND
DB_DEN_ElevatorPoints(_IsDown, _Point)
AND
GetPosition(_Point,_X,_Y,_Z)
THEN
DB_DEN_General_ElevatorIsMoving(1);
PlatformMoveTo(_DEN_ElevatorPLT, _X, _Y, _Z, 3.0, "DEN_Elevation_Moved", 0);
```

### See Also

- [PlatformMoveOnSpline](PlatformMoveOnSpline.md)

### Links

- [BG3 Search Engine](https://bg3.norbyte.dev/search?q=type%3Aosiris+PlatformMoveTo)
- [BG3 Modding Wiki](https://docs.baldursgate3.game/index.php?title=PlatformMoveTo)
- [Source](https://docs.baldursgate3.game/index.php?title=PlatformMoveTo)
