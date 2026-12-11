### Description

Returns the first `_Item` matching the given `_ItemTemplate` in the inventory of the specified `_InventoryHolder`.

**Return Values:**

- `_Item`: returns the name and GUID of the item.

### Further Information

`_InventoryHolder` can be a character or an item.

### Full Definitions

`query GetItemByTemplateInInventory((ITEMROOT)_ItemTemplate, (GUIDSTRING)_InventoryHolder, [out](ITEM)_Item)`

### Example(s)

```
IF
EnteredTrigger(_Player, _GreaseBottleTrigger)
AND
DB_Players(_Player)
AND
DB_GOB_ChickenChase_GreaseBottles(_GreaseBottleTrigger, _Goblin)
AND
GetItemByTemplateInInventory(_GRN_GreaseBottle, _Goblin, _GreaseBottle)
THEN
UseSpell(_Goblin, "Throw_Throw", _GreaseBottleTrigger, _GreaseBottle);
```

### Links

- [BG3 Search Engine](https://bg3.norbyte.dev/search?q=type%3Aosiris+GetItemByTemplateInInventory)
- [BG3 Modding Wiki](https://docs.baldursgate3.game/index.php?title=GetItemByTemplateInInventory)
- [Source](https://docs.baldursgate3.game/index.php?title=GetItemByTemplateInInventory)
