### Description

Event that fires when a character `_Mover` drops `_Object` from their inventory into the world.

### Further Information

Can be triggered by players manually dropping inventory objects, characters being disarmed, characters dropping items through Anubis or the [Drop](../Calls/Drop.md)/[DropTo](../Calls/DropTo.md) calls being used.

### Full Definitions

`event DroppedBy((GUIDSTRING)_Object, (CHARACTER)_Mover)`

### Example(s)

```
IF
DroppedBy(_LOW_BloodMerchant_ExplosivePotion, _Player)
AND
DB_Sees((CHARACTER)_MOO_InfernalVendor, _Player)
THEN
PROC_TryStartAD((DIALOGRESOURCE)_LOW_BloodMerchant_AD_PlayersDropPotionGround, _MOO_InfernalVendor);
```

### See Also

- [Drop](../Calls/Drop.md)
- [DropTo](../Calls/DropTo.md)

### Links

- [BG3 Search Engine](https://bg3.norbyte.dev/search?q=type%3Aosiris+DroppedBy)
- [BG3 Modding Wiki](https://docs.baldursgate3.game/index.php?title=DroppedBy)
- [Source](https://docs.baldursgate3.game/index.php?title=DroppedBy)
