### Description

Makes the `_Character` equip `_Item`, if the `_Character` meets the prerequisites for equipping it.

### Full Definitions

`call Equip((CHARACTER)_Character, (ITEM)_Item, (INTEGER)_AddToMainInventoryOnFail, (INTEGER)_ShowNotification, (INTEGER)_ClearOriginalOwner)`

`call Equip((CHARACTER)_Character, (ITEM)_Item, (INTEGER)_AddToMainInventoryOnFail, (INTEGER)_ShowNotification)`

`call Equip((CHARACTER)_Character, (ITEM)_Item, (INTEGER)_AddToMainInventoryOnFail)`

`call Equip((CHARACTER)_Character, (ITEM)_Item)`

### Example(s)

```
IF
TemplateAddedTo(_ItemTemplate, _Item, _Hireling, _)
AND
DB_Hirelings_SaveEquipment((CHARACTER)_Hireling, (ITEMROOT)_ItemTemplate, _OldItem)
THEN
Equip((CHARACTER)_Hireling, (ITEM)_Item);
```

### See Also

- [Unequip](Unequip.md)
- [Equipped](../Events/Equipped.md)
- [IsEquipable](../Queries/IsEquipable.md)
- [Unequipped](../Events/Unequipped.md)
- [EquipFailed](../Events/EquipFailed.md)
- [UnequipFailed](../Events/UnequipFailed.md)
- [TemplateEquipped](../Events/TemplateEquipped.md)
- [TemplateUnequipped](../Events/TemplateUnequipped.md)

### Links

- [BG3 Search Engine](https://bg3.norbyte.dev/search?q=type%3Aosiris+Equip)
- [BG3 Modding Wiki](https://docs.baldursgate3.game/index.php?title=Equip)
- [Source](https://docs.baldursgate3.game/index.php?title=Equip)
