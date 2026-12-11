### Description

Removes an `_Actor` (character or item) from a dialog while dialog is active.

### Full Definitions

`query DialogRemoveActorFromDialog((INTEGER)_InstanceID, (GUIDSTRING)_Actor, [out](INTEGER)_Success)`

### Example(s)

```
IF
FlagSet(_Event_KethericLeave, NULL_00000000-0000-0000-0000-000000000000, _ID)
AND
DialogRemoveActorFromDialog(_ID, (CHARACTER)_Ketheric, _)
THEN
PROC_CharacterMoveTo((CHARACTER)_Ketheric, _RoofIntermediatePoint, "Walk", "LeaveExecutionToRoof");
```

### Links

- [BG3 Search Engine](https://bg3.norbyte.dev/search?q=type%3Aosiris+DialogRemoveActorFromDialog)
- [BG3 Modding Wiki](https://docs.baldursgate3.game/index.php?title=DialogRemoveActorFromDialog)
- [Source](https://docs.baldursgate3.game/index.php?title=DialogRemoveActorFromDialog)
