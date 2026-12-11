### Description

Returns whether `_Character` is **player-controlled**.

### Further Information

- **Player-controlled** characters include:
  - Avatars: the character chosen during character creation
  - Recruited companions: NPCs turned into player-controlled characters
  - Summons by other player-controlled characters
  - Party followers of player-controlled characters
- **Player-controlled** characters explicitly do *not* include followers set using [Follow](../Calls/Follow.md).

### Full Definitions

`query IsPlayer((CHARACTER)_Character, [out](INTEGER)_Bool)`

### Example(s)

```
IF
EnteredTrigger(_Char, _Trigger)
AND
DB_DEN_InDenTriggers(_Trigger)
AND
IsPlayer(_Char, 1)
AND
NOT DB_DEN_PlayerInDen(_Char)
THEN
DB_DEN_PlayerInDen(_Char);
SetFlag((FLAG)_State_PlayerInDen, _Char);
```

### Links

- [BG3 Search Engine](https://bg3.norbyte.dev/search?q=type%3Aosiris+IsPlayer)
- [BG3 Modding Wiki](https://docs.baldursgate3.game/index.php?title=IsPlayer)
- [Source](https://docs.baldursgate3.game/index.php?title=IsPlayer)
