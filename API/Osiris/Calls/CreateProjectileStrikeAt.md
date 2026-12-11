### Description

Creates a spell cast of `_SpellID`, which must be a ProjectileStrike type spell, at `_Target` location. Projectilestrike is a kind of spell that creates a projectile that falls from the sky, like a meteorite storm.

### Full Definitions

`call CreateProjectileStrikeAt((GUIDSTRING)_Target, (STRING)_SpellID)`

### Example(s)

```
IF
ObjectTimerFinished(_Trigger, "HighHallInterior_WarningShotFire")
AND
DB_HighHallInterior_WarningShotTargetTriggers((TRIGGER)_Trigger)
AND
NOT QRY_HighHallInterior_CharacterIsInWarningShotTrigger(_Trigger)
THEN
CreateProjectileStrikeAt(_Trigger,"ProjectileStrike_HighHallInterior_NautiloidWarningStrike");
NOT DB_HighHallInterior_WarningShotTargetTriggers(_Trigger);
PROC_HighHallInterior_CheckForWarningShotComplete();
```

### See Also

- [CreateProjectileStrikeAtPosition](CreateProjectileStrikeAtPosition.md)

### Links

- [BG3 Search Engine](https://bg3.norbyte.dev/search?q=type%3Aosiris+CreateProjectileStrikeAt)
- [BG3 Modding Wiki](https://docs.baldursgate3.game/index.php?title=CreateProjectileStrikeAt)
- [Source](https://docs.baldursgate3.game/index.php?title=CreateProjectileStrikeAt)
