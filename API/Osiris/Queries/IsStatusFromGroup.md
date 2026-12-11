### Description

Check if the `_Status` belongs to `_StatusGroup`.

- `_Status` is a string from any `StatusData` table in the Stats editor.
- `_StatusGroup` is a string from `StatusGroup` column in any `StatusData` table in the Stats Editor.
- `_Bool`: 1 for true (the status belongs to the status group) and 0 to false.

### Full Definitions

`query IsStatusFromGroup((STRING)_StatusID, (STRING)_StatusGroup, [out](INTEGER)_Bool)`

### Example(s)

```
IF
StatusRemoved(_Object, _Status, _, _)
AND
DB_GLO_Mad(_Object)
AND
IsStatusFromGroup(_Status, "SG_Mad", 1)
AND
HasAppliedStatusWithGroup(_Object, "SG_Mad", 0)
THEN
NOT DB_GLO_Mad(_Object);
PROC_GLO_Mad_RestoreIndivRelation(_Object);
```

### See Also

- [ApplyStatus](../Calls/ApplyStatus.md)
- [RemoveStatus](../Calls/RemoveStatus.md)
- [RemoveStatusesWithGroup](../Calls/RemoveStatusesWithGroup.md)
- [HasActiveStatus](HasActiveStatus.md)
- [HasActiveStatusWithGroup](HasActiveStatusWithGroup.md)
- [HasAppliedStatusWithGroup](HasAppliedStatusWithGroup.md)
- [StatusApplied](../Events/StatusApplied.md)
- [StatusRemoved](../Events/StatusRemoved.md)

### Links

- [BG3 Search Engine](https://bg3.norbyte.dev/search?q=type%3Aosiris+IsStatusFromGroup)
- [BG3 Modding Wiki](https://docs.baldursgate3.game/index.php?title=IsStatusFromGroup)
- [Source](https://docs.baldursgate3.game/index.php?title=IsStatusFromGroup)
