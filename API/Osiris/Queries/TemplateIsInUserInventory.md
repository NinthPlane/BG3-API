### Description

Returns the `_CountMoved` of items of the given `_ItemTemplate` in the User who controls a specific `_Character`. These items can all be optionally moved to to the provided `_Character` if `_MoveAndReport` is set to **1**.

You need to provide a `_Character` even if you do not want to move the items.

**Return Values:**

- `_CountMoved`: the number of instances of the given template in the inventory, can be **0**.

### Further Information

`_InventoryHolder` can be a character or an item.

Note this query is very rarely used, [TemplateGetCountInMagicPockets](TemplateGetCountInMagicPockets.md) is preferred.

### Full Definitions

`query TemplateIsInUserInventory((ITEMROOT)_ItemTemplate, (CHARACTER)_Character, [out](INTEGER)_Count, (INTEGER)_MoveAndReport)`

### Example(s)

```
//Items will not be moved because _MoveAndReport is 0
IF
FlagSet((FLAG)CheckForItemX_00000000-0000-0000-0000-000000000000), _Character, _)
AND
TemplateIsInUserInventory(ItemXTemplate_00000000-0000-0000-0000-000000000000, _Character, _CountMoved, 0)
AND
_Count >= 1
THEN
//Do whatever you want with the item
```

### Links

- [BG3 Search Engine](https://bg3.norbyte.dev/search?q=type%3Aosiris+TemplateIsInUserInventory)
- [BG3 Modding Wiki](https://docs.baldursgate3.game/index.php?title=TemplateIsInUserInventory)
- [Source](https://docs.baldursgate3.game/index.php?title=TemplateIsInUserInventory)
