
### Full Definitions

`query DialogAllowDeadSpeakers((DIALOGRESOURCE)_Dialog, [out](INTEGER)_AllowDeadSpeakers)`

### Example(s)

```
PROC
PROC_EPI_Epilogue_AddAllNPCsAndAvatarsToDialog((DIALOGRESOURCE)_Dialog, (INTEGER)_ID, (CHARACTER)_Player)
AND
DB_Avatars(_Avatar)
AND
_Player != _Avatar
AND
DB_Defeated(_Avatar)
AND
NOT DB_Downed(_Avatar)
AND
DialogAllowDeadSpeakers(_Dialog, 1)
THEN
PROC_DialogAddSpeakingActor(_ID,_Avatar, 1, 1);
```
[Source](https://bg3.norbyte.dev/search?iid=Script.GustavDev.Act3c_EPI_MainEpilogue)

### Links

- [BG3 Search Engine](https://bg3.norbyte.dev/search?q=type%3Aosiris+DialogAllowDeadSpeakers)
