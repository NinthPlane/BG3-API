### Description

Returns the closest player to `_Target` entity and `_Distance` between them.

### Further Information

Players are party members within `DB_Players`, other party members like summons and followers are ignored by the query.

Will return dead characters as well. For checking only alive characters use [GetClosestAlivePlayer](GetClosestAlivePlayer.md).

### Full Definitions

`query GetClosestPlayer((GUIDSTRING)_Target, [out](CHARACTER)_Player, [out](REAL)_Distance)`

### Example(s)

```
PROC
PROC_ItemTransformedPuttingAD()
AND
DB_InitCompleted(1)
AND
GetClosestPlayer(_ChestOfMundane, _Player, _Distance)
AND
_Distance < 5.0
AND
QRY_OncePerUserAndNearbyPlayers(_Player, "ItemTransformed")
THEN
PROC_TryStartAD(_PAD_ItemTransformed, _Player);
```

### Links

- [BG3 Search Engine](https://bg3.norbyte.dev/search?q=type%3Aosiris+GetClosestPlayer)
- [BG3 Modding Wiki](https://docs.baldursgate3.game/index.php?title=GetClosestPlayer)
- [Source](https://docs.baldursgate3.game/index.php?title=GetClosestPlayer)
