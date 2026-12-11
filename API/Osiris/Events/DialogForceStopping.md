
### Full Definitions

`event DialogForceStopping((DIALOGRESOURCE)_Dialog, (INTEGER)_InstanceID)`

### Example(s)

```
IF
DialogForceStopping((DIALOGRESOURCE)LOW_SteelWatchFoundry_Outcome_48c04ebf-a688-ab2c-da8d-e54d427a796f, _)
AND
NOT DB_GlobalFlag(LOW_SteelWatchFoundry_Event_GnomesLeave_0b336df5-be7f-4f09-92f7-ea3f14076593)
AND
NOT DB_GlobalFlag(LOW_SteelWatchFoundry_State_GainedGondianENDSupport_1bb09a8b-001d-4b43-9f39-ba89eb3aece9)
AND
NOT DB_GlobalFlag(LOW_SteelWatchFoundry_State_SidedWithGondians_60345f15-6632-482e-ac4f-8a1b77d7fc36)
AND
NOT DB_GlobalFlag(LOW_SteelWatchFoundry_Event_WulbrenCombat_b4d7b17e-3c19-3140-b91a-3eb0574e9f7d)
AND
NOT DB_GlobalFlag(LOW_SteelWatchFoundry_State_Outcome_WulbrenLeft_498c6f1b-871e-4c2a-9c23-a85df85cfe5c)
AND
NOT DB_GlobalFlag(LOW_SteelWatchFoundry_State_SidedWithWulbren_044a290e-2835-44a8-ac0e-0a59da02a316)
AND
NOT DB_GlobalFlag(LOW_SteelWatchFoundry_State_Outcome_MurderedGondians_22bc82fe-88f1-832f-14c0-cf3c937d0e83)
AND
NOT DB_GlobalFlag(LOW_SteelWatchFoundry_State_GainedIronhandENDSupport_a090a831-c695-4478-8d0d-84661deabb98)
AND
NOT DB_GlobalFlag(END_GatherYourAllies_State_WulbrenGaveIronhandSupport_dd929cfa-685e-41d6-8e04-be2f1a14da98)
THEN
PROC_LOW_SteelWatchFoundy_Outcome_AutoResolve();
```
[Source](https://bg3.norbyte.dev/search?iid=Script.GustavDev.Act3b_LOW_SteelWatchFoundry_ControlCentreLevel)

### Links

- [BG3 Search Engine](https://bg3.norbyte.dev/search?q=type%3Aosiris+DialogForceStopping)
