
### Full Definitions

`query DialogGetNumberOfInvolvedNPCs((INTEGER)_InstanceID, [out](INTEGER)_NumberOfNPCs)`

### Example(s)

```
PROC
PROC_SaveNumActors((INTEGER)_Inst)
AND
DialogGetNumberOfInvolvedNPCs(_Inst,_NumNPCs)
AND
DialogGetNumberOfInvolvedPlayers(_Inst,_NumPlayers)
THEN
DB_DialogNumPlayers(_Inst,_NumPlayers);
DB_DialogNumNPCs(_Inst,_NumNPCs);
```
[Source](https://bg3.norbyte.dev/search?iid=Script.Shared.__AAA_FirstGoal)

### Links

- [BG3 Search Engine](https://bg3.norbyte.dev/search?q=type%3Aosiris+DialogGetNumberOfInvolvedNPCs)
