### Description

Sent when a new criminal gets added to an existing disturbance/crime.

Parameters:

- `_CrimeID`: the disturbance/crime’s ID
- `_Criminal`: the added crminal

### Further Information

This can either happen because two disturbances/crimes merged, or because a new criminal was explicitly added.

### Full Definitions

`event OnCriminalMergedWithCrime((INTEGER)_CrimeID, (CHARACTER)_Criminal)`

### Example(s)

```
IF
OnCriminalMergedWithCrime(_CrimeID,_Criminal)
AND
DB_PlayerTrespassing(_,_CrimeID,_Trigger)
AND
NOT DB_PlayerTrespassing(_Criminal,_CrimeID,_Trigger)
THEN
DB_PlayerTrespassing(_Criminal,_CrimeID,_Trigger);
```

### See Also

- [OnCrimeMergedWith](OnCrimeMergedWith.md)
- [CrimeAddCriminal](../Queries/CrimeAddCriminal.md)

### Links

- [BG3 Search Engine](https://bg3.norbyte.dev/search?q=type%3Aosiris+OnCriminalMergedWithCrime)
- [BG3 Modding Wiki](https://docs.baldursgate3.game/index.php?title=OnCriminalMergedWithCrime)
- [Source](https://docs.baldursgate3.game/index.php?title=OnCriminalMergedWithCrime)
