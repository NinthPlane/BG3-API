### Description

Returns whether the `_Item` is a trap, as determined by the sidebar trap property, returning 1 for the `_Bool` if yes and 0 if not.

### Full Definitions

`query IsTrap((ITEM)_Item, [out](INTEGER)_Bool)`

### Example(s)

```
//REGION Summoning a trap
IF
EnteredLevel(_Item,_,_Level)
AND
DB_CurrentLevel(_Level)
AND
QRY_IsExistingSummon(_Item,1)
AND
IsItem(_Item,1)
AND
IsTrap((ITEM)_Item,1)
THEN
ObjectTimerCancel(_Item,"CRIME_TrapSummoned");
DB_CRIME_SummonedTrap(_Item,0);
ObjectTimerLaunch(_Item,"CRIME_TrapSummoned",700);
```

### Links

- [BG3 Search Engine](https://bg3.norbyte.dev/search?q=type%3Aosiris+IsTrap)
- [BG3 Modding Wiki](https://docs.baldursgate3.game/index.php?title=IsTrap)
- [Source](https://docs.baldursgate3.game/index.php?title=IsTrap)
