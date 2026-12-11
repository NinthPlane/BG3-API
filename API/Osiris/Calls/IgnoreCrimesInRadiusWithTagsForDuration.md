### Description

Using this call makes characters in `_Radius` ignore all disturbances committed by `_Criminal` for a `_Duration`. An `_OptionalTagExpression`can be added to limit this ignoring to characters that possess a certain tag.

### Full Definitions

`call IgnoreCrimesInRadiusWithTagsForDuration((CHARACTER)_Criminal, (REAL)_Radius, (STRING)_OptionalTagExpression, (INTEGER)_Duration)`

### Example(s)

```
PROC
PROC_CrimeBribedGuards((GUIDSTRING)_NPC,(GUIDSTRING)_Player)
THEN
CrimeIgnoreAllCrimesForCriminal(_Player,_NPC,300000);
IgnoreCrimesInRadiusWithTagsForDuration((CHARACTER)_Player,20.0,"_GUARD",300000);
```

### See Also

- [CrimeIgnoreCriminal](../Queries/CrimeIgnoreCriminal.md)
- [IgnoreCrimeInRadiusWithTags](IgnoreCrimeInRadiusWithTags.md)

### Links

- [BG3 Search Engine](https://bg3.norbyte.dev/search?q=type%3Aosiris+IgnoreCrimesInRadiusWithTagsForDuration)
- [BG3 Modding Wiki](https://docs.baldursgate3.game/index.php?title=IgnoreCrimesInRadiusWithTagsForDuration)
- [Source](https://docs.baldursgate3.game/index.php?title=IgnoreCrimesInRadiusWithTagsForDuration)
