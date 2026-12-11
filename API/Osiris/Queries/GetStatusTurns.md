### Description

Returns the remaining lifetime of a status with `_StatusID` on `_Source`, which can either be a character or an item.

### Full Definitions

`query GetStatusTurns((GUIDSTRING)_Source, (STRING)_StatusID, [out](INTEGER)_Turns)`

### Example(s)

```
PROC
PROC_JaheirasHouse_MakeStatusPermanent((STRING)_Status, (GUIDSTRING)_Orb)
AND
GetStatusTurns(_Orb, _Status, _Turns)
AND
_Turns != -1.0
THEN
RemoveStatus(_Orb, _Status);
ApplyStatus(_Orb, _Status, -1.0, 1);
```

### Links

- [BG3 Search Engine](https://bg3.norbyte.dev/search?q=type%3Aosiris+GetStatusTurns)
- [BG3 Modding Wiki](https://docs.baldursgate3.game/index.php?title=GetStatusTurns)
- [Source](https://docs.baldursgate3.game/index.php?title=GetStatusTurns)
