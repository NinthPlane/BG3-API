### Description

Returns the closest `_Player` to `_Target` that is alive and returns the `_Distance`.

### Further Information

Be careful if you check for extra conditions on the returned player: if any of those conditions fail, no other players will be considered.

### Full Definitions

`query GetClosestAlivePlayer((GUIDSTRING)_Target, [out](CHARACTER)_Player, [out](REAL)_Distance)`

### Example(s)

```
IF 
EntityEvent(_FlamingFist_Reserve, "ReserveFlamingFistSummon")
AND
GetClosestAlivePlayer(_FlamingFist_Reserve, _Player, _)
THEN
PROC_CharacterMoveTo(_FlamingFist_Reserve, _Player, "Run", "ReservePostCombatDialogSetUp");
```

### Links

- [BG3 Search Engine](https://bg3.norbyte.dev/search?q=type%3Aosiris+GetClosestAlivePlayer)
- [BG3 Modding Wiki](https://docs.baldursgate3.game/index.php?title=GetClosestAlivePlayer)
- [Source](https://docs.baldursgate3.game/index.php?title=GetClosestAlivePlayer)
