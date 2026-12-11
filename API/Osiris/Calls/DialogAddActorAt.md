
### Full Definitions

`call DialogAddActorAt((INTEGER)_InstanceID, (GUIDSTRING)_Actor, (INTEGER)_Index)`

### Example(s)

```
PROC
PROC_StartDialog_AddExtraSpeakers((DIALOGRESOURCE)CRE_Lance_Escape_3ed9f536-77d6-ec62-785a-b8ee10ec814d, (INTEGER)_Instance)
AND
DB_CRE_EscapeCinematic_GetPlayer1Peanuts(_Player, _Index)
THEN
PROC_ForceStopDialog(_Player);
DialogAddActorAt(_Instance, _Player, _Index);
PROC_DialogRequestCache_MakeSpeakerLists_Evaluate((DIALOGRESOURCE)CRE_Lance_Escape_3ed9f536-77d6-ec62-785a-b8ee10ec814d, _Instance, _Player);
```
[Source](https://bg3.norbyte.dev/search?iid=Script.GustavDev.Act1b_CRE_Lance)

### Links

- [BG3 Search Engine](https://bg3.norbyte.dev/search?q=type%3Aosiris+DialogAddActorAt)
