
### Full Definitions

`event DialogEnded((DIALOGRESOURCE)_Dialog, (INTEGER)_InstanceID)`

### Example(s)

```
IF
DialogEnded(LOW_SteelWatchFoundry_FundangoTitanWarning_ddbc8732-7c9d-a8f6-9295-70d873f727d8, _)
THEN
SetFlag(LOW_SteelWatchFoundry_State_FundangoWaitingInBrainRoom_4db9b98c-8867-4cc3-8371-47dc227ab044);
ClearFlag((FLAG)LOW_SteelWatchFoundry_State_FundangoFollower_a3021d6d-9cc1-3545-54f3-53a35d44d89b);
```
[Source](https://bg3.norbyte.dev/search?iid=Script.GustavDev.Act3b_LOW_SteelWatchFoundry_ControlCentreLevel)

### Links

- [BG3 Search Engine](https://bg3.norbyte.dev/search?q=type%3Aosiris+DialogEnded)
