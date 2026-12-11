### Description

Sent instead of [UseFinished](UseFinished.md) if a character attempts to Use an item that has is an armed trap.

### Further Information

Typically, this event is used to trigger the actual behaviour of the trap.

### Full Definitions

`event ArmedTrapUsed((CHARACTER)_Character, (ITEM)_Item)`

### Example(s)

```
IF
ArmedTrapUsed(_Char,_TunnelChest)
THEN
SetTrapArmed(_TunnelChest,0);
CreateExplosion(_TunnelChest,"Projectile_Fireball_Trap",-1);
```

### Links

- [BG3 Search Engine](https://bg3.norbyte.dev/search?q=type%3Aosiris+ArmedTrapUsed)
- [BG3 Modding Wiki](https://docs.baldursgate3.game/index.php?title=ArmedTrapUsed)
- [Source](https://docs.baldursgate3.game/index.php?title=ArmedTrapUsed)
