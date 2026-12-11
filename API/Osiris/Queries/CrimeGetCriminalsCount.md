### Description

Obtain the number of criminals that a disturbance/crime has.

Parameters:

- `_CrimeID`: the disturbance/crime’s ID
- `_CriminalsCount`: the number of criminals the count has

### Further Information

Use in combination with [CrimeGetCriminal](CrimeGetCriminal.md).

### Full Definitions

`query CrimeGetCriminalsCount((INTEGER)_CrimeID, [out](INTEGER)_CriminalsCount)`

### Example(s)

```
PROC
PROC_CRIME_MakeTemporaryHostileToCriminalsOf((CHARACTER)_Char, (INTEGER)_CrimeID)
AND
CrimeGetCriminalsCount(_CrimeID, _CriminalsCount)
AND
QRY_DoNTimes(_CriminalsCount)
AND
DB_QRY_RTN_DoNTimes(_Index)
AND
CrimeGetCriminal(_CrimeID, _Index, _Criminal)
THEN
PROC_CRIME_SetRelationTemporaryHostile(_CrimeID, -1, _Char, _Criminal);
```

### See Also

- [CrimeAddCriminal](CrimeAddCriminal.md)
- [CrimeGetCriminal](CrimeGetCriminal.md)
- [CrimeGetCriminals](CrimeGetCriminals.md)
- [OnCrimeMergedWith](../Events/OnCrimeMergedWith.md)

### Links

- [BG3 Search Engine](https://bg3.norbyte.dev/search?q=type%3Aosiris+CrimeGetCriminalsCount)
- [BG3 Modding Wiki](https://docs.baldursgate3.game/index.php?title=CrimeGetCriminalsCount)
- [Source](https://docs.baldursgate3.game/index.php?title=CrimeGetCriminalsCount)
