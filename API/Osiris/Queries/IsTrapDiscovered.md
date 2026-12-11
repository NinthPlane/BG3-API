### Description

Returns 1 for `_Bool` if the `_Item` is a discovered trap, and 0 otherwise.

### Full Definitions

`query IsTrapDiscovered((ITEM)_Item, [out](INTEGER)_Bool)`

### Example(s)

```
IF
ArmedTrapUsed(_Char,_TunnelChest)
AND
IsTrapDiscovered(_TunnelChest, 0)
THEN
SetTrapDiscovered(_TunnelChest, 1);
CreateExplosion(_TunnelChest,"Projectile_Fireball_Trap",-1);
```

### See Also

- [SetTrapDiscovered](../Calls/SetTrapDiscovered.md)

### Links

- [BG3 Search Engine](https://bg3.norbyte.dev/search?q=type%3Aosiris+IsTrapDiscovered)
- [BG3 Modding Wiki](https://docs.baldursgate3.game/index.php?title=IsTrapDiscovered)
- [Source](https://docs.baldursgate3.game/index.php?title=IsTrapDiscovered)
