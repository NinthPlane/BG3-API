### Description

Thrown whenever a `_Character` changes whether they allow sharing their inventory.

- `_SharingChanged` having a value of **0** means the `_Character` no longer shares their inventory through the magic pockets system.
- `_SharingChanged` having a value of **1** means the `_Character` now shares their inventory through the magic pockets system.

### Full Definitions

`event InventorySharingChanged((CHARACTER)_Character, (INTEGER)_SharingEnabled)`

### Example(s)

```
IF
InventorySharingChanged(_Character, 0)
AND
IsInInventoryOf(_QuestItem, _Character, 1)
THEN
Drop((ITEM)_QuestItem);
```

### Links

- [BG3 Search Engine](https://bg3.norbyte.dev/search?q=type%3Aosiris+InventorySharingChanged)
- [BG3 Modding Wiki](https://docs.baldursgate3.game/index.php?title=InventorySharingChanged)
- [Source](https://docs.baldursgate3.game/index.php?title=InventorySharingChanged)
