### Description

Emitted when an item is unequipped from a character.

### Full Definitions

`event Unequipped((ITEM)_Item, (CHARACTER)_Character)`

### Example(s)

```
IF
Unequipped(_MagicShield, _Char)
AND
GetFlag(_State_MagicShieldActive, _Char, 1)
THEN
ClearFlag(_State_MagicShieldActive, _Char);
```

### See Also

- [Equip](../Calls/Equip.md)
- [Unequip](../Calls/Unequip.md)
- [Equipped](Equipped.md)
- [IsEquipable](../Queries/IsEquipable.md)
- [EquipFailed](EquipFailed.md)
- [UnequipFailed](UnequipFailed.md)
- [TemplateEquipped](TemplateEquipped.md)
- [TemplateUnequipped](TemplateUnequipped.md)

### Links

- [BG3 Search Engine](https://bg3.norbyte.dev/search?q=type%3Aosiris+Unequipped)
- [BG3 Modding Wiki](https://docs.baldursgate3.game/index.php?title=Unequipped)
- [Source](https://docs.baldursgate3.game/index.php?title=Unequipped)
