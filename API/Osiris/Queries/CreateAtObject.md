### Description

Same as [CreateAt](CreateAt.md) but instead of requiring specific coordinates for the spawn location, it requires an object whose coordinates are taken instead.

Parameters:

- `_TemplateId`: Template that `_CreatedObject` should be instanced from
  - Even if technically it accepts `GUIDSTRING`, only templates of type `CHARACTERROOT` should be used or it will fail and throw an assert
- `_Anchor`: The object whose coordinates are taken for spawn location
- `_Temporary`: If `1` and if the `_CreatedObject` is a `CHARACTER`, it will be a temporary one
- `_PlaySpawn`: If `1` and if the `_CreatedObject` is a `CHARACTER`, it will play a spawn animation
- `_SpawnFinishEvent`: If not an empty string, the event will be sent once `_CreatedObject` spawns. If it’s playing a spawn animation, it will be sent after the animation finishes.
- `_MatchOrientation`: If `1`, `_CreatedObject` will be also take the rotation of `_Anchor`
- **Returns** `_CreatedObject`: The created object

### Full Definitions

`query CreateAtObject((GUIDSTRING)_TemplateId, (GUIDSTRING)_Anchor, (INTEGER)_Temporary, (INTEGER)_PlaySpawn, (STRING)_SpawnFinishEvent, (INTEGER)_MatchOrientation, [out](GUIDSTRING)_CreatedObject)`

### Example(s)

```
PROC
PROC_Sussur_Wither((ITEM)_Item)
AND
IsInInventory(_Item,0)
AND
GetPosition(_Item,_X,_Y,_Z)
AND
CreateAtObject(_WitheredSussurPetals,_Item,0,0,"",0,_Petal1)
AND
CreateAtObject(_WitheredSussurPetals,_Item,0,0,"",0,_Petal2)
THEN
ScatterAt((ITEM)_Petal1,_X,_Y,_Z);
ScatterAt((ITEM)_Petal2,_X,_Y,_Z);
```

### See Also

- [CreateAt](CreateAt.md)

### Links

- [BG3 Search Engine](https://bg3.norbyte.dev/search?q=type%3Aosiris+CreateAtObject)
- [BG3 Modding Wiki](https://docs.baldursgate3.game/index.php?title=CreateAtObject)
- [Source](https://docs.baldursgate3.game/index.php?title=CreateAtObject)
