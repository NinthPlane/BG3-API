### Description

Transfers `_Amount` instances of `_Object` to `_TargetObject`. `_TargetObject` can either be a character or a container object. This item, or stack of items, must already exist in the game world. You cannot specify a root template as `_Object` (use call TemplateAddTo instead in that case).

If `_ClearOriginalOwner` is **1**, then the original owner of the item will be reset and hence the item will never be considered to be stolen. If it is **0**, then the original owner (if any) will remain set.

### Full Definitions

`call ToInventory((GUIDSTRING)_Object, (GUIDSTRING)_TargetObject, (INTEGER)_Amount, (INTEGER)_ShowNotification, (INTEGER)_ClearOriginalOwner)`

`call ToInventory((ITEM)_Item, (GUIDSTRING)_TargetObject, (INTEGER)_Amount, (INTEGER)_ShowNotification)`

`call ToInventory((ITEM)_Item, (GUIDSTRING)_TargetObject, (INTEGER)_Amount)`

`call ToInventory((ITEM)_Item, (GUIDSTRING)_TargetObject)`

### Example(s)

```
IF
EntityEvent(_Item, "OmeluumInventory")
AND
IsItem(_Item, 1)
THEN
ToInventory(_Item, (ITEM)_ConfiscatedItemsBag, 1, 0, 1);
```

### Links

- [BG3 Search Engine](https://bg3.norbyte.dev/search?q=type%3Aosiris+ToInventory)
- [BG3 Modding Wiki](https://docs.baldursgate3.game/index.php?title=ToInventory)
- [Source](https://docs.baldursgate3.game/index.php?title=ToInventory)
