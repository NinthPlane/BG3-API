### Description

Emitted when an item is equipped.

### Full Definitions

`event Equipped((ITEM)_Item, (CHARACTER)_Character)`

### Example(s)

```
IF
Equipped(_MagicTorch, _Char)
AND
DB_Players(_Char)
AND
NOT DB_GlobalFlags(_State_PlayerEquippedMagicTorch)
THEN
SetFlag(_State_PlayerEquippedMagicTorch);
```

### See Also

- [Equip](../Calls/Equip.md)
- [Unequip](../Calls/Unequip.md)
- [IsEquipable](../Queries/IsEquipable.md)
- [Unequipped](Unequipped.md)
- [EquipFailed](EquipFailed.md)
- [UnequipFailed](UnequipFailed.md)
- [TemplateEquipped](TemplateEquipped.md)
- [TemplateUnequipped](TemplateUnequipped.md)

### Links

- [BG3 Search Engine](https://bg3.norbyte.dev/search?q=type%3Aosiris+Equipped)
- [BG3 Modding Wiki](https://docs.baldursgate3.game/index.php?title=Equipped)
- [Source](https://docs.baldursgate3.game/index.php?title=Equipped)
