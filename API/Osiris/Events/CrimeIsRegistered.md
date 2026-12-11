
### Full Definitions

`event CrimeIsRegistered((CHARACTER)_Victim, (STRING)_CrimeType, (INTEGER)_CrimeID, (GUIDSTRING)_Evidence, (CHARACTER)_Criminal1, (CHARACTER)_Criminal2, (CHARACTER)_Criminal3, (CHARACTER)_Criminal4)`

### Example(s)

```
IF
CrimeIsRegistered(_,"EnemyOfAbsolute",_CrimeID,_,_Player,_,_,_)
THEN
DB_GLO_SteelWatch_EnemyOfAbsoluteCrimeEnabled(_Player,_CrimeID);
```
[Source](https://bg3.norbyte.dev/search?iid=Script.GustavDev.GLO_SteelWatch)

### Links

- [BG3 Search Engine](https://bg3.norbyte.dev/search?q=type%3Aosiris+CrimeIsRegistered)
