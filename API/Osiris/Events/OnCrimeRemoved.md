### Description

Sent when a non-continuous crime was registered, and then ended (e.g. timed out) before anyone reacted to it.

Parameters:

- `_CrimeID`: the disturbance/crime’s ID
- `_Victim`: the victim of the disturbance/crime
- `_Criminal1` .. `_Criminal4`: the criminals of the disturbance/crime. Some can be `NULL`.

### Full Definitions

`event OnCrimeRemoved((INTEGER)_CrimeID, (CHARACTER)_Victim, (CHARACTER)_Criminal1, (CHARACTER)_Criminal2, (CHARACTER)_Criminal3, (CHARACTER)_Criminal4)`

### Example(s)

```
IF
OnCrimeRemoved(_CrimeID, _, _, _, _, _)
THEN
PROC_CRIME_Finished(_CrimeID);
```

### See Also

- [OnCrimeResolved](OnCrimeResolved.md)

### Links

- [BG3 Search Engine](https://bg3.norbyte.dev/search?q=type%3Aosiris+OnCrimeRemoved)
- [BG3 Modding Wiki](https://docs.baldursgate3.game/index.php?title=OnCrimeRemoved)
- [Source](https://docs.baldursgate3.game/index.php?title=OnCrimeRemoved)
