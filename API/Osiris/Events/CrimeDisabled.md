
### Full Definitions

`event CrimeDisabled((CHARACTER)_Character, (STRING)_Crime)`

### Example(s)

```
IF
CrimeDisabled(_Char,_Crime)
AND
_Crime != ""
THEN
PROC_CharacterDisableCrime(_Char,_Crime);
```
[Source](https://bg3.norbyte.dev/search?iid=Script.Shared._CRIME_CrimeTriggers)

### Links

- [BG3 Search Engine](https://bg3.norbyte.dev/search?q=type%3Aosiris+CrimeDisabled)
