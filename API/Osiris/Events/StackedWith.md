### Description

Thrown when `_Item` is stacked with `_StackedWithItem`.

### Full Definitions

`event StackedWith((ITEM)_Item, (ITEM)_StackedWithItem)`

### Example(s)

```
IF
StackedWith(_Item1,_Item2)
AND
DB_LootDistribution_InPoolStash(_Pool,_StashContainer,_Item1)
THEN
NOT DB_LootDistribution_InPoolStash(_Pool,_StashContainer,_Item1);
```

### Links

- [BG3 Search Engine](https://bg3.norbyte.dev/search?q=type%3Aosiris+StackedWith)
- [BG3 Modding Wiki](https://docs.baldursgate3.game/index.php?title=StackedWith)
- [Source](https://docs.baldursgate3.game/index.php?title=StackedWith)
