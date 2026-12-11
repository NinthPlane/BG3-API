### Description

Similar to [PlayBeamEffect](../Calls/PlayBeamEffect.md) in which it attempts to play a beam effect `_FxName` from the `_SourceBone` of `_Object`, to the `_TargetBone` of `_Target`, but with it being looped.

The query returns true if the VFX was played successfully.

### Further Information

If no bone is specified, the default bone is used.

The query outputs the `_FxHandle` of the specified `_FxName`. This can be used to call [StopLoopEffect](../Calls/StopLoopEffect.md).

### Full Definitions

`query PlayLoopBeamEffect((GUIDSTRING)_Object, (GUIDSTRING)_Target, (EFFECTRESOURCE)_FxName, (STRING)_SourceBone, (STRING)_TargetBone, [out](INTEGER64)_FxHandle)`

### See Also

- [PlayBeamEffect](../Calls/PlayBeamEffect.md)

### Links

- [BG3 Search Engine](https://bg3.norbyte.dev/search?q=type%3Aosiris+PlayLoopBeamEffect)
- [BG3 Modding Wiki](https://docs.baldursgate3.game/index.php?title=PlayLoopBeamEffect)
- [Source](https://docs.baldursgate3.game/index.php?title=PlayLoopBeamEffect)
