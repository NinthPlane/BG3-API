### Description

Applies the status with stats name `_Status` to `_Object`, which can either be a character or an item. The status will last for `_Duration` seconds. If `_Duration` is `-1.0`, it will last until explicitly removed by either script or another status/effect interaction (e.g. a permanent `BURNING` status can still be removed by making the object `WET`).

If `_Force` is `0`, then

- incapacitating statuses except for those of the `DOWNED` category and those called `KNOCKED_OUT` will not be applied if the target is a character and it has active deferred Osiris tasks started from story (like call CharacterMoveTo , call Use , call UseSpell , etc). Additionally, starting one of those tasks after the status has been applied, will remove it again.
- invulnerability will block most statuses

If it is `1`, the status will be applied even in those cases, and will prevent Osiris tasks from removing them.

`_Source` specifies the object, either a character or item, that the game should consider as the source of this status effect. This is mainly useful for scripted skill applications, where you want `_Object` to react as if `_Source` applied this status. You can pass `NULL_00000000-0000-0000-0000-000000000000` if there is no specific source.

### Further Information

- The overloads in the Shared mod use the defaults `_Force` = `0`, and `_Source` = `NULL_00000000-0000-0000-0000-000000000000`.
- Even when using `_Force == 1`, `_Object` may not actually have `_Status` after calling this routine, because it may have had a status that nullifies this one. E.g., if a character has the `BURNNIG` status and you force-apply `WET`, then this application will simply remove the `BURNING` status (since that status and `WET` cancel each other out)
- The duration of a single combat round is 6.0 seconds
- Statuses are the preferred way to apply (de)buffs to items and characters.

### Full Definitions

`call ApplyStatus((GUIDSTRING)_Object, (STRING)_Status, (REAL)_Duration, (INTEGER)_Force, (GUIDSTRING)_Source)`

`call ApplyStatus((GUIDSTRING)_Object, (STRING)_Status, (REAL)_Duration, (INTEGER)_Force)`

`call ApplyStatus((GUIDSTRING)_Object, (STRING)_Status, (REAL)_Duration)`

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

- [RemoveStatus](RemoveStatus.md)
- [RemoveHarmfulStatuses](RemoveHarmfulStatuses.md)
- [StatusApplied](../Events/StatusApplied.md)
- [StatusAttempt](../Events/StatusAttempt.md)
- [StatusAttemptFailed](../Events/StatusAttemptFailed.md)
- [StatusRemoved](../Events/StatusRemoved.md)
- [HasActiveStatus](../Queries/HasActiveStatus.md)

### Links

- [BG3 Search Engine](https://bg3.norbyte.dev/search?q=type%3Aosiris+ApplyStatus)
- [BG3 Modding Wiki](https://docs.baldursgate3.game/index.php?title=ApplyStatus)
- [Source](https://docs.baldursgate3.game/index.php?title=ApplyStatus)
