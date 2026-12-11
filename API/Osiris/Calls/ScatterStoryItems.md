### Description

Drops all items tagged as Story Items in the selected `_InventoryHolder`’s inventory in nearby valid positions within a 5m radius of the `_InventoryHolder`.

The `_InventoryHolder` may be an Item or a Character.

### Full Definitions

`call ScatterStoryItems((GUIDSTRING)_InventoryHolder)`

### Example(s)

```
IF
Died(_InventoryHolder)
AND
DB_ScatterItemsOnDeath(_InventoryHolder)
THEN
ScatterStoryItems(_InventoryHolder);
```

### Links

- [BG3 Search Engine](https://bg3.norbyte.dev/search?q=type%3Aosiris+ScatterStoryItems)
- [BG3 Modding Wiki](https://docs.baldursgate3.game/index.php?title=ScatterStoryItems)
- [Source](https://docs.baldursgate3.game/index.php?title=ScatterStoryItems)
