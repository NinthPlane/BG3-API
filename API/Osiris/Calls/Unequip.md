### Description

Makes the `_Character` unequip `_Item`, if the `_Character` has it equipped.

### Full Definitions

`call Unequip((CHARACTER)_Character, (ITEM)_Item)`

### Example(s)

```
PROC
PROC_RemoveWeapon()
AND
GetEquippedWeapon((CHARACTER)_Character, _Weapon)
THEN
Unequip((CHARACTER)_Character, _Weapon);
```

### See Also

- [Equip](Equip.md)
- [Equipped](../Events/Equipped.md)
- [IsEquipable](../Queries/IsEquipable.md)
- [Unequipped](../Events/Unequipped.md)
- [EquipFailed](../Events/EquipFailed.md)
- [UnequipFailed](../Events/UnequipFailed.md)
- [TemplateEquipped](../Events/TemplateEquipped.md)
- [TemplateUnequipped](../Events/TemplateUnequipped.md)

### Links

- [BG3 Search Engine](https://bg3.norbyte.dev/search?q=type%3Aosiris+Unequip)
- [BG3 Modding Wiki](https://docs.baldursgate3.game/index.php?title=Unequip)
- [Source](https://docs.baldursgate3.game/index.php?title=Unequip)
