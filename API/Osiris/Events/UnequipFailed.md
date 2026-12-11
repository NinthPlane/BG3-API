### Description

Emitted when a character/player or script fails to remove an item from an equipment slot.

### Further Information

An example of an item failing to unequip could be if the item it is attempting to remove is in a locked equipment slot.

### Full Definitions

`event UnequipFailed((ITEM)_Item, (CHARACTER)_Character)`

### Example(s)

```
IF
UnequipFailed(_EXA_BallAndChain, _Player)
AND
DB_Players(_Player)
THEN
PROC_TryStartAD(_Generic_AD_NeedToFindAKey, _Player);
```

### See Also

- [Equip](../Calls/Equip.md)
- [Unequip](../Calls/Unequip.md)
- [Equipped](Equipped.md)
- [IsEquipable](../Queries/IsEquipable.md)
- [Unequipped](Unequipped.md)
- [EquipFailed](EquipFailed.md)
- [TemplateEquipped](TemplateEquipped.md)
- [TemplateUnequipped](TemplateUnequipped.md)

### Links

- [BG3 Search Engine](https://bg3.norbyte.dev/search?q=type%3Aosiris+UnequipFailed)
- [BG3 Modding Wiki](https://docs.baldursgate3.game/index.php?title=UnequipFailed)
- [Source](https://docs.baldursgate3.game/index.php?title=UnequipFailed)
