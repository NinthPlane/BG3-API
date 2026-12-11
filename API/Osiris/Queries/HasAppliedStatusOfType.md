### Description

Returns whether `_Target` has any status in a `StatusType` table. `_Target` may or may not yet actually be under its influence, and the status application may still fail.

- `_Target` can be a `CHARACTER` or `ITEM`.
- `_StatusType` is the name of the `StatusData` table in the stats editor, without the prefix. Check the Further Information section to check the available names.
- `_Bool`: `0` if `_Target` has no applied status of `_StatusType`, `1` if it has.

### Further Information

In general, the recommendation is not to [HasAppliedStatus](HasAppliedStatus.md) variants and, instead, use [HasActiveStatus](HasActiveStatus.md) queries, like [HasActiveStatus](HasActiveStatus.md) or [HasActiveStatusWithGroup](HasActiveStatusWithGroup.md).

Right now, the current status data tables you can use for `_StatusType` parameter are:

- BOOST
- HEAL
- FEAR
- POLYMORPHED
- KNOCKED\_DOWN
- INCAPACITATED
- INVISIBLE
- DEACTIVATED
- EFFECT
- SNEAKING
- DOWNED

Executing this call will remove any status applied to that character that is inside any table with that suffix, whatever the mod is storing the table.

You can get the type of a status through Osiris using [GetStatusType](GetStatusType.md).

### Full Definitions

`query HasAppliedStatusOfType((GUIDSTRING)_Target, (STRING)_StatusType, [out](INTEGER)_Bool)`

### Example(s)

```
IF
StatusRemoved(_Object, _PolymorphStatus,_, _)
AND
DB_Is_Polymorphed(_Object)
AND
GetStatusType(_PolymorphStatus,"POLYMORPHED")
AND
HasAppliedStatusOfType(_Object,"POLYMORPHED",0)
THEN
NOT DB_Is_Polymorphed(_Object);
```

### See Also

- [ApplyStatus](../Calls/ApplyStatus.md)
- [GetStatusType](GetStatusType.md)
- [HasAppliedStatus](HasAppliedStatus.md)
- [HasAppliedStatusWithGroup](HasAppliedStatusWithGroup.md)
- [HasActiveStatus](HasActiveStatus.md)
- [RemoveHarmfulStatuses](../Calls/RemoveHarmfulStatuses.md)
- [StatusAttempt](../Events/StatusAttempt.md)
- [StatusAttemptFailed](../Events/StatusAttemptFailed.md)
- [StatusApplied](../Events/StatusApplied.md)
- [StatusRemoved](../Events/StatusRemoved.md)

### Links

- [BG3 Search Engine](https://bg3.norbyte.dev/search?q=type%3Aosiris+HasAppliedStatusOfType)
- [BG3 Modding Wiki](https://docs.baldursgate3.game/index.php?title=HasAppliedStatusOfType)
- [Source](https://docs.baldursgate3.game/index.php?title=HasAppliedStatusOfType)
