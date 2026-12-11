### Description

Sets `_Item` as a discovered trap if `_Bool` is 1, and to undiscovered if not 0.

Only an armed, discovered trap can be disarmed.

### Full Definitions

`call SetTrapDiscovered((ITEM)_Item, (INTEGER)_Bool)`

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

- [IsTrapDiscovered](../Queries/IsTrapDiscovered.md)

### Links

- [BG3 Search Engine](https://bg3.norbyte.dev/search?q=type%3Aosiris+SetTrapDiscovered)
- [BG3 Modding Wiki](https://docs.baldursgate3.game/index.php?title=SetTrapDiscovered)
- [Source](https://docs.baldursgate3.game/index.php?title=SetTrapDiscovered)
