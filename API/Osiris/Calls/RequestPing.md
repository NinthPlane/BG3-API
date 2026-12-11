### Description

Request a ping VFX to be placed in the world and on the mini map, similar as if a player had done that.

Parameters:

- `_X`, `_Y`, `_Z`: the coordinates at which to ping
- `_Target`: if not `NULL`, a ping highlight VFX will play on the target rather than only at the absolute coordinates. This target must be a character or item.
- `_Source`: the player character that’s the source of the ping. Can be `NULL`. If it is `NULL`, the ping request will not show up in the combat log.

### Further Information

Calling `RequestPing` with a NULL `_Source` can be used to drawing the player’s attention to a particular item/character without spamming the combat log

### Full Definitions

`call RequestPing((REAL)_X, (REAL)_Y, (REAL)_Z, (GUIDSTRING)_Target, (GUIDSTRING)_Source)`

### Example(s)

```
IF
ScatteredAt(_Weapon,_X,_Y,_Z)
AND
DB_PlayerWeaponDisarmed((ITEM)_Weapon,_Player)
THEN
RequestPing(_X,_Y,_Z,_Weapon,_Player);
```

### See Also

- [PingRequested](../Events/PingRequested.md)

### Links

- [BG3 Search Engine](https://bg3.norbyte.dev/search?q=type%3Aosiris+RequestPing)
- [BG3 Modding Wiki](https://docs.baldursgate3.game/index.php?title=RequestPing)
- [Source](https://docs.baldursgate3.game/index.php?title=RequestPing)
