### Description

Returns the amount of `_HP` the `_Entity` has left relative to its current maximum hit points as a `_Percentage`.

### Full Definitions

`query GetHitpointsPercentage((GUIDSTRING)_Entity, [out](REAL)_Percentage)`

### Example(s)

```
IF
AttackedBy((ITEM)_HalsinPortal,_,_,_,_,_,_)
AND
HasActiveStatus ((ITEM)_HalsinPortal, "DAMAGEDPORTAL_FIRST", 0)
AND
GetHitpointsPercentage((ITEM)_HalsinPortal, _Percentage)
AND
_Percentage < 70.0
AND
NOT DB_Defeated(_HalsinPortal)
THEN
ApplyStatus((ITEM)_HalsinPortal,"HAV_HALSINLAKESIDE_DAMAGEDPORTAL_FIRST",-1.0,1,(ITEM)_HalsinPortal);
```

### See Also

- [GetHitpoints](GetHitpoints.md)

### Links

- [BG3 Search Engine](https://bg3.norbyte.dev/search?q=type%3Aosiris+GetHitpointsPercentage)
- [BG3 Modding Wiki](https://docs.baldursgate3.game/index.php?title=GetHitpointsPercentage)
- [Source](https://docs.baldursgate3.game/index.php?title=GetHitpointsPercentage)
