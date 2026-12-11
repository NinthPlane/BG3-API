### Description

Checks if the item passed to it is an equipable item.

### Full Definitions

`query IsEquipable((ITEM)_Item, [out](INTEGER)_Bool)`

### Example(s)

```
PROC
PROC_EXA_EquipGear((CHARACTER)_Char)
AND
DB_EXA_CollectionOfGear((ITEM)_Item)
AND
IsEquipable(_Item, 1)
THEN
Equip(_Char, _Item);
```

### See Also

- [Equip](../Calls/Equip.md)
- [Unequip](../Calls/Unequip.md)
- [Equipped](../Events/Equipped.md)
- [Unequipped](../Events/Unequipped.md)
- [EquipFailed](../Events/EquipFailed.md)
- [UnequipFailed](../Events/UnequipFailed.md)
- [TemplateEquipped](../Events/TemplateEquipped.md)
- [TemplateUnequipped](../Events/TemplateUnequipped.md)

### Links

- [BG3 Search Engine](https://bg3.norbyte.dev/search?q=type%3Aosiris+IsEquipable)
- [BG3 Modding Wiki](https://docs.baldursgate3.game/index.php?title=IsEquipable)
- [Source](https://docs.baldursgate3.game/index.php?title=IsEquipable)
