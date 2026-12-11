### Description

Once the dialog instance `_InstanceID` ends, teleport all parties to `_Trigger`.

### Further Information

- The advantage of using this call over waiting for [DialogEnded](../Events/DialogEnded.md) and then calling [TeleportPartiesWithMovie](TeleportPartiesWithMovie.md) is that the cinematic will directly transition to the loading screen, instead of first briefly showing the game world again.

### Full Definitions

`call DialogSetTeleportPartyOnEnded((INTEGER)_InstanceID, (TRIGGER)_Trigger)`

### Example(s)

```
IF
DialogStarted((DIALOGRESOURCE)_TWN_Finale_LeavingAct, _InstanceID)
THEN
DialogSetTeleportPartyOnEnded(_InstanceID, (TRIGGER)_INT_ActTeleport);
```

### See Also

- [TeleportPartiesWithMovie](TeleportPartiesWithMovie.md)
- [TeleportPartiesToLevelWithMovie](TeleportPartiesToLevelWithMovie.md)
- [TeleportTo](TeleportTo.md)
- [Teleported](../Events/Teleported.md)

### Links

- [BG3 Search Engine](https://bg3.norbyte.dev/search?q=type%3Aosiris+DialogSetTeleportPartyOnEnded)
- [BG3 Modding Wiki](https://docs.baldursgate3.game/index.php?title=DialogSetTeleportPartyOnEnded)
- [Source](https://docs.baldursgate3.game/index.php?title=DialogSetTeleportPartyOnEnded)
