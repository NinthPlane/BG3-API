### Description

Once the dialog instance `_InstanceID` ends, teleport all parties to `_Level`.

### Further Information

Check call [TeleportPartiesToLevelWithMovie](TeleportPartiesToLevelWithMovie.md) for more information.

### Full Definitions

`call DialogSetTeleportPartyToLevelOnEnded((INTEGER)_InstanceID, (STRING)_Level)`

### Example(s)

```
PROC
PROC_StartDialog_AddExtraSpeakers((DIALOGRESOURCE)_TUT_Helm_Transponder, (INTEGER)_ID)
THEN
DialogSetTeleportPartyToLevelOnEnded(_ID, "WLD_Main_A");
```

### See Also

- [TeleportPartiesWithMovie](TeleportPartiesWithMovie.md)
- [TeleportPartiesToLevelWithMovie](TeleportPartiesToLevelWithMovie.md)
- [TeleportTo](TeleportTo.md)
- [Teleported](../Events/Teleported.md)

### Links

- [BG3 Search Engine](https://bg3.norbyte.dev/search?q=type%3Aosiris+DialogSetTeleportPartyToLevelOnEnded)
- [BG3 Modding Wiki](https://docs.baldursgate3.game/index.php?title=DialogSetTeleportPartyToLevelOnEnded)
- [Source](https://docs.baldursgate3.game/index.php?title=DialogSetTeleportPartyToLevelOnEnded)
