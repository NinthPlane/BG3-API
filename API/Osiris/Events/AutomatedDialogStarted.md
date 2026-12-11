
### Full Definitions

`event AutomatedDialogStarted((DIALOGRESOURCE)_Dialog, (INTEGER)_InstanceID)`

### Example(s)

```
IF
AutomatedDialogStarted(SHA_Mausoleum_PAD_DisarmedPressurePlate_c0dd363b-0971-98b0-efd4-425595a22c41, _)
THEN
DB_OnlyOnce("SHA_MausoleumTrapPAD");
```
[Source](https://bg3.norbyte.dev/search?iid=Script.GustavDev.Act2_SHA_Mausoleum)

### Links

- [BG3 Search Engine](https://bg3.norbyte.dev/search?q=type%3Aosiris+AutomatedDialogStarted)
