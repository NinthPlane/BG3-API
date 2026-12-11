### Description

Returns the closest alive player to `_Target` entity and `_Distance` between them for specific `_UserID` passed.

### Further Information

Players are party members within `DB_Players`, other party members like summons and followers are ignored by the query.

### Full Definitions

`query GetClosestAliveUserPlayer((GUIDSTRING)_Target, (INTEGER)_UserID, [out](CHARACTER)_Player, [out](REAL)_Distance)`

### Example(s)

```
PROC
PROC_SwitchToLivingCharacter()
AND
DB_KilledWithLance(_Target)
AND
IsControlled(_Target, 1)
AND
GetReservedUserID(_Target, _UserID)
AND
GetClosestAliveUserPlayer(_Target, _UserID, _NewCharacter, _)
THEN
MakePlayerActive(_NewCharacter);
```

### Links

- [BG3 Search Engine](https://bg3.norbyte.dev/search?q=type%3Aosiris+GetClosestAliveUserPlayer)
- [BG3 Modding Wiki](https://docs.baldursgate3.game/index.php?title=GetClosestAliveUserPlayer)
- [Source](https://docs.baldursgate3.game/index.php?title=GetClosestAliveUserPlayer)
