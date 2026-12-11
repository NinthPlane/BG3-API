
### Full Definitions

`call DEV_CrimeForceResolve((INTEGER)_CrimeID)`

### Example(s)

```
IF
LevelLoaded(_NewLevel)
AND
DB_LevelLoadedOnce(_NewLevel)
AND
NOT DB_GUS312057_CanClearCrimes(1)
AND
DB_GUS312057_Crime(_CrimeID)
AND
CrimeGetTension(_CrimeID,_)
THEN
DEV_CrimeForceResolve(_CrimeID);
NOT DB_GUS312057_Crime(_CrimeID);
```
[Source](https://bg3.norbyte.dev/search?iid=Script.Gustav.BG3_SavegamePatches)

### Links

- [BG3 Search Engine](https://bg3.norbyte.dev/search?q=type%3Aosiris+DEV_CrimeForceResolve)
