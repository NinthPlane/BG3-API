### Description

Same as [CreateAt](CreateAt.md) but it tries to spawn the `_CreatedObject` at a valid position in the direction specified by `_DirectionAngle` with a starting point determined by the `_X`, `_Y`, `_Z` coordinates. Unlike [AppearOutOfSightToPosition](../Calls/AppearOutOfSightToPosition.md), if no valid position is found, the query will always fail and no `_CreatedObject` will be created.

Parameters:

- `_TemplateId`: Template that `_CreatedObject` should be instanced from
  - Even if technically it accepts `GUIDSTRING`, only templates of type `CHARACTERROOT` should be used or it will fail and throw an assert
- `_X`, `_Y`, `_Z`: The initial coordinates that are used together with `_DirectionAngle` to determine where the out of sight position is going to be looked for. It starts from the coordinates and searches in the angle specified.
- `_DirectionAngle`: See above
- `_Temporary`: If `1` and if the `_CreatedObject` is a `CHARACTER`, it will be a temporary one
- `_PlaySpawn`: If `1` and if the `_CreatedObject` is a `CHARACTER`, it will play a spawn animation
- `_SpawnFinishEvent`: If not an empty string, the event will be sent once `_CreatedObject` spawns. If it’s playing a spawn animation, it will be sent after the animation finishes.
- **Returns** `_CreatedObject`: The created object

### Full Definitions

`query CreateOutOfSightAtDirection((GUIDSTRING)_TemplateId, (REAL)_X, (REAL)_Y, (REAL)_Z, (INTEGER)_DirectionAngle, (INTEGER)_Temporary, (INTEGER)_PlaySpawn, (STRING)_SpawnFinishEvent, [out](GUIDSTRING)_CreatedObject)`

### See Also

- [CreateAt](CreateAt.md)
- [CreateOutOfSightAtDirectionFromObject](CreateOutOfSightAtDirectionFromObject.md)

### Links

- [BG3 Search Engine](https://bg3.norbyte.dev/search?q=type%3Aosiris+CreateOutOfSightAtDirection)
- [BG3 Modding Wiki](https://docs.baldursgate3.game/index.php?title=CreateOutOfSightAtDirection)
- [Source](https://docs.baldursgate3.game/index.php?title=CreateOutOfSightAtDirection)
