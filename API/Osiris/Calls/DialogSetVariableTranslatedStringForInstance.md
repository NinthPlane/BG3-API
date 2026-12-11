
### Full Definitions

`call DialogSetVariableTranslatedStringForInstance((INTEGER)_InstanceID, (STRING)_Variable, (STRING)_StringHandleValue, (STRING)_ReferenceStringValue)`

### Example(s)

```
PROC
PROC_PartyMemberKickFromPartyFlags_Update(_DialogID)
AND
NOT QRY_Hirelings_DialogHirelingNamesSetupDone(_DialogID)
AND
QRY_OnlyOnce_Reset("Hirelings_AvatarInDialog")
AND
DB_Avatars((CHARACTER)_Avatar)
AND
DB_DialogPlayers(_DialogID, _Avatar, _)
AND
QRY_OnlyOnce("Hirelings_AvatarInDialog")
AND
QRY_LoopCounter_Reset("Hirelings_CountHires",0)
AND
DB_Hirelings_Hired(_Hireling)
AND
NOT QRY_PreventMPDialogue(_Avatar,_Hireling)
AND
QRY_LoopCounter_GetCount("Hirelings_CountHires")
AND
DB_Singleton("Hirelings_CountHires",_I)
AND
DB_Hirelings_DialogFlagsVars(_I,_ControlledFlag,_ShowFlag,_DismissChoice,_CampFlag,_Variable)
AND
GetDisplayName(_Hireling,_DisplayName)
THEN
DialogSetVariableTranslatedStringForInstance(_DialogID, _Variable,_DisplayName, "");
DB_Hirelings_DialogVars(_DialogID, _I,_Hireling);
```
[Source](https://bg3.norbyte.dev/search?iid=Script.SharedDev.Hirelings)

### Links

- [BG3 Search Engine](https://bg3.norbyte.dev/search?q=type%3Aosiris+DialogSetVariableTranslatedStringForInstance)
