### Description

Return the Nth criminal of a crime.

Parameters:

- `_CrimeID`: the disturbance/crime’s ID
- `_CriminalIndex`: the index of the criminal to get, 1-based
- `_Criminal`: the Nth criminal of that disturbance/crime

### Further Information

If `_CriminalIndex` is <= 0 or > the number of criminals, the query fails. It will never return `NULL`.

### Full Definitions

`query CrimeGetCriminal((INTEGER)_CrimeID, (INTEGER)_CriminalIndex, [out](CHARACTER)_Criminal)`

### See Also

- [CrimeAddCriminal](CrimeAddCriminal.md)
- [CrimeGetCriminalsCount](CrimeGetCriminalsCount.md)
- [CrimeGetCriminals](CrimeGetCriminals.md)
- [OnCrimeMergedWith](../Events/OnCrimeMergedWith.md)

### Links

- [BG3 Search Engine](https://bg3.norbyte.dev/search?q=type%3Aosiris+CrimeGetCriminal)
- [BG3 Modding Wiki](https://docs.baldursgate3.game/index.php?title=CrimeGetCriminal)
- [Source](https://docs.baldursgate3.game/index.php?title=CrimeGetCriminal)
