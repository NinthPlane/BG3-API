### Description

Returns the amount of `_HP` the `_Entity` has left.

### Full Definitions

`query GetHitpoints((GUIDSTRING)_Entity, [out](INTEGER)_HP)`

### Example(s)

```
IF
AttackedBy(_HagSurvivors_VoodooDoll,_Character,_,_,_,_,_)
AND
GetHitpoints(_HagSurvivors_VoodooDoll,_HP)
AND
_HP > 0
THEN
PROC_TryStartAD((DIALOGRESOURCE)_HagSurvivors_PAD_VoodooDoll,_Character);
```

### See Also

- [GetHitpointsPercentage](GetHitpointsPercentage.md)

### Links

- [BG3 Search Engine](https://bg3.norbyte.dev/search?q=type%3Aosiris+GetHitpoints)
- [BG3 Modding Wiki](https://docs.baldursgate3.game/index.php?title=GetHitpoints)
- [Source](https://docs.baldursgate3.game/index.php?title=GetHitpoints)
