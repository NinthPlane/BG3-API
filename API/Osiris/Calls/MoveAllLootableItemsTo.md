### Description

A call to make all normally droppable items on an object move to another object, with the option to include equipped items. (For example, this call could move all the items from Wyll to Karlach, or a treasure chest, or said treasure chest to Wyll, etc.)

Parameters:

- `_FromObject` - The GUID of the object to move the items from
- `_ToObject` - The GUID of the object to move the items to
- `_MoveEquippedArmor` - Integer - 0 means to leave equipped armor where it is, 1 means to move it
- `_MoveEquippedWeapons` - Integer - 0 means to leave equipped weapons where they are, 1 means to move them
- `_ClearOriginalOwner` - Integer - 0 means to leave the original owner of the item, 1 means to clear it
- `_MoveVanityClothing` - Integer - 0 means to leave vanity clothing where it is, 1 means to move it

### Further Information

This will move only lootable items, and leave blocked items (such as Story items). If you want to move everything, instead use [MoveAllItemsTo](MoveAllItemsTo.md), or for story items only use [MoveAllStoryItemsTo](MoveAllStoryItemsTo.md).

### Full Definitions

`call MoveAllLootableItemsTo((GUIDSTRING)_FromObject, (GUIDSTRING)_ToObject, (INTEGER)_MoveEquippedArmor, (INTEGER)_MoveEquippedWeapons, (INTEGER)_ClearOriginalOwner, (INTEGER)_MoveVanityClothing)`

### Example(s)

```
IF
EntityEvent((ITEM)_BackPack,"CorpseCleanup_LootbagReady")
AND
DB_CorpseCleanup_DeferredWait(_Corpse,_BackPack)
THEN
SetOwner(_BackPack,_Corpse);
MoveAllLootableItemsTo(_Corpse,_BackPack,1,1,1,0);
NOT DB_CorpseCleanup_DeferredWait(_Corpse,_BackPack);
```

### See Also

- [MoveAllItemsTo](MoveAllItemsTo.md)
- [MoveAllStoryItemsTo](MoveAllStoryItemsTo.md)

### Links

- [BG3 Search Engine](https://bg3.norbyte.dev/search?q=type%3Aosiris+MoveAllLootableItemsTo)
- [BG3 Modding Wiki](https://docs.baldursgate3.game/index.php?title=MoveAllLootableItemsTo)
- [Source](https://docs.baldursgate3.game/index.php?title=MoveAllLootableItemsTo)
