### Description

Returns the closest player to the passed coordinates and `_Distance` between the player and the specified position.

### Further Information

Players are party members within `DB_Players`, other party members like summons and followers are ignored by the query.

### Full Definitions

`query GetClosestPlayerToPosition((REAL)_X, (REAL)_Y, (REAL)_Z, [out](CHARACTER)_Player, [out](REAL)_Distance)`

### Example(s)

```
IF
ObjectTimerFinished((CHARACTER)_NPC,"GEB_AppearNPCOutOfSight")
AND
DB_GEB_FledOutOfSight(_NPC,_X,_Y,_Z)
AND
GetClosestPlayerToPosition(_X,_Y,_Z,_Player,_Dist)
THEN
PROC_CrimeAppearOutOfSightChecks(_NPC,_Player,_Dist);
```

### Links

- [BG3 Search Engine](https://bg3.norbyte.dev/search?q=type%3Aosiris+GetClosestPlayerToPosition)
- [BG3 Modding Wiki](https://docs.baldursgate3.game/index.php?title=GetClosestPlayerToPosition)
- [Source](https://docs.baldursgate3.game/index.php?title=GetClosestPlayerToPosition)
