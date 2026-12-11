### Description

Iterates over all `_InventoryHolder`’s inventory. For each item in it with the `_Template`, it will send an Entity Event with the string `_Event` as an identifier. When all of the items have been iterated over, it will send the `_CompletionEvent` as an Entity Event.

### Further Information

You can pass `""` as the `_CompletionEvent` if you don’t need to react to the iteration completing.

### Full Definitions

`call IterateInventoryByTemplate((GUIDSTRING)_InventoryHolder, (GUIDSTRING)_Template, (STRING)_Event, (STRING)_CompletionEvent)`

### See Also

- [IterateInventoryByTag](IterateInventoryByTag.md)
- [IterateInventory](IterateInventory.md)

### Links

- [BG3 Search Engine](https://bg3.norbyte.dev/search?q=type%3Aosiris+IterateInventoryByTemplate)
- [BG3 Modding Wiki](https://docs.baldursgate3.game/index.php?title=IterateInventoryByTemplate)
- [Source](https://docs.baldursgate3.game/index.php?title=IterateInventoryByTemplate)
