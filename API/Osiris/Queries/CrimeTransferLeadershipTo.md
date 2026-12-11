### Description

Makes another NPC the lead investigator of a disturbance/crime.

Parameters:

- `_OldLead`: the current lead investigator of the disturbance/crime
- `_CrimeID`: the disturbance/crime’s ID of which `_OldLead` is the current lead investigator
- `_NewLead`: the new lead investigator
- `_Bool`: `1` if the transfer was successful, `0` if not

### Further Information

This query will fail if

- `_OldLead` is not the current lead investigator of the disturbance/crime, or
- if `_NewLead`
  - is already handling another disturbance/crime (unless he’s just investigating/looking for suspects)
  - is not available for reacting to the disturbance/crime

### Full Definitions

`query CrimeTransferLeadershipTo((GUIDSTRING)_OldLead, (INTEGER)_CrimeID, (GUIDSTRING)_NewLead, [out](INTEGER)_Bool)`

### Example(s)

```
IF
FlagSet(_Arrest_Player, _NPC, _Inst) // flagType: Object
AND
DB_DialogNPCs(_Inst,_OldLead,1)
AND
NOT DB_Is_InCombat((CHARACTER)_NPC,_)
AND
NOT DB_PickedLeadToHelp(_,_Inst)
AND
GetHandlingCrimeID((CHARACTER)_OldLead,_CrimeID)
AND
CrimeTransferLeadershipTo((CHARACTER)_OldLead,_CrimeID,_NPC,1)
AND
GetVarObject(_OldLead,"Criminal1",_Criminal1)
AND
GetVarObject(_OldLead,"Criminal2",_Criminal2)
AND
GetVarObject(_OldLead,"Criminal3",_Criminal3)
AND
GetVarObject(_OldLead,"Criminal4",_Criminal4)
THEN
SetHasDialog(_OldLead,0);
DB_GuardCaller(_CrimeID,_OldLead,_NPC);
SetEntityEvent(_OldLead,"CRIME_Flee");
DB_PickedLeadToHelp(_NPC,_Inst);
PROC_CRIME_SetWeaponUnsheathed(_Npc,_CrimeID);
SetVarObject(_NPC,"Criminal1",_Criminal1);
SetVarObject(_NPC,"Criminal2",_Criminal2);
SetVarObject(_NPC,"Criminal3",_Criminal3);
SetVarObject(_NPC,"Criminal4",_Criminal4);
SetVarUUID(_NPC,"ArrestDialog",_GEB_Arrest);
SetEntityEvent(_NPC,"CRIME_Perform_Arrest");
```

### Links

- [BG3 Search Engine](https://bg3.norbyte.dev/search?q=type%3Aosiris+CrimeTransferLeadershipTo)
- [BG3 Modding Wiki](https://docs.baldursgate3.game/index.php?title=CrimeTransferLeadershipTo)
- [Source](https://docs.baldursgate3.game/index.php?title=CrimeTransferLeadershipTo)
