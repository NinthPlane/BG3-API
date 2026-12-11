### Description

Remove the status with the name `_Status` to `_Target`, caused by `_Cause`.

- `_Target` can be a `CHARACTER` or `ITEM`.
- `_Status` is a string from any `StatusData` table in the Stats editor.
- `_Cause` specifies the object, either a `CHARACTER` or `ITEM`, that the game should consider as the cause of this status removal. This is mainly useful for scripted skill applications where you want `_Target` to react as if `_Cause` removed this status.
  - You can pass `NULL_00000000-0000-0000-0000-000000000000` if there is no specific cause.

### Further Information

- The overload without the `_Cause` will default that parameter to `NULL_00000000-0000-0000-0000-000000000000`.
- After using this call in a character with the `_Status`, [StatusRemoved](../Events/StatusRemoved.md) will be thrown once the status is properly removed from `_Target.`
- If you want to remove generic statuses like Invisibility, you should use [RemoveStatusesWithGroup](RemoveStatusesWithGroup.md).

### Full Definitions

`call RemoveStatus((GUIDSTRING)_Target, (STRING)_Status, (GUIDSTRING)_Cause)`

`call RemoveStatus((GUIDSTRING)_Target, (STRING)_Status)`

### Example(s)

```
IF
FlagCleared((FLAG)_Event_AlfiraPerformance, _, _)
THEN
RemoveStatus(_DEN_Bard, "PERFORM_POSITIVE", NULL_00000000-0000-0000-0000-000000000000);
RemoveStatus(_DEN_Bard, "PERFORM_POSITIVE_THEPOWER", NULL_00000000-0000-0000-0000-000000000000);
```

### See Also

- [ApplyStatus](ApplyStatus.md)
- [RemoveHarmfulStatuses](RemoveHarmfulStatuses.md)
- [StatusApplied](../Events/StatusApplied.md)
- [StatusAttempt](../Events/StatusAttempt.md)
- [StatusAttemptFailed](../Events/StatusAttemptFailed.md)
- [StatusRemoved](../Events/StatusRemoved.md)
- [HasActiveStatus](../Queries/HasActiveStatus.md)

### Links

- [BG3 Search Engine](https://bg3.norbyte.dev/search?q=type%3Aosiris+RemoveStatus)
- [BG3 Modding Wiki](https://docs.baldursgate3.game/index.php?title=RemoveStatus)
- [Source](https://docs.baldursgate3.game/index.php?title=RemoveStatus)
