
### Full Definitions

`query SysFactAtIndex((STRING)_Predicate, (INTEGER)_Arity, (INTEGER)_Index, (STRING)_OutPredicate)`

### Example(s)

```
PROC
PROC_ORI_Gale_ResetVisitedRegions()
AND
SysFactAtIndex("DB_ORI_Gale_RegionCounter_New", 1, 1, "DB_ORI_Gale_RegionCounter_Reset")
AND
DB_ORI_Gale_RegionCounter_Reset((FLAG)_Flag)
THEN
NOT DB_ORI_Gale_RegionCounter_Reset(_Flag);
DB_ORI_Gale_RegionCounter(2, _Flag);
NOT DB_ORI_Gale_RegionCounter_New(_Flag);
```
[Source](https://bg3.norbyte.dev/search?iid=Script.GustavDev.GLO_Origin_Gale_Death_PostEA)

### Links

- [BG3 Search Engine](https://bg3.norbyte.dev/search?q=type%3Aosiris+SysFactAtIndex)
