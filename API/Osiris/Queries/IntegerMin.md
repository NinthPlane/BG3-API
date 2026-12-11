### Description

Returns the smaller of two integers `_A` and `_B` as `_Minimum`.

### Full Definitions

`query IntegerMin((INTEGER)_A, (INTEGER)_B, [out](INTEGER)_Minimum)`

### Example(s)

```
PROC
PROC_GLO_HagCounterswap_CheckNewDoublesToSpawn((INTEGER)_NewDoublesAmount)
AND
SysCount("DB_HAG_HagLair_Doubles",1,_ExistingDoublesAmount)
AND
DB_GLO_MaximumHagDoublesAmount(_MaximumHagDoublesAmount)
AND
IntegerSubtract(_MaximumHagDoublesAmount,_ExistingDoublesAmount,_FreeSlots)
AND
IntegerMin(_FreeSlots,_NewDoublesAmount,_AvailableHags)
AND
_AvailableHags > 0
THEN
DB_GLO_HagCounterswap_NewDoublesToSpawn(_AvailableHags);
```

### Links

- [BG3 Search Engine](https://bg3.norbyte.dev/search?q=type%3Aosiris+IntegerMin)
- [BG3 Modding Wiki](https://docs.baldursgate3.game/index.php?title=IntegerMin)
- [Source](https://docs.baldursgate3.game/index.php?title=IntegerMin)
