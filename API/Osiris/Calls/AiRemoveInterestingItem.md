### Description

If `_Item` was previously marked as “interesting” for `_Character` via [AiAddInterestingItem](AiAddInterestingItem.md), then it can be unmarked via this call.

### Full Definitions

`call AiRemoveInterestingItem((CHARACTER)_Character, (ITEM)_Item)`

### Example(s)

```
IF
Unlocked(_PrisonMainDoor, _, _)
AND
IsDestroyed(_PrisonMainDoor, 0)
AND
DB_DruidAttack_Druids(_Druid, _, _)
THEN
AiRemoveInterestingItem(_Druid, _PrisonMainDoor);
```

### See Also

- [AiAddInterestingItem](AiAddInterestingItem.md)

### Links

- [BG3 Search Engine](https://bg3.norbyte.dev/search?q=type%3Aosiris+AiRemoveInterestingItem)
- [BG3 Modding Wiki](https://docs.baldursgate3.game/index.php?title=AiRemoveInterestingItem)
- [Source](https://docs.baldursgate3.game/index.php?title=AiRemoveInterestingItem)
