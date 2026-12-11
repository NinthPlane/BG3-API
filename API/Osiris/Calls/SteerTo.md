### Description

Makes the `_Character` rotate themselves toward the `_Target`.

- `_SnapToTarget`: `0 = Slow Snap, 1 = Instant Snap`

### Full Definitions

`call SteerTo((CHARACTER)_Character, (GUIDSTRING)_Target, (INTEGER)_SnapToTarget)`

### Example(s)

```
IF
TimerFinished("Escape_DevourersLookAtPlayer")
AND
DB_DiningDevourersLookAt(_Player)
AND
DB_DiningDevourer(_Devourer, _)
AND
NOT DB_Is_InCombat(_Devourer, _)
AND
NOT DB_Defeated(_Devourer)
THEN
SteerTo(_Devourer, _Player,0);
```

### See Also

- [LookAtEntity](LookAtEntity.md)

### Links

- [BG3 Search Engine](https://bg3.norbyte.dev/search?q=type%3Aosiris+SteerTo)
- [BG3 Modding Wiki](https://docs.baldursgate3.game/index.php?title=SteerTo)
- [Source](https://docs.baldursgate3.game/index.php?title=SteerTo)
