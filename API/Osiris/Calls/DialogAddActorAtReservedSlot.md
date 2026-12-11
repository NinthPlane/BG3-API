
### Full Definitions

`call DialogAddActorAtReservedSlot((INTEGER)_InstanceID, (GUIDSTRING)_Actor, (INTEGER)_Force, (INTEGER)_Peanut, (INTEGER)_ConsiderSpeakerGroups)`

### Example(s)

```
PROC
PROC_EPI_Epilogue_AddAllNPCsAndAvatarsToDialog((DIALOGRESOURCE)_Dialog, (INTEGER)_ID, (CHARACTER)_Player)
AND
DB_Downed(_Speaker)
AND
DB_Players(_Speaker)
AND
NOT DB_DialogEnding(_,_ID)
AND
QRY_DownedSpeakerIsAvailable((GUIDSTRING)_Speaker, 1)
AND
DB_DialogRequestCache_DialogInstance(_Dialog,_ID)
AND
QRY_PrepForInteractiveDialog_IfInteractive(_Dialog,_ID,_Speaker)
THEN
DialogAddActorAtReservedSlot(_ID,_Speaker,1,0,1);
PROC_DialogRequestCache_MakeSpeakerLists_Evaluate(_Dialog,_ID,_Speaker);
```
[Source](https://bg3.norbyte.dev/search?iid=Script.GustavDev.Act3c_EPI_MainEpilogue)

### Links

- [BG3 Search Engine](https://bg3.norbyte.dev/search?q=type%3Aosiris+DialogAddActorAtReservedSlot)
