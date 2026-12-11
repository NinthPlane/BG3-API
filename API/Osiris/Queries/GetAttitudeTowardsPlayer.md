### Description

Returns the amount of `_Attitude` non-player character `_Character` has towards `_Player`

### Further Information

Attitude affect item prices when trading with an NPC.

### Full Definitions

`query GetAttitudeTowardsPlayer((CHARACTER)_Character, (CHARACTER)_Player, [out](INTEGER)_Attitude)`

### Example(s)

```
PROC
PROC_HAG_SetDoublesAttitudeToPlayers((CHARACTER)_HagDouble)
AND
DB_Players(_Player)
AND
GetAttitudeTowardsPlayer(_Hag, _Player, _Attitude)
THEN
PROC_SetAttitude(_HagDouble, _Player, _Attitude);
```

### See Also

- [AddAttitudeTowardsPlayer](../Calls/AddAttitudeTowardsPlayer.md)

### Links

- [BG3 Search Engine](https://bg3.norbyte.dev/search?q=type%3Aosiris+GetAttitudeTowardsPlayer)
- [BG3 Modding Wiki](https://docs.baldursgate3.game/index.php?title=GetAttitudeTowardsPlayer)
- [Source](https://docs.baldursgate3.game/index.php?title=GetAttitudeTowardsPlayer)
