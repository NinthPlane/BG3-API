### Description

Adds `_Delta` attitude to `_Character` for `_Player`

### Further Information

- Attitude affect item prices when trading with an NPC.
- Adding a negative value will lower the characters attitude towards the player

### Full Definitions

`call AddAttitudeTowardsPlayer((CHARACTER)_Character, (CHARACTER)_Player, (INTEGER)_Delta)`

### Example(s)

```
IF
FlagSet((FLAG)_LOW_TheLodge_State_BlurgThankedForSavingOmeluum, _, _)
AND
DB_Players(_Player)
THEN
AddAttitudeTowardsPlayer(_GLO_SocietyOfBrilliance_Hobgoblin, _Player, 50);
```

### See Also

- [GetAttitudeTowardsPlayer](../Queries/GetAttitudeTowardsPlayer.md)

### Links

- [BG3 Search Engine](https://bg3.norbyte.dev/search?q=type%3Aosiris+AddAttitudeTowardsPlayer)
- [BG3 Modding Wiki](https://docs.baldursgate3.game/index.php?title=AddAttitudeTowardsPlayer)
- [Source](https://docs.baldursgate3.game/index.php?title=AddAttitudeTowardsPlayer)
