### Description

This event is fired when items are successfully combined together.

Eg:

- Combining a Sussur Flower with the energy generator at the Arcane Tower in the Underdark.
- Combining poison with the Booze Tub at the Goblin Camp.

### Further Information

- `_Character` represents the character who combined the items.
- `_NewItem` represents the new item that is created after the combination. (the end product of the combination is defined in the Stats Editor under ItemCombos)
- `_Item_1` to `_Item_5` represent the items that are used when the combination is performed.

### Full Definitions

`event Combined((ITEM)_Item_1, (ITEM)_Item_2, (ITEM)_Item_3, (ITEM)_Item_4, (ITEM)_Item_5, (CHARACTER)_Character, (ITEM)_NewItem)`

### Example(s)

```
IF
Combined(_BeerSkullTub,_Poison,_,_,_,_Player,_)
AND
DB_GOB_GoblinToast_CombineCachedFlag(_Flag)
THEN
SetFlag((FLAG)_Flag, NULL_00000000-0000-0000-0000-000000000000, 0);
SetFlag((FLAG)_Quest_BeerPoisoned, NULL_00000000-0000-0000-0000-000000000000, 0);
SetFlag((FLAG)_Quest_Poisoner, _Player, 0);
```

### See Also

- [RequestCanCombine](RequestCanCombine.md)
- [TemplatesCombined](TemplatesCombined.md)
- [StoppedCombining](StoppedCombining.md)

### Links

- [BG3 Search Engine](https://bg3.norbyte.dev/search?q=type%3Aosiris+Combined)
- [BG3 Modding Wiki](https://docs.baldursgate3.game/index.php?title=Combined)
- [Source](https://docs.baldursgate3.game/index.php?title=Combined)
