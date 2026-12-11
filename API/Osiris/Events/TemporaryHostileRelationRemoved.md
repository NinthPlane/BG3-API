### Description

Event is triggered after the temporary hostile relation set by [SetRelationTemporaryHostile](../Calls/SetRelationTemporaryHostile.md) reverts back.

### Full Definitions

`event TemporaryHostileRelationRemoved((CHARACTER)_Enemy, (FACTION)_SourceFaction, (FACTION)_TargetFaction)`

### Example(s)

```
IF
TemporaryHostileRelationRemoved(_Enemy,_,_PlayerFaction)
AND
NOT DB_Players(_Enemy)
AND
DB_Players(_Player)
AND
IsCharacter(_Enemy,1)
AND
GetFaction(_Player,_PlayerFaction)
AND
GetAttitudeTowardsPlayer(_Enemy,_Player,_Attitude)
AND
_Attitude > -45
AND
NOT DB_DoNotChangeAttitudeAfterCombat((CHARACTER)_Enemy)
THEN
PROC_SetAttitude(_Enemy,_Player,-45);
```

### Links

- [BG3 Search Engine](https://bg3.norbyte.dev/search?q=type%3Aosiris+TemporaryHostileRelationRemoved)
- [BG3 Modding Wiki](https://docs.baldursgate3.game/index.php?title=TemporaryHostileRelationRemoved)
- [Source](https://docs.baldursgate3.game/index.php?title=TemporaryHostileRelationRemoved)
