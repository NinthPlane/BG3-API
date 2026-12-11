### Description

This calls marks an item as “interesting” to a specific NPC. This means that in combat AI will try to prioritize hitting this item with attacks & spells.

### Full Definitions

`call AiAddInterestingItem((CHARACTER)_Character, (ITEM)_Item)`

### Example(s)

```
PROC
PROC_DruidAttack_Init()
AND
DB_DruidAttack_Druids(_Druid, _, _)
THEN
AiAddInterestingItem(_Druid, _PrisonMainDoor);
```

### See Also

- [AiRemoveInterestingItem](AiRemoveInterestingItem.md)

### Links

- [BG3 Search Engine](https://bg3.norbyte.dev/search?q=type%3Aosiris+AiAddInterestingItem)
- [BG3 Modding Wiki](https://docs.baldursgate3.game/index.php?title=AiAddInterestingItem)
- [Source](https://docs.baldursgate3.game/index.php?title=AiAddInterestingItem)
