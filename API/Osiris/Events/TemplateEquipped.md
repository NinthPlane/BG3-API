### Description

Emitted when an item is equipped.

### Further Information

The `_ItemTemplate` UUID is of the root template. So if you have `S_EXA_BronzeSword_A` and `S_EXA_BronzeSword_B` and they both inherit from the same root template `WPN_BronzeSword_1`, then when either of the swords are equipped they will both emit the same UUID from `WPN_BronzeSword_1`.

### Full Definitions

`event TemplateEquipped((ITEMROOT)_ItemTemplate, (CHARACTER)_Character)`

### Example(s)

```
IF
TemplateEquipped(_BronzeSword_1, _Player)
AND
DB_Players(_Player)
THEN
PROC_TryStartAD(_Generic_AD_CoolBattleCry, _Player);
```

### See Also

- [Equip](../Calls/Equip.md)
- [Unequip](../Calls/Unequip.md)
- [Equipped](Equipped.md)
- [IsEquipable](../Queries/IsEquipable.md)
- [Unequipped](Unequipped.md)
- [EquipFailed](EquipFailed.md)
- [UnequipFailed](UnequipFailed.md)
- [TemplateUnequipped](TemplateUnequipped.md)

### Links

- [BG3 Search Engine](https://bg3.norbyte.dev/search?q=type%3Aosiris+TemplateEquipped)
- [BG3 Modding Wiki](https://docs.baldursgate3.game/index.php?title=TemplateEquipped)
- [Source](https://docs.baldursgate3.game/index.php?title=TemplateEquipped)
