### Description

Makes the character `_Character` for `_Duration` seconds look at object `_Target`, which may be a character, item or trigger.

If `_Duration` is set to `-1.0`, the duration will be infinite.

### Further Information

This call does not ensure that the `_Character` actually sees `_Target` in the game play sense: they may merely turn their head if the angle is not too big, which will not adjust their visual cone. If you need to turn the visual cone, use [SteerTo](SteerTo.md).

This call only works for humanoids due to the way it works by turning the head if possible. For other characters, you can only use [SteerTo](SteerTo.md).

### Full Definitions

`call LookAtEntity((CHARACTER)_Character, (GUIDSTRING)_Target, (REAL)_Duration)`

`call LookAtEntity((CHARACTER)_Character, (GUIDSTRING)_Target)`

### Example(s)

```
QRY
QRY_Lair_HasNearbyThreat()
AND
DB_InRegion(_Player, _HagLair_NearbyBox)
AND
HasLineOfSight(_Hag, _Player, 1)
AND
IsInvisible(_Player, 0)
THEN
LookAtEntity((CHARACTER)_Hag, _Player); 
PROC_SpotPlayers_Spotted((CHARACTER)_Hag, "Hag_Lair", _Player);
```

### See Also

- [SteerTo](SteerTo.md)

### Links

- [BG3 Search Engine](https://bg3.norbyte.dev/search?q=type%3Aosiris+LookAtEntity)
- [BG3 Modding Wiki](https://docs.baldursgate3.game/index.php?title=LookAtEntity)
- [Source](https://docs.baldursgate3.game/index.php?title=LookAtEntity)
