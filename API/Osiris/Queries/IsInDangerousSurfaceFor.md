### Description

Checks if target position with coordinates `_X`, `_Y`, `_Z` and within a `_Radius` is in dangerous surface for`_Character`.

- Setting `_AlsoIfCanStopMovement` to 1 makes the query include surfaces that don't damage, but stop movement (slick, sticky, etc.).

**Return Values:**

- `_IsDangerous:` 1 if the position is considered dangerous for `_Character` is , 0 otherwise.

### Further Information

- The query uses **path influences** to determine which surfaces are dangerous for `_Character`. For characters this is specified in **stats**.
- Setting `_Radius` as -1.0 will make the query check the exact position.

### Full Definitions

`query IsInDangerousSurfaceFor((REAL)_X, (REAL)_Y, (REAL)_Z, (CHARACTER)_Character, (REAL)_Radius, (INTEGER)_AlsoIfCanStopMovement, [out](INTEGER)_IsDangerous)`

### Example(s)

```
PROC
PROC_GlobalFlagReactionAfterDialog(_Event_CaptainDeactivatesBarrier)
AND
GetPosition(_CaptainBackDoorPos, _X, _Y, _Z)
AND
IsInDangerousSurfaceFor(_X, _Y, _Z, _CrecheCaptain, -1.0, 0, 0)
THEN
CharacterMoveTo((CHARACTER)_CrecheCaptain, _CaptainBackDoorPos, "Walk", "CaptainWalkToBarrier");
```

### Links

- [BG3 Search Engine](https://bg3.norbyte.dev/search?q=type%3Aosiris+IsInDangerousSurfaceFor)
- [BG3 Modding Wiki](https://docs.baldursgate3.game/index.php?title=IsInDangerousSurfaceFor)
- [Source](https://docs.baldursgate3.game/index.php?title=IsInDangerousSurfaceFor)
