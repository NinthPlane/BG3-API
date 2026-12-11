### Description

Query that returns the total number `_Count` in the inventory of `_InventoryHolder` that has a `_Tags` tag.

### Full Definitions

`query ItemTagIsInInventory((STRING)_Tags, (GUIDSTRING)_InventoryHolder, [out](INTEGER)_Count)`

### Example(s)

```
QRY
QRY_UND_DuergarCamp_PlayerGroupHasExplosives()
AND
DB_Players(_Player)
AND
ItemTagIsInInventory("EXPLOSIVES",_Player,_Count)
AND
_Count >= 1
THEN
QuestUpdate("UND_CaveIn","LearnedExplosiveHasSomeAlready");
```

### See Also

- [HasTaggedItem](HasTaggedItem.md)

### Links

- [BG3 Search Engine](https://bg3.norbyte.dev/search?q=type%3Aosiris+ItemTagIsInInventory)
- [BG3 Modding Wiki](https://docs.baldursgate3.game/index.php?title=ItemTagIsInInventory)
- [Source](https://docs.baldursgate3.game/index.php?title=ItemTagIsInInventory)
