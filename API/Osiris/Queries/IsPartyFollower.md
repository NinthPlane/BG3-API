### Description

Returns whether `_Character` is a party follower.

### Full Definitions

`query IsPartyFollower((CHARACTER)_Character, [out](INTEGER)_Bool)`

### Example(s)

```
IF 
FleeFromCombat(_, _ID)
AND
DB_GlobalFlag(_State_LeadersAreDead)
AND
DB_Is_InCombat(_Halsin, _ID)
AND
IsPartyFollower(_Halsin, 1)
THEN
DB_GLO_Halsin_ReadyForDen(1);
```

### Links

- [BG3 Search Engine](https://bg3.norbyte.dev/search?q=type%3Aosiris+IsPartyFollower)
- [BG3 Modding Wiki](https://docs.baldursgate3.game/index.php?title=IsPartyFollower)
- [Source](https://docs.baldursgate3.game/index.php?title=IsPartyFollower)
