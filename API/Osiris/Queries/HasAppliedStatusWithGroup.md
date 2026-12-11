### Description

Returns whether `_Target` has any status part of `_StatusGroup`. `_Target` may or may not yet actually be under its influence, and the status application may still fail.

- `_Target` can be a `CHARACTER` or `ITEM`.
- `_StatusGroup` is a string from `StatusGroup` column in any `StatusData` table in the Stats Editor.
- `_Bool`: `0` if `_Target` has no applied status of `_StatusGroup`, `1` if it has.

### Further Information

In virtually all cases, use [HasActiveStatusWithGroup](HasActiveStatusWithGroup.md) instead. The main purpose of this query is for crime reactions, and is only needed due to frame delays between code and Osiris.

### Full Definitions

`query HasAppliedStatusWithGroup((GUIDSTRING)_Target, (STRING)_StatusGroup, [out](INTEGER)_Bool)`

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
- [HasAppliedStatus](HasAppliedStatus.md)
- [HasActiveStatus](HasActiveStatus.md)
- [StatusAttempt](../Events/StatusAttempt.md)
- [StatusAttemptFailed](../Events/StatusAttemptFailed.md)
- [StatusApplied](../Events/StatusApplied.md)
- [StatusRemoved](../Events/StatusRemoved.md)

### Links

- [BG3 Search Engine](https://bg3.norbyte.dev/search?q=type%3Aosiris+HasAppliedStatusWithGroup)
- [BG3 Modding Wiki](https://docs.baldursgate3.game/index.php?title=HasAppliedStatusWithGroup)
- [Source](https://docs.baldursgate3.game/index.php?title=HasAppliedStatusWithGroup)
