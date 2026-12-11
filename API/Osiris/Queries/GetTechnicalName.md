
### Full Definitions

`query GetTechnicalName((GUIDSTRING)_Target, [out](STRING)_TechnicalName)`

### Example(s)

```
IF
StatusRemoved(_Duergar, "KNOCKED_OUT_TEMPORARILY", _,_)
AND
DB_BUGFIX_GUSX_8227_DuergarReKnockOut((CHARACTER)_Duergar)
AND
GetTechnicalName(_Duergar, _Name)
AND
Concatenate("GUSX-8227_", _Name, _Result)
THEN
NOT DB_BUGFIX_GUSX_8227_DuergarReKnockOut((CHARACTER)_Duergar);
ApplyStatus(_Duergar, "KNOCKED_OUT", -1.0, 1);
DB_BUGFIX_Marker(_Result);
```
[Source](https://bg3.norbyte.dev/search?iid=Script.GustavDev.BG3_Act1_SavegamePatches)

### Links

- [BG3 Search Engine](https://bg3.norbyte.dev/search?q=type%3Aosiris+GetTechnicalName)
