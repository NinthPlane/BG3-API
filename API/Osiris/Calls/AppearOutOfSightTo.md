### Description

`_Character` should be off-stage when calling this routine. This call will place `_Character` on-stage out of sight of `_Target` at `_DirectionFrom` degrees (0 = North).

If `_PlaySpawn` is 1, `_Character`**'**s spawn animation is played. If `_PlaySpawn` is 0, `_Character` is simply placed on-stage. `_Event` is triggered on `_Character` once it is on stage.

### Full Definitions

`call AppearOutOfSightTo((CHARACTER)_Character, (GUIDSTRING)_Target, (GUIDSTRING)_DirectionFrom, (INTEGER)_PlaySpawn, (ANIMATION)_CustomSpawnAnimation, (STRING)_AppearedEvent, (INTEGER)_PreventTeleportOnFailure)`

`call AppearOutOfSightTo((CHARACTER)_Character, (GUIDSTRING)_Target, (GUIDSTRING)_DirectionFrom, (INTEGER)_PlaySpawn, (ANIMATION)_CustomSpawnAnimation, (STRING)_AppearedEvent)`

### See Also

- [AppearAt](AppearAt.md)
- [AppearAtPosition](AppearAtPosition.md)

### Links

- [BG3 Search Engine](https://bg3.norbyte.dev/search?q=type%3Aosiris+AppearOutOfSightTo)
- [BG3 Modding Wiki](https://docs.baldursgate3.game/index.php?title=AppearOutOfSightTo)
- [Source](https://docs.baldursgate3.game/index.php?title=AppearOutOfSightTo)
