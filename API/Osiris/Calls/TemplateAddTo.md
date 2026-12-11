### Description

Adds `_Count` instances of the root template `_ItemTemplate` to `_InventoryHolder`. `_InventoryHolder` can either be a character or a container object. If `_ShowNotification` is **1** and `_InventoryHolder` is a player, an animation of the item's icon moving towards the player icon in the player list will be shown.

### Full Definitions

`call TemplateAddTo((ITEMROOT)_ItemTemplate, (GUIDSTRING)_InventoryHolder, (INTEGER)_Count, (INTEGER)_ShowNotification)`

`call TemplateAddTo((ITEMROOT)_ItemTemplate, (GUIDSTRING)_InventoryHolder, (INTEGER)_Count)`

### Example(s)

```
PROC
PROC_StateSet_PermaDefeated(_Volo)
AND
NOT DB_GlobalFlag((FLAG)_Volo_Knows_Lobotomy)
THEN
TemplateAddTo((ITEMROOT)_VoloOperation_ErsatzEye, _Volo, 1);
```

### See Also

- [TemplateRemoveFrom](TemplateRemoveFrom.md)

### Links

- [BG3 Search Engine](https://bg3.norbyte.dev/search?q=type%3Aosiris+TemplateAddTo)
- [BG3 Modding Wiki](https://docs.baldursgate3.game/index.php?title=TemplateAddTo)
- [Source](https://docs.baldursgate3.game/index.php?title=TemplateAddTo)
