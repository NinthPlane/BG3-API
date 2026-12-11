
### Full Definitions

`query CrimeGetInterrogationDialog((INTEGER)_CrimeID, (CHARACTER)_Interrogator, [out](DIALOGRESOURCE)_InterrogationDialog)`

### Example(s)

```
PROC
PROC_SceneManager_HandleInvestigation((INTEGER)_CrimeID,(CHARACTER)_NPC)
AND
CrimeGetCriminals(_CrimeID,_Criminal1,_Criminal2,_Criminal3,_Criminal4)
AND
CharacterGetCrimeRegion(_NPC,_Region)
AND
CrimeGetInterrogationDialog(_CrimeID,_NPC,_Dialog)
AND
CrimeGetLeadInvestigator(_CrimeID,_Lead)
AND
QRY_GetGuidsEqual(_NPC,_Lead)
AND
DB_QRYRTN_GetGuidsEqual(_Primary)
THEN
DB_SceneManager_DisturbanceReaction(_NPC,_Region,_CrimeID,"INVESTIGATION",_Dialog,_Criminal1,_Criminal2,_Criminal3,_Criminal4,_Primary);
```
[Source](https://bg3.norbyte.dev/search?iid=Script.Shared.GLO_GenericSceneManager)

### Links

- [BG3 Search Engine](https://bg3.norbyte.dev/search?q=type%3Aosiris+CrimeGetInterrogationDialog)
