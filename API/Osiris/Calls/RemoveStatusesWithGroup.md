### Description

This call removes all status with the same `_StatusGroup` from `_Target`.

- `_Target` can be a `CHARACTER` or `ITEM`.
- `_StatusGroup` is a string from `StatusGroup` column in any `StatusData` table in the Stats Editor.
- `_Cause` specifies the object, either a `CHARACTER` or `ITEM`, that the game should consider as the cause of this status removal. This is mainly useful for scripted skill applications where you want `_Target` to react as if `_Cause` removed this status.
  - You can pass `NULL_00000000-0000-0000-0000-000000000000` if there is no specific cause.

### Further Information

- The overload without the `_Cause` will default that parameter to `NULL_00000000-0000-0000-0000-000000000000`.
- You can use this call to remove all similar status. For example, if you want to drop Invisibility from a character, you should use this call using `SG_Invisibility` instead of trying to call every single invisibility status in the game one by one.
  - To remove individual statuses, use [RemoveStatus](RemoveStatus.md) instead.

### Full Definitions

`call RemoveStatusesWithGroup((GUIDSTRING)_Target, (STRING)_StatusGroup, (GUIDSTRING)_Cause)`

`call RemoveStatusesWithGroup((GUIDSTRING)_Target, (STRING)_StatusGroup)`

### Example(s)

```
IF
CharacterPickpocketFailed(_Player,_NPC)
THEN
RemoveStatusesWithGroup(_Player,"SG_Invisible",_NPC);
```

### See Also

- [ApplyStatus](ApplyStatus.md)
- [RemoveStatus](RemoveStatus.md)
- [RemoveStatusesWithType](RemoveStatusesWithType.md)
- [HasActiveStatus](../Queries/HasActiveStatus.md)
- [RemoveHarmfulStatuses](RemoveHarmfulStatuses.md)
- [StatusAttempt](../Events/StatusAttempt.md)
- [StatusAttemptFailed](../Events/StatusAttemptFailed.md)
- [StatusApplied](../Events/StatusApplied.md)
- [StatusRemoved](../Events/StatusRemoved.md)

### Links

- [BG3 Search Engine](https://bg3.norbyte.dev/search?q=type%3Aosiris+RemoveStatusesWithGroup)
- [BG3 Modding Wiki](https://docs.baldursgate3.game/index.php?title=RemoveStatusesWithGroup)
- [Source](https://docs.baldursgate3.game/index.php?title=RemoveStatusesWithGroup)
