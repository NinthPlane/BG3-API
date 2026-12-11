
### Full Definitions

`event AutomatedDialogEnded((DIALOGRESOURCE)_Dialog, (INTEGER)_InstanceID)`

### Example(s)

```
IF
AutomatedDialogEnded((DIALOGRESOURCE)LOW_SteelWatchFoundry_AD_BrainJarCallout_85e4cd21-15af-9b06-e276-01b0eff03f25, _)
THEN
TimerLaunch("LOW_SteelWatchFoundry_BrainADTime01", 1000);
```
[Source](https://bg3.norbyte.dev/search?iid=Script.GustavDev.Act3b_LOW_SteelWatchFoundry_ControlCentreLevel)

### Links

- [BG3 Search Engine](https://bg3.norbyte.dev/search?q=type%3Aosiris+AutomatedDialogEnded)
