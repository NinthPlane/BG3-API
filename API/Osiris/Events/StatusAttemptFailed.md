### Description

Thrown when a `_Status` was being applied to a game object, but the status application failed.

- `_Object`: The character on which the status is attempted.
- `_Status`: The attempted status.
- `_Causee`: The character or item originally responsible for attempting this status, if available; `NULL` otherwise.
- `_StoryActionID`: the story action ID of the operation that caused the status to be applied. It will be the name that will appear on [StatusAttempt](StatusAttempt.md) for the same action.

### Further Information

- Reasons a status application can fail to apply are
  - The character is dead and the status is blocked for dead characters
  - The status was not force-applied, the status has `IsInvulnerable` in its `StatusPropertyFlags`, and the target is already invulnerable
  - The status was not force-applied, and the target is immune specifically to this status or its status group (as defined in its Character/Object stats).
- If the status-specific apply checks, as specified in the `OnApplyConditions` in stats, fail, then this event will **NOT** be thrown. Instead, you will get a [StatusApplied](StatusApplied.md) event immediately followed by a [StatusRemoved](StatusRemoved.md) event.

### Full Definitions

`event StatusAttemptFailed((GUIDSTRING)_Object, (STRING)_Status, (GUIDSTRING)_Causee, (INTEGER)_StoryActionID)`

### Example(s)

```
IF
StatusAttemptFailed(_DarkUrge, "SLAYER_PLAYER", _, _)
AND
DB_ORI_DarkUrge((CHARACTER)_DarkUrge)
AND
HasAppliedStatus(_DarkUrge, "SLAYER_PLAYER_10", 0)
AND
HasAppliedStatus(_DarkUrge, "SLAYER_PLAYER", 0)
THEN
ClearFlag((FLAG)_State_SlayerForm, _DarkUrge, 0);
```

### See Also

- [ApplyStatus](../Calls/ApplyStatus.md)
- [RemoveStatus](../Calls/RemoveStatus.md)
- [StatusApplied](StatusApplied.md)
- [StatusAttempt](StatusAttempt.md)
- [StatusRemoved](StatusRemoved.md)
- [HasActiveStatus](../Queries/HasActiveStatus.md)

### Links

- [BG3 Search Engine](https://bg3.norbyte.dev/search?q=type%3Aosiris+StatusAttemptFailed)
- [BG3 Modding Wiki](https://docs.baldursgate3.game/index.php?title=StatusAttemptFailed)
- [Source](https://docs.baldursgate3.game/index.php?title=StatusAttemptFailed)
