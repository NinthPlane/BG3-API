### Description

Checks if there is a line of sight between `_Source` and `_Target`, whether an unobstructed 3D-line can be drawn between the two objects.

### Further Information

This query does not take into account sneaking, sight ranges, statuses, or anything else.

The objects can be any kind of object (character, item, trigger, spline, etc)

### Full Definitions

`query HasLineOfSight((GUIDSTRING)_Source, (GUIDSTRING)_Target, [out](INTEGER)_Bool)`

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

- [Saw](../Events/Saw.md)
- [CanSee](CanSee.md)
- [LostSightOf](../Events/LostSightOf.md)

### Links

- [BG3 Search Engine](https://bg3.norbyte.dev/search?q=type%3Aosiris+HasLineOfSight)
- [BG3 Modding Wiki](https://docs.baldursgate3.game/index.php?title=HasLineOfSight)
- [Source](https://docs.baldursgate3.game/index.php?title=HasLineOfSight)
