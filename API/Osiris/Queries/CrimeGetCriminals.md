### Description

Obtain all the criminals of a particular disturbance/crime.

Parameters:

- `_CrimeID`: the disturbance/crime’s ID
- `_Criminal1` .. `_Criminal4`: the criminals of the disturbance/crime; except for `_Criminal1`, they can be `NULL`

### Further Information

Criminals can be players or NPC (but if they can be NPCs, ensure the reaction never results in starting an interactive dialog with the criminal).

### Full Definitions

`query CrimeGetCriminals((INTEGER)_CrimeID, [out](CHARACTER)_Criminal1, [out](CHARACTER)_Criminal2, [out](CHARACTER)_Criminal3, [out](CHARACTER)_Criminal4)`

### See Also

- [CrimeAddCriminal](CrimeAddCriminal.md)
- [CrimeGetCriminal](CrimeGetCriminal.md)
- [CrimeGetCriminalsCount](CrimeGetCriminalsCount.md)
- [OnCrimeMergedWith](../Events/OnCrimeMergedWith.md)

### Links

- [BG3 Search Engine](https://bg3.norbyte.dev/search?q=type%3Aosiris+CrimeGetCriminals)
- [BG3 Modding Wiki](https://docs.baldursgate3.game/index.php?title=CrimeGetCriminals)
- [Source](https://docs.baldursgate3.game/index.php?title=CrimeGetCriminals)
