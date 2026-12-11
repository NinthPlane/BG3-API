### Description

This call is used to **resume** a **suspended** crime of `_CrimeID`**.** It needs to be provided with a new position `_X, _Y, _Z` and the investigation procedure can be restarted with a `_ForceInvestigation` parameter of value 1.

### Full Definitions

`call CrimeResumeWithPosition((INTEGER)_CrimeID, (REAL)_X, (REAL)_Y, (REAL)_Z, (INTEGER)_OnlyInvestigate)`

### Example(s)

```
PROC
PROC_CRIME_Guards_ResumeOriginalCrime((INTEGER)_CrimeID,(CHARACTER)_Caller,(CHARACTER)_Guard,(CHARACTER)_Criminal)
AND
IsInCombat(_Guard,0)
AND
GetPosition(_Guard,_GuardX,_GuardY,_GuardZ)
AND
DB_CRIME_ShapeshiftTracker_Known("CRIME_CallGuards",_Guard,_Criminal,_,_Known)
AND
DB_Negate(_Known,_ForceInvestigation)
THEN
CrimeIgnoreCrime(_CrimeID,_Caller);
CrimeResumeWithPosition(_CrimeID,_GuardX,_GuardY,_GuardZ,_ForceInvestigation);
DB_CRIME_Guards_ResumedCrime(_CrimeID,_Guard);
```

### See Also

- [CrimeIsSuspended](../Queries/CrimeIsSuspended.md)
- [CrimeSuspend](CrimeSuspend.md)

### Links

- [BG3 Search Engine](https://bg3.norbyte.dev/search?q=type%3Aosiris+CrimeResumeWithPosition)
- [BG3 Modding Wiki](https://docs.baldursgate3.game/index.php?title=CrimeResumeWithPosition)
- [Source](https://docs.baldursgate3.game/index.php?title=CrimeResumeWithPosition)
