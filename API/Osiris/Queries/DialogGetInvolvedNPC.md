
### Full Definitions

`query DialogGetInvolvedNPC((INTEGER)_InstanceID, (INTEGER)_Index, [out](GUIDSTRING)_NPC)`

### Example(s)

```
PROC
PROC_StartDialog_AddExtraSpeakers((DIALOGRESOURCE)SHA_Necromancer_Barricade_734cc4ae-3f54-6948-dde2-7227fc04ff4a, _ID)
AND
DialogGetInvolvedNPC(_ID, 1, _SpeakingGuard)
AND
DB_SHA_Necromancer_SkeletonGuards(_Guard)
AND
_Guard != _SpeakingGuard
AND
DB_InRegion(_Guard, (TRIGGER)S_SHA_Necromancer_BarricadeDialogTrigger_6e4cd388-254c-40b6-b07f-b1fe028c00fc)
THEN
PROC_DialogAddSpeakingActor(_ID, _Guard);
```
[Source](https://bg3.norbyte.dev/search?iid=Script.GustavDev.Act2_SHA_MeetingNecromancer)

### Links

- [BG3 Search Engine](https://bg3.norbyte.dev/search?q=type%3Aosiris+DialogGetInvolvedNPC)
