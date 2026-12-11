### Description

Return the `_DurationLeft` in seconds of the `_StatusID` in the selected `_Source` entity (ITEM or CHARACTER).

- `_Target` can be a `CHARACTER` or `ITEM`.
- `_Status` is a string from any `StatusData` table in the Stats editor.
- `_DurationLeft` is the duration in seconds. If `_StatusID`is not active, it will return 0.

### Full Definitions

`query GetStatusCurrentLifetime((GUIDSTRING)_Source, (STRING)_StatusID, [out](REAL)_DurationLeft)`

### Example(s)

```
PROC
PROC_GLO_Hardcore_SyncStatus((GUIDSTRING)_Target, (GUIDSTRING)_Origin, (STRING)_Status)
AND
HasAppliedStatus(_Origin, _Status, 1)
AND
GetStatusCurrentLifetime(_Origin, _Status, _Duration)
THEN
ApplyStatus(_Target, _Status, _Duration, 1, _Target);
```

### See Also

- [ApplyStatus](../Calls/ApplyStatus.md)
- [HasActiveStatus](HasActiveStatus.md)
- [StatusApplied](../Events/StatusApplied.md)
- [StatusAttempt](../Events/StatusAttempt.md)

### Links

- [BG3 Search Engine](https://bg3.norbyte.dev/search?q=type%3Aosiris+GetStatusCurrentLifetime)
- [BG3 Modding Wiki](https://docs.baldursgate3.game/index.php?title=GetStatusCurrentLifetime)
- [Source](https://docs.baldursgate3.game/index.php?title=GetStatusCurrentLifetime)
