### Description

Removes all "harmful" statuses from `_Target`. Harmful statuses are those that have the "initiate combat" status flag.

### Full Definitions

`call RemoveHarmfulStatuses((GUIDSTRING)_Target)`

### Example(s)

```
IF
ReposeAdded((CHARACTER)_BarracksGuard, (ITEM)_BarracksBed)
AND
DB_WYR_WyrmRock_SleepingBarrackGuards(_BarracksGuard, _BarracksBed)
THEN
ApplyStatus(_BarracksGuard, "SLEEPING", -1.0, 1, _BarracksBed);
```

### See Also

- [ApplyStatus](ApplyStatus.md)
- [RemoveStatus](RemoveStatus.md)
- [StatusApplied](../Events/StatusApplied.md)
- [StatusAttempt](../Events/StatusAttempt.md)
- [StatusAttemptFailed](../Events/StatusAttemptFailed.md)
- [StatusRemoved](../Events/StatusRemoved.md)
- [HasActiveStatus](../Queries/HasActiveStatus.md)

### Links

- [BG3 Search Engine](https://bg3.norbyte.dev/search?q=type%3Aosiris+RemoveHarmfulStatuses)
- [BG3 Modding Wiki](https://docs.baldursgate3.game/index.php?title=RemoveHarmfulStatuses)
- [Source](https://docs.baldursgate3.game/index.php?title=RemoveHarmfulStatuses)
