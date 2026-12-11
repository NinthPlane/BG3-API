### Description

Iterates over all `_InventoryHolder`’s inventory. For each item in it with the `_Tags`, it will send an Entity Event with the string `_Event` as an identifier. When all of the items have been iterated over, it will send the `_CompletionEvent` as an Entity Event.

- Note that while it is called `_Tags`, it is actually expecting a single Tag as a string.

### Further Information

You can pass `""` as the `_CompletionEvent` if you don’t need to react to the iteration completing.

### Full Definitions

`call IterateInventoryByTag((GUIDSTRING)_InventoryHolder, (STRING)_Tags, (STRING)_Event, (STRING)_CompletionEvent)`

### See Also

- [IterateInventory](IterateInventory.md)
- [IterateInventoryByTemplate](IterateInventoryByTemplate.md)

### Links

- [BG3 Search Engine](https://bg3.norbyte.dev/search?q=type%3Aosiris+IterateInventoryByTag)
- [BG3 Modding Wiki](https://docs.baldursgate3.game/index.php?title=IterateInventoryByTag)
- [Source](https://docs.baldursgate3.game/index.php?title=IterateInventoryByTag)
