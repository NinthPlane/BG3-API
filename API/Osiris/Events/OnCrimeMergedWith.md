### Description

Sent when one disturbance/crime gets merged with another one.

Parameters:

- `_OldCrimeID`: the crime into which the other crime got merged.
- `_NewCrimeID`: the crime that got merged into the other one

### Further Information

- Afterwards, `_NewCrimeID` no longer exists.
- When merging, the criminals and evidence from `_NewCrimeID` are added to `_OldCrimeID`
- Crime can only merge if their combined number of criminals (after removing duplicates) does not exceed four, and if their merge conditions are fulfilled.
- Often used to update databases with information about a particular crime, so they refer to the newly merged crime.

### Full Definitions

`event OnCrimeMergedWith((INTEGER)_OldCrimeID, (INTEGER)_NewCrimeID)`

### Example(s)

```
IF
OnCrimeMergedWith(_Old,_New)
AND
DB_Crime_PlayerAttacked(_Old,_Player,_NPC)
THEN
NOT DB_Crime_PlayerAttacked(_Old,_Player,_NPC);
DB_Crime_PlayerAttacked(_New,_Player,_NPC);
```

### See Also

- [OnCriminalMergedWithCrime](OnCriminalMergedWithCrime.md)

### Links

- [BG3 Search Engine](https://bg3.norbyte.dev/search?q=type%3Aosiris+OnCrimeMergedWith)
- [BG3 Modding Wiki](https://docs.baldursgate3.game/index.php?title=OnCrimeMergedWith)
- [Source](https://docs.baldursgate3.game/index.php?title=OnCrimeMergedWith)
