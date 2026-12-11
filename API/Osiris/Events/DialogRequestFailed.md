
### Full Definitions

`event DialogRequestFailed((DIALOGRESOURCE)_Dialog, (INTEGER)_InstanceID)`

### Example(s)

```
IF
DialogRequestFailed((DIALOGRESOURCE)CAMP_Ravengard_c9e72a15-7691-102d-4f00-f20b7ab8ff95, _)
AND
DB_CAMP_Ravengard_MizoraResurrectsRavengardAfterIRNDestruction_LeadingPlayer(_Player)
THEN
PROC_CAMP_Ravengard_MizoraResurrectsRavengardAfterIRNDestruction_ReturnToPos();
```
[Source](https://bg3.norbyte.dev/search?iid=Script.GustavDev.Act3_OriginMoments_Wyll)

### Links

- [BG3 Search Engine](https://bg3.norbyte.dev/search?q=type%3Aosiris+DialogRequestFailed)
