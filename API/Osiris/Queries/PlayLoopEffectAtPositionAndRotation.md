### Description

Similar to [PlayEffectAtPositionAndRotation](../Calls/PlayEffectAtPositionAndRotation.md) in which it attempts to play an effect `_FxName` scaled to `_Scale`, at the position `_X`, `_Y`, `_Z`, with rotation `_XAngle`, `_YAngle`, `_ZAngle`.

The query returns true if the VFX was played successfully.

### Further Information

The query outputs the `_FxHandle` of the specified `_FxName`. This can be used to call [StopLoopEffect](../Calls/StopLoopEffect.md).

### Full Definitions

`query PlayLoopEffectAtPositionAndRotation((EFFECTRESOURCE)_FxName, (REAL)_X, (REAL)_Y, (REAL)_Z, (REAL)_XAngle, (REAL)_YAngle, (REAL)_ZAngle, (REAL)_Scale, [out](INTEGER64)_FxHandle)`

### See Also

- [PlayEffectAtPosition](../Calls/PlayEffectAtPosition.md)
- [PlayEffectAtPositionAndRotation](../Calls/PlayEffectAtPositionAndRotation.md)
- [PlayLoopEffect](PlayLoopEffect.md)
- [PlayLoopEffectAtPosition](PlayLoopEffectAtPosition.md)

### Links

- [BG3 Search Engine](https://bg3.norbyte.dev/search?q=type%3Aosiris+PlayLoopEffectAtPositionAndRotation)
- [BG3 Modding Wiki](https://docs.baldursgate3.game/index.php?title=PlayLoopEffectAtPositionAndRotation)
- [Source](https://docs.baldursgate3.game/index.php?title=PlayLoopEffectAtPositionAndRotation)
