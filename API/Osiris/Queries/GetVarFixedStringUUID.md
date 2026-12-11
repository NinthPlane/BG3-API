
### Full Definitions

`query GetVarFixedStringUUID((GUIDSTRING)_Source, (STRING)_VarName, [out](GUIDSTRING)_VarValue)`

### Example(s)

```
IF
DualEntityEvent(_Player,_Item,"GEN_StartItemDialog")
AND
DB_PartyMembers((CHARACTER)_Player)
AND
NOT DB_Dialogs(_Item,_)
AND
NOT DB_Is_InCombat(_Player,_)
AND
GetVarFixedStringUUID(_Item,"Cnst.ItemDialogue.ItemDialog",_Dialog)
THEN
PROC_ProcessUseItemWithDialog(_Player,(ITEM)_Item,(DIALOGRESOURCE)_Dialog);
```
[Source](https://bg3.norbyte.dev/search?iid=Script.Shared.__PROC)

### Links

- [BG3 Search Engine](https://bg3.norbyte.dev/search?q=type%3Aosiris+GetVarFixedStringUUID)
