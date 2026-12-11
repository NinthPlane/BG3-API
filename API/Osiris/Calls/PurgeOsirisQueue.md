### Description

This call will remove the currently executing **Osiris** task and all queued **Osiris** tasks for `_Character` instantly as if they had never been queued in the first place. If `_SendPurgedEvent` is `1`, then a [QueuePurged](../Events/QueuePurged.md) event will be sent after the queue has been purged (regardless of whether there were any active or queued tasks).

### Further Information

- If `_SendPurgedEvent` is not specified, it defaults to `1`.
- This will only purge tasks queued from Osiris. It has no effect on tasks started from behaviourScript nor Anubis.
- If you wish to immediately complete the queued actions instead of removing them, use [FlushOsirisQueue](FlushOsirisQueue.md) instead
- In general, do pass `1` to `_SendPurgeEvent`. If you don't, generic scripting systems that keep track of queued tasks will become out of sync.

### Full Definitions

`call PurgeOsirisQueue((CHARACTER)_Character, (INTEGER)_SendPurgedEvent)`

`call PurgeOsirisQueue((CHARACTER)_Character)`

### Example(s)

```
PROC
PROC_Assault_TrySetupChar((CHARACTER)_Char, (TRIGGER)_Trigger, (STRING)_Group)
AND
_Trigger != NULL_00000000-0000-0000-0000-000000000000
THEN
SetOnStage(_Char, 1);
PurgeOsirisQueue(_Char);
TeleportTo(_Char, _Trigger);
LookFromTrigger(_Char, _Trigger, 0);
RemoveHarmfulStatuses(_Char);
```

### See Also

- [QueuePurged](../Events/QueuePurged.md)
- [FlushOsirisQueue](FlushOsirisQueue.md)

### Links

- [BG3 Search Engine](https://bg3.norbyte.dev/search?q=type%3Aosiris+PurgeOsirisQueue)
- [BG3 Modding Wiki](https://docs.baldursgate3.game/index.php?title=PurgeOsirisQueue)
- [Source](https://docs.baldursgate3.game/index.php?title=PurgeOsirisQueue)
