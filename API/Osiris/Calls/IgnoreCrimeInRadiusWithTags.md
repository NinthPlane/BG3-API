### Description

Using this call makes characters in `_Radius` ignore the disturbance of `_CrimeID` committed by `_Criminal`. An `_OptionalTagExpression` can be added to limit this ignoring to characters that possess a certain tag.

### Full Definitions

`call IgnoreCrimeInRadiusWithTags((CHARACTER)_Criminal, (INTEGER)_CrimeID, (REAL)_Radius, (STRING)_OptionalTagExpression)`

### Example(s)

```
IF
OnCrimeConfrontationDone(_ID,_,_,_,_,_,_)
AND
CrimeGetType(_ID,"CapturedGoblinFree")
THEN
IgnoreCrimeInRadiusWithTags(_CapturedGoblin,_ID,15.0,"");
```

### See Also

- [CrimeIgnoreCriminal](../Queries/CrimeIgnoreCriminal.md)
- [IgnoreCrimesInRadiusWithTagsForDuration](IgnoreCrimesInRadiusWithTagsForDuration.md)

### Links

- [BG3 Search Engine](https://bg3.norbyte.dev/search?q=type%3Aosiris+IgnoreCrimeInRadiusWithTags)
- [BG3 Modding Wiki](https://docs.baldursgate3.game/index.php?title=IgnoreCrimeInRadiusWithTags)
- [Source](https://docs.baldursgate3.game/index.php?title=IgnoreCrimeInRadiusWithTags)
