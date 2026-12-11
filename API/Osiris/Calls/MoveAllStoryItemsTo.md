### Description

A call to make all story items on an object move to another object, with the option to include equipped items.

Parameters:

- `_FromObject` - The GUID of the object to move the items from
- `_ToObject` - The GUID of the object to move the items to
- `_MoveEquippedItems` - Integer - 0 means to leave equipped armor where it is, 1 means to move it
- `_ClearOriginalOwner` - Integer - 0 means to leave the original owner of the item, 1 means to clear it

### Further Information

This will move only story items, and leave any other items. If you want to move everything, instead use [MoveAllItemsTo](MoveAllItemsTo.md), or for only normally lootable items, use [MoveAllLootableItemsTo](MoveAllLootableItemsTo.md).

### Full Definitions

`call MoveAllStoryItemsTo((GUIDSTRING)_FromObject, (GUIDSTRING)_ToObject, (INTEGER)_MoveEquippedItems, (INTEGER)_ClearOriginalOwner)`

### Example(s)

```
PROC
PROC_GLO_PartyMembers_TransferInventoryToPlayer((CHARACTER)_Companion,(CHARACTER)_Player, (STRING)_Reason)
AND
GetPosition(_Player,_X,_Y,_Z)
AND
CreateAt(LOOT_GEN_Backpack_A_Posed_A_47805d79-88f1-4933-86eb-f78f67cbc33f,_X,_Y,_Z,0,0,"",_BackPack)
THEN
DB_CompanionLeavingBackPack(_Companion,_Player,(ITEM)_BackPack);
MoveAllItemsTo(_Companion,_BackPack, 0, 0, 1, 0);
MoveAllStoryItemsTo(_Companion,_BackPack,1,1);
ToInventory(_BackPack,_Player);
PROC_GLO_PartyMembers_ShowPermanentLeaveMessage(_Player,_Reason);
```

### See Also

- [MoveAllLootableItemsTo](MoveAllLootableItemsTo.md)
- [MoveAllItemsTo](MoveAllItemsTo.md)

### Links

- [BG3 Search Engine](https://bg3.norbyte.dev/search?q=type%3Aosiris+MoveAllStoryItemsTo)
- [BG3 Modding Wiki](https://docs.baldursgate3.game/index.php?title=MoveAllStoryItemsTo)
- [Source](https://docs.baldursgate3.game/index.php?title=MoveAllStoryItemsTo)
