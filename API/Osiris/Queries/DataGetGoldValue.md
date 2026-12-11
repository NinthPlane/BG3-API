### Description

Query that returns gold value of something from the GoldValues table in the UUID Object editor, such as bribes or price adjustments. This table provides gold values that scale with level.

- `_Type` - Pass in the Name\_UUID of the value you are looking for, such as BribesNonSevereCrimeMin\_d6a0f75a-a24f-4a8a-ac36-fd5f68ce074f
- `_Level` - Pass in the level you want the value scaled to
- `_Value` - Returns the gold value from the table

### Full Definitions

`query DataGetGoldValue((GOLDREWARD)_Type, (INTEGER)_Level, [out](INTEGER)_Value)`

### Example(s)

```
PROC
PROC_CrimeBribes_GetBribeBounds((INTEGER)_HighBase,(INTEGER)_CriminalLevel)
AND
DB_CrimeBribes_GoldTables(_HighBase,_MinTable,_MaxTable)
AND
DataGetGoldValue(_MinTable,_CriminalLevel,_MinGold)
AND
DataGetGoldValue(_MaxTable,_CriminalLevel,_MaxGold)
AND
IntegerSubtract(_MaxGold,_MinGold,_RandBase)
AND
IntegerSum(_RandBase,1,_Rand)
THEN
DB_CrimeBribes_GetBribeBounds(_MinGold,_Rand);
```

### Links

- [BG3 Search Engine](https://bg3.norbyte.dev/search?q=type%3Aosiris+DataGetGoldValue)
- [BG3 Modding Wiki](https://docs.baldursgate3.game/index.php?title=DataGetGoldValue)
- [Source](https://docs.baldursgate3.game/index.php?title=DataGetGoldValue)
