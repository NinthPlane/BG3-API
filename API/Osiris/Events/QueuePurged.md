### Description

Triggers after an Osiris queue is getting purged.

### Full Definitions

`event QueuePurged((GUIDSTRING)_Object)`

### Example(s)

```
IF
QueuePurged((CHARACTER)_Character)
AND
DB_DEN_WaitingAtGate(_Character)
AND
TriggerGetRandomPosition(_OutsideLeaveArea, _X, _Y, _Z)
THEN
NOT DB_DEN_WaitingAtGate(_Character);
PROC_CharacterMoveToPosition(_Character, _X, _Y, _Z, "Run", "DEN_NPC_OutsideDen");
```

### See Also

- [PurgeOsirisQueue](../Calls/PurgeOsirisQueue.md)

### Links

- [BG3 Search Engine](https://bg3.norbyte.dev/search?q=type%3Aosiris+QueuePurged)
- [BG3 Modding Wiki](https://docs.baldursgate3.game/index.php?title=QueuePurged)
- [Source](https://docs.baldursgate3.game/index.php?title=QueuePurged)
