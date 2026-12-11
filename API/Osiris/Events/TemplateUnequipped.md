### Description

Emitted when an item is unequipped.

### Further Information

The `_ItemTemplate` UUID is of the root template. So if you have `S_EXA_BronzeSword_A` and `S_EXA_BronzeSword_B` and they both inherit from the same root template `WPN_BronzeSword_1`, then when either of the swords are unequipped they will both emit the same UUID from `WPN_BronzeSword_1`.

### Full Definitions

`event TemplateUnequipped((ITEMROOT)_ItemTemplate, (CHARACTER)_Character)`

### Example(s)

```
IF
TemplateUnequipped(_Template, _Char)
AND
DB_EXA_ProtectiveStaffTemplates(_Template)
AND
GetFlag(_State_IsProtected, _Char, 1)
THEN
ClearFlag(_State_IsProtected, _Char);
```

### See Also

- [Equip](../Calls/Equip.md)
- [Unequip](../Calls/Unequip.md)
- [Equipped](Equipped.md)
- [IsEquipable](../Queries/IsEquipable.md)
- [Unequipped](Unequipped.md)
- [EquipFailed](EquipFailed.md)
- [UnequipFailed](UnequipFailed.md)
- [TemplateEquipped](TemplateEquipped.md)

### Links

- [BG3 Search Engine](https://bg3.norbyte.dev/search?q=type%3Aosiris+TemplateUnequipped)
- [BG3 Modding Wiki](https://docs.baldursgate3.game/index.php?title=TemplateUnequipped)
- [Source](https://docs.baldursgate3.game/index.php?title=TemplateUnequipped)
