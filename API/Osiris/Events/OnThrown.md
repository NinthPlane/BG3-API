### Description

This event is fired when an item is thrown.

The event returns the `_ThrownObject` and its `_ThrownObjectTemplate`, the `_Thrower`, the `_StoryActionID` and the position of where the `_ThrownObject` landed, `_ThrowPosX`, `_ThrowPosY`, `_throwPos`.

### Full Definitions

`event OnThrown((GUIDSTRING)_ThrownObject, (ROOT)_ThrownObjectTemplate, (GUIDSTRING)_Thrower, (INTEGER)_StoryActionID, (REAL)_ThrowPosX, (REAL)_ThrowPosY, (REAL)_ThrowPosZ)`

### Example(s)

```
IF
OnThrown(_ToyItem, _ExplosiveToy, _Player, _,_,_,_)
AND
NOT QRY_StartDialog_Fixed((DIALOGRESOURCE)_ExplosiveBearToy_AD, _ToyItem)
THEN
Die((ITEM)_ToyItem);
```

### Links

- [BG3 Search Engine](https://bg3.norbyte.dev/search?q=type%3Aosiris+OnThrown)
- [BG3 Modding Wiki](https://docs.baldursgate3.game/index.php?title=OnThrown)
- [Source](https://docs.baldursgate3.game/index.php?title=OnThrown)
