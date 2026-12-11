### Description

An event that gets thrown when a disappear task is cancelled for any reason before it finishes.

- If the `_MovementID` for the task is set to `-1`, the event will not be thrown.

Disappear tasks are created by [DisappearOutOfSightTo](../Calls/DisappearOutOfSightTo.md) and are completed when the character reaches the target destination and is set off stage.

Parameters:

- `_Character`: The character upon which the disappear task was called
- `_MovementID`: An integer added to every disappear task.
  - Using the PROCs to create a disappear task always creates a valid `_MovementID` greater than `-1`
  - Leaving it undefined in [DisappearOutOfSightTo](../Calls/DisappearOutOfSightTo.md) defaults to setting it to `-1`

### Further Information

Common reasons for a disappear task to get cancelled:

- Character executing the task dies
- Character executing the task is attacked
- Character executing the task enters combat
- Movement stopped by Osiris through the [PurgeOsirisQueue](../Calls/PurgeOsirisQueue.md) call

In Osiris, the event is used to catch a cancelled disappear task such as from the systemic ways described above and resume it when the character is available again.

### Full Definitions

`event DisappearOutOfSightToCancelled((CHARACTER)_Character, (INTEGER)_MoveID)`

### Example(s)

```
INIT
DB_CancelledDisappearADReactions("LeaveTowardsBridge", 1000, (DIALOGRESOURCE)_CancelledAD_Ver1);
DB_CancelledDisappearADReactions("LeaveTowardsChapel", 1001, (DIALOGRESOURCE)_CancelledAD_Ver2);

KB
IF
DisappearOutOfSightToCancelled(_Character,_MovementID)
AND
DB_CancelledDisappearADReactions(_, _MovementID, _SelectedAD)
THEN
PROC_TryStartAD(_SelectedAD, _Character);
```

### See Also

- [DisappearOutOfSightTo](../Calls/DisappearOutOfSightTo.md)

### Links

- [BG3 Search Engine](https://bg3.norbyte.dev/search?q=type%3Aosiris+DisappearOutOfSightToCancelled)
- [BG3 Modding Wiki](https://docs.baldursgate3.game/index.php?title=DisappearOutOfSightToCancelled)
- [Source](https://docs.baldursgate3.game/index.php?title=DisappearOutOfSightToCancelled)
