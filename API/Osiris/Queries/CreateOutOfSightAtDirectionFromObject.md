### Description

Same as [CreateOutOfSightAtDirection](CreateOutOfSightAtDirection.md) but instead of using specific coordinates, takes the position of `_AnchorObject` as a starting point together with the position of `_DirectionFrom` objects to calculate an angle to search for valid position in.

Parameters:

- `_TemplateId`: Template that `_CreatedObject` should be instanced from
  - Even if technically it accepts `GUIDSTRING`, only templates of type `CHARACTERROOT` should be used or it will fail and throw an assert
- `_AnchorObject`: The initial object that is used together with `_DirectionFrom` object to determine where the out of sight position is going to be looked for. It starts at `_AnchorObject` and looks in the angle towards `_DirecitonFrom`
- `_DirectionFrom`: See above
- `_Temporary`: If `1` and if the `_CreatedObject` is a `CHARACTER`, it will be a temporary one
- `_PlaySpawn`: If `1` and if the `_CreatedObject` is a `CHARACTER`, it will play a spawn animation
- `_SpawnFinishEvent`: If not an empty string, the event will be sent once `_CreatedObject` spawns. If it’s playing a spawn animation, it will be sent after the animation finishes.
- **Returns** `_CreatedObject`: The created object

### Full Definitions

`query CreateOutOfSightAtDirectionFromObject((GUIDSTRING)_TemplateId, (GUIDSTRING)_AnchorObject, (GUIDSTRING)_DirectionFrom, (INTEGER)_Temporary, (INTEGER)_PlaySpawn, (STRING)_SpawnFinishEvent, [out](GUIDSTRING)_CreatedObject)`

### Example(s)

```
QRY
QRY_CRIME_Guards_SpawnGuard((STRING)_Region,(STRING)_Pool,(CHARACTER)_Criminal,(CHARACTERROOT)_Template,(STRING)_SpawnEvent)
AND
_Template != NULL_00000000-0000-0000-0000-000000000000
AND
DB_CRIME_Guards_RegionSpawnPool(_Region,_Pool,_HomeBaseLocation,_LostAndFoundChest,_Max,_InUse)
AND
_InUse < _Max
AND
CreateOutOfSightAtDirectionFromObject(_Template,_Criminal,_HomeBaseLocation,1,0,_SpawnEvent,_Guard)
AND
IntegerSum(_InUse,1,_NewInUse)
THEN
DB_QRYRTN_CRIME_Guards_SpawnGuard(_Guard);
NOT DB_CRIME_Guards_RegionSpawnPool(_Region,_Pool,_HomeBaseLocation,_LostAndFoundChest,_Max,_InUse);
DB_CRIME_Guards_RegionSpawnPool(_Region,_Pool,_HomeBaseLocation,_LostAndFoundChest,_Max,_NewInUse);
```

### See Also

- [CreateAt](CreateAt.md)
- [CreateOutOfSightAtDirection](CreateOutOfSightAtDirection.md)

### Links

- [BG3 Search Engine](https://bg3.norbyte.dev/search?q=type%3Aosiris+CreateOutOfSightAtDirectionFromObject)
- [BG3 Modding Wiki](https://docs.baldursgate3.game/index.php?title=CreateOutOfSightAtDirectionFromObject)
- [Source](https://docs.baldursgate3.game/index.php?title=CreateOutOfSightAtDirectionFromObject)
