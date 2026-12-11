### Description

Returns the `_StatysType` from `_StatusID`.

- `_StatusID`: the name of the Status in any `StatusData` table.
- `_StatusType` is the name of the `StatusData` table in the stats editor, without the prefix. Check the Further Information section to check the available names.

### Further Information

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

### Full Definitions

`query GetStatusType((STRING)_StatusID, [out](STRING)_StatusType)`

### Example(s)

```
IF
StatusApplied(_Object, _PolymorphStatus,_, _)
AND
GetStatusType(_PolymorphStatus,"POLYMORPHED")
THEN
DB_Is_Polymorphed(_Object);
```

### See Also

- [ApplyStatus](../Calls/ApplyStatus.md)
- [RemoveStatusesWithType](../Calls/RemoveStatusesWithType.md)
- [HasActiveStatus](HasActiveStatus.md)
- [HasAppliedStatusOfType](HasAppliedStatusOfType.md)
- [RemoveHarmfulStatuses](../Calls/RemoveHarmfulStatuses.md)
- [StatusAttempt](../Events/StatusAttempt.md)
- [StatusAttemptFailed](../Events/StatusAttemptFailed.md)
- [StatusApplied](../Events/StatusApplied.md)
- [StatusRemoved](../Events/StatusRemoved.md)

### Links

- [BG3 Search Engine](https://bg3.norbyte.dev/search?q=type%3Aosiris+GetStatusType)
- [BG3 Modding Wiki](https://docs.baldursgate3.game/index.php?title=GetStatusType)
- [Source](https://docs.baldursgate3.game/index.php?title=GetStatusType)
