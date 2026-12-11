### Description

Sets or clears the **story item** flag on an item. When an item is a story item, the following special behaviors apply to it:

- it cannot be marked as wares, nor can any container that contains it be marked as wares, nor can it be added to the wares when picking it up
- it is marked as a quest item in the UI
- it cannot be traded to an NPC, and NPCs won't sell it either
- NPCs will never consume the item (e.g. in combat)
- When a trader NPC dies, its inventory will normally be culled except for the top five most expensive items. Story items, however, will never be deleted in this process.

### Further Information

An item can also be marked as a story item in the properties of the item via the editor's sidebar.

### Full Definitions

`call SetStoryItem((ITEM)_Item, (INTEGER)_Bool)`

### Example(s)

```
IF
AddedTo(_Treasures_Gauntlets, _)
AND
NOT DB_PermaDefeated(_Helsik)
THEN
SetStoryItem(_Treasures_Gauntlets, 1);
```

### See Also

- [IsStoryItem](../Queries/IsStoryItem.md)

### Links

- [BG3 Search Engine](https://bg3.norbyte.dev/search?q=type%3Aosiris+SetStoryItem)
- [BG3 Modding Wiki](https://docs.baldursgate3.game/index.php?title=SetStoryItem)
- [Source](https://docs.baldursgate3.game/index.php?title=SetStoryItem)
