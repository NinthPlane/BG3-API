### Description

A call to make all items on an object move to another object, with the option to include equipped items. (For example, this call could move all the items from Gale to Shadowheart, or a treasure chest, or said treasure chest to Gale, etc.)

Parameters:

- `_FromObject` - The GUID of the object to move the items from
- `_ToObject` - The GUID of the object to move the items to
- `_MoveEquippedArmor` - Integer - 0 means to leave equipped armor where it is, 1 means to move it
- `_MoveEquippedWeapons` - Integer - 0 means to leave equipped weapons where they are, 1 means to move them
- `_ClearOriginalOwner` - Integer - 0 means to leave the original owner of the item, 1 means to clear it
- `_MoveVanityClothing` - Integer - 0 means to leave vanity clothing where it is, 1 means to move it

### Further Information

This will move every single item, including items that normally wouldn’t drop (such as enemy-only items), but still leaves Story Items. If you only want normally lootable items, use [MoveAllLootableItemsTo](MoveAllLootableItemsTo.md) or for story items use [MoveAllStoryItemsTo](MoveAllStoryItemsTo.md).

### Full Definitions

`call MoveAllItemsTo((GUIDSTRING)_FromObject, (GUIDSTRING)_ToObject, (INTEGER)_MoveEquippedArmor, (INTEGER)_MoveEquippedWeapons, (INTEGER)_ClearOriginalOwner, (INTEGER)_MoveVanityClothing)`

`call MoveAllItemsTo((GUIDSTRING)_FromObject, (GUIDSTRING)_ToObject, (INTEGER)_MoveEquippedArmor, (INTEGER)_MoveEquippedWeapons, (INTEGER)_ClearOriginalOwner)`

`call MoveAllItemsTo((GUIDSTRING)_FromObject, (GUIDSTRING)_ToObject)`

### Example(s)

```
PROC
PROC_Orin_RemoveAllItems()
AND
NOT DB_SavedOrinsInventory(1)
AND
NOT DB_GlobalFlag((FLAG)_State_OrinInTemple)
THEN
MoveAllItemsTo((CHARACTER)_Orin, (CHARACTER)_OrinDummy, 1, 1, 1, 1);
```

### See Also

- [MoveAllLootableItemsTo](MoveAllLootableItemsTo.md)
- [MoveAllStoryItemsTo](MoveAllStoryItemsTo.md)

### Links

- [BG3 Search Engine](https://bg3.norbyte.dev/search?q=type%3Aosiris+MoveAllItemsTo)
- [BG3 Modding Wiki](https://docs.baldursgate3.game/index.php?title=MoveAllItemsTo)
- [Source](https://docs.baldursgate3.game/index.php?title=MoveAllItemsTo)
