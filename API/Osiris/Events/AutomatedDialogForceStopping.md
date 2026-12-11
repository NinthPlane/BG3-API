
### Full Definitions

`event AutomatedDialogForceStopping((DIALOGRESOURCE)_Dialog, (INTEGER)_InstanceID)`

### Example(s)

```
IF
AutomatedDialogForceStopping(WYR_RaphaelTango_AD_RaphaelAttacked_0e567b14-9d59-8923-50d5-568700569a76, _)
AND
DB_WYR_RaphaelTango_RaphaelHandlingAssault(1)
THEN
PROC_WYR_RaphaelTango_RaphaelHandledAssault();
```
[Source](https://bg3.norbyte.dev/search?iid=Script.GustavDev.Act3_WYR_RaphaelTango)

### Links

- [BG3 Search Engine](https://bg3.norbyte.dev/search?q=type%3Aosiris+AutomatedDialogForceStopping)
