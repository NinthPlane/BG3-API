### Description

Checks if `_Target` is being force update (which is set up via [SetForceUpdate](../Calls/SetForceUpdate.md)). Returns `0` if it is not, `1` if it is.

### Full Definitions

`query IsForceUpdate((GUIDSTRING)_Target, [out](INTEGER)_Bool)`

### Example(s)

```
IF
DB_InRegion(_Player, (TRIGGER)_MonkAmulet_LakeArea)
AND
DB_PartyMembers(_Player)
AND
IsForceUpdate(_LavaElemental, 0)
THEN
SetForceUpdate(_LavaElemental, 1);
```

### Links

- [BG3 Search Engine](https://bg3.norbyte.dev/search?q=type%3Aosiris+IsForceUpdate)
- [BG3 Modding Wiki](https://docs.baldursgate3.game/index.php?title=IsForceUpdate)
- [Source](https://docs.baldursgate3.game/index.php?title=IsForceUpdate)
