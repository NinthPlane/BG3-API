### Description

The `AppearOutOfSightToPosition` call allows a character to appear near the specified coordinates at a position that is out of player sight and from an optionally defined direction.

**Parameters:**

- `_Character`: The character that will be teleported and appear
- `_X`, `_Y`, `_Z`: Coordinates for the desired pivot point from which to look for nearest valid position out of sight
- `_DirectionFrom`: Direction in relation to the specified coordinates in which `_Character` will try to appear at
- `_PlaySpawn`: Whether `_Character` should play a spawn animation (value of `1`) or not (value of `0`)
- `_CustomSpawnAnimation`: Only matters if `_PlaySpawn` is set to `1`. If Null, `_Character` will play their default spawn animation and if specified they will play the custom specified animation instead
- `_AppearEvent`: Event sent when `_Character` successfully appears
- `_PreventTeleportOnFailure`: Whether the character should appear at the provided coordinates if a valid out of sight position is not found

It gets the angle from the specified `_X`, `_Y` and `_Z` coordinates to the `_DirectionFrom` target and starts a flood pathfinding algorithm to find a valid position that is out of sight from the players in that direction. If a valid position is found, the `_Character` is teleported to it, otherwise they may or may not be teleported to the specified `_X`, `_Y`, `_Z` coordinates depending on the `_PreventTeleportOnFailure` value. If the `_Character` teleports, the `_AppearedEvent` event is sent to Osiris, otherwise an `AppearTeleportFailedEvent` is sent. It also supports playing a spawn animation if `_PlaySpawn` value is not equal to `0`, which can also be made custom via the `_CustomSpawnAnimation` parameter.

- After teleporting to a valid position out of sight, `_Character` will not automatically move towards the specified `_X`, `_Y` and `_Z` coordinates and will remain at the valid out of sight position until they are moved by something else (Osiris, Anubis behaviour, crimes etc).
- If `_DirectionFrom` is Null, code will choose an angle along the Z axis and try to find a valid position in that direction
- The `AppearTeleportFailedEvent` is not currently exposed to Osiris and cannot be checked

### Full Definitions

`call AppearOutOfSightToPosition((CHARACTER)_Character, (REAL)_X, (REAL)_Y, (REAL)_Z, (GUIDSTRING)_DirectionFrom, (INTEGER)_PlaySpawn, (ANIMATION)_CustomSpawnAnimation, (STRING)_AppearedEvent, (INTEGER)_PreventTeleportOnFailure)`

`call AppearOutOfSightToPosition((CHARACTER)_Character, (REAL)_X, (REAL)_Y, (REAL)_Z, (GUIDSTRING)_DirectionFrom, (INTEGER)_PlaySpawn, (ANIMATION)_CustomSpawnAnimation, (STRING)_AppearedEvent)`

### Example(s)

```
IF
EntityEvent((CHARACTER)_Guard,"CRIME_Guards_ReturnHomeDisappeared")
AND
DB_CRIME_Guards_Leaving(_Guard,_HomeX,_HomeY,_HomeZ)
AND
NOT DB_CRIME_Guards_SpawnedGuard(_Guard,_,_)
THEN
AppearOutOfSightToPosition(_Guard,_HomeX,_HomeY,_HomeZ,NULL_00000000-0000-0000-0000-000000000000,0,NULL_00000000-0000-0000-0000-000000000000,"CRIME_Guards_ReturnHomeAppeared");
```

### See Also

- [AppearOutOfSightTo](AppearOutOfSightTo.md)
- [AppearAt](AppearAt.md)
- [AppearAtPosition](AppearAtPosition.md)

### Links

- [BG3 Search Engine](https://bg3.norbyte.dev/search?q=type%3Aosiris+AppearOutOfSightToPosition)
- [BG3 Modding Wiki](https://docs.baldursgate3.game/index.php?title=AppearOutOfSightToPosition)
- [Source](https://docs.baldursgate3.game/index.php?title=AppearOutOfSightToPosition)
