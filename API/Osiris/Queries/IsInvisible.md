### Description

Checks if the `_Object` is invisible or not.

### Further Information

`_Bool` will return 1 if the `_Object` is invisible and 0 if not.

This call will check if the `_Object` is invisible either through script or status effects such as spells, scrolls or potions used in game.

### Full Definitions

`query IsInvisible((GUIDSTRING)_Object, [out](INTEGER)_Bool)`

### Example(s)

```
QRY
QRY_HAG_Lair_HasNearbyThreat()
AND
DB_InRegion(_Player, _HagLair_NearbyBox)
AND
HasLineOfSight(_Hag, _Player, 1)
AND
IsInvisible(_Player, 0)
THEN
LookAtEntity((CHARACTER)_Hag, _Player); 
PROC_SpotPlayers_Spotted((CHARACTER)_Hag, "HAG_Hag_Lair", _Player);
```

### See Also

- [IsInvisibleByScript](IsInvisibleByScript.md)

### Links

- [BG3 Search Engine](https://bg3.norbyte.dev/search?q=type%3Aosiris+IsInvisible)
- [BG3 Modding Wiki](https://docs.baldursgate3.game/index.php?title=IsInvisible)
- [Source](https://docs.baldursgate3.game/index.php?title=IsInvisible)
