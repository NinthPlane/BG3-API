### Description

Sent when a disturbance/crime has been resolved: either it timed out, or it has been handled/addressed successfully.

Parameters:

- `_CrimeID`: the disturbance/crime’s ID
- `_Victim`: the victim of the disturbance/crime
- `_Criminal1` .. `_Criminal4`: the criminals of the disturbance/crime. Some can be `NULL`.

### Full Definitions

`event OnCrimeResolved((INTEGER)_CrimeID, (CHARACTER)_Victim, (CHARACTER)_Criminal1, (CHARACTER)_Criminal2, (CHARACTER)_Criminal3, (CHARACTER)_Criminal4)`

### Example(s)

```
IF
OnCrimeResolved(_CrimeID, _, _, _, _, _)
AND
DB_WeaponUnsheathedState(_Npc,_CrimeID,_)
THEN
PROC_CRIME_RestoreWeaponUnsheathed(_Npc, _CrimeID);
```

### See Also

- [OnCrimeRemoved](OnCrimeRemoved.md)

### Links

- [BG3 Search Engine](https://bg3.norbyte.dev/search?q=type%3Aosiris+OnCrimeResolved)
- [BG3 Modding Wiki](https://docs.baldursgate3.game/index.php?title=OnCrimeResolved)
- [Source](https://docs.baldursgate3.game/index.php?title=OnCrimeResolved)
