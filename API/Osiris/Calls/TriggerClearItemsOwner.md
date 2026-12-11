### Description

Clears current and original owner for all items inside of `_AreaTrigger`

### Further Information

Original owner is the owner of the item before it got stolen by the player.

### Full Definitions

`call TriggerClearItemsOwner((TRIGGER)_AreaTrigger)`

### Example(s)

```
PROC
PROC_WindmillMindflayerFollowup_Setup()
THEN
Transform(_WindmillMindflayerFollowup_Mother,_WindmillMindflayerFollowup_Mother_Headless,(SHAPESHIFTRULE)_DisguiseKeepName);
Transform(_WindmillMindflayerFollowup_Father,_WindmillMindflayerFollowup_Father_Headless,(SHAPESHIFTRULE)_DisguiseKeepName);
TriggerClearItemsOwner((TRIGGER)_WindmillMindflayerFollowup_OwnershipTrigger_01);
TriggerClearItemsOwner((TRIGGER)_WindmillMindflayerFollowup_OwnershipTrigger_02);
PROC_GlobalSetFlagAndCache((FLAG)_WindmillMindflayerFollowup_State_MindflayerInBG);
PROC_Children_RemoveNPC((CHARACTER)_WindmillMindflayerFollowup_Child);
DB_CombatReact_AD_OnEntered(_Windmill_MF,(DIALOGRESOURCE)_Windmill_AD_Mindflayer_Combat_02);
```

### See Also

- [TriggerSetItemsOwner](TriggerSetItemsOwner.md)

### Links

- [BG3 Search Engine](https://bg3.norbyte.dev/search?q=type%3Aosiris+TriggerClearItemsOwner)
- [BG3 Modding Wiki](https://docs.baldursgate3.game/index.php?title=TriggerClearItemsOwner)
- [Source](https://docs.baldursgate3.game/index.php?title=TriggerClearItemsOwner)
