### Description

Emitted when a player/character or script attempted to equip an item but failed.

### Further Information

An example of an item failing to equip could be if the equipment slot it is attempting to be equipped to is locked.

### Full Definitions

`event EquipFailed((ITEM)_Item, (CHARACTER)_Character)`

### Example(s)

```
IF
EquipFailed(_Item, _Char)
THEN
PROC_TryStartAD(_Generic_AD_CantEquipThat, _Char);
```

### See Also

- [Equip](../Calls/Equip.md)
- [Unequip](../Calls/Unequip.md)
- [Equipped](Equipped.md)
- [IsEquipable](../Queries/IsEquipable.md)
- [Unequipped](Unequipped.md)
- [UnequipFailed](UnequipFailed.md)
- [TemplateEquipped](TemplateEquipped.md)
- [TemplateUnequipped](TemplateUnequipped.md)

### Links

- [BG3 Search Engine](https://bg3.norbyte.dev/search?q=type%3Aosiris+EquipFailed)
- [BG3 Modding Wiki](https://docs.baldursgate3.game/index.php?title=EquipFailed)
- [Source](https://docs.baldursgate3.game/index.php?title=EquipFailed)
