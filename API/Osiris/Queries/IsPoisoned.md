### Description

Returns whether given `_Item` is poisoned.

### Further Information

Checks an `ITEM_IS_POISONED` internal flag on an item.

### Full Definitions

`query IsPoisoned((CHARACTER)_Item, [out](INTEGER)_IsPoisoned)`

### Example(s)

```
IF
UseStarted(_Player,_PoisonedItem)
AND
DB_Players(_Player)
AND
IsPoisoned(_PoisonedItem,1)
THEN
PROC_PlayerUsedPoisonedItem(_Player);
```

### Links

- [BG3 Search Engine](https://bg3.norbyte.dev/search?q=type%3Aosiris+IsPoisoned)
- [BG3 Modding Wiki](https://docs.baldursgate3.game/index.php?title=IsPoisoned)
- [Source](https://docs.baldursgate3.game/index.php?title=IsPoisoned)
