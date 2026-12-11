
### Full Definitions

`event AutomatedDialogRequestFailed((DIALOGRESOURCE)_Dialog, (INTEGER)_InstanceID)`

### Example(s)

```
IF
AutomatedDialogRequestFailed((DIALOGRESOURCE)SHA_Crypt_AD_MagicSkull_49a95b57-79dc-1816-916c-5b2cdbc64aec, _)
AND
DB_LoopEffect((ITEM)S_SHA_MagicSkullHelper_8d933f1b-d79a-460d-ba90-c4894b9d709c, _, "SHA_MagicSkull_MagicMouth", _, _, _, _)
THEN
PROC_StopLoopEffect((ITEM)S_SHA_MagicSkullHelper_8d933f1b-d79a-460d-ba90-c4894b9d709c, "SHA_MagicSkull_MagicMouth");
```
[Source](https://bg3.norbyte.dev/search?iid=Script.GustavDev.Act2_SHA_Mausoleum)

### Links

- [BG3 Search Engine](https://bg3.norbyte.dev/search?q=type%3Aosiris+AutomatedDialogRequestFailed)
