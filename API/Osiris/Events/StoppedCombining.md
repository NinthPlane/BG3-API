### Description

This event is fired when a character is stopped from performing a combine action.

### Full Definitions

`event StoppedCombining((CHARACTER)_Character, (ITEM)_Item_1, (ITEM)_Item_2, (ITEM)_Item_3, (ITEM)_Item_4, (ITEM)_Item_5)`

### Example(s)

```
IF
StoppedCombining(_Player,_BeerSkullTub,_,_,_,_)
THEN
CharacterStopCrime((CHARACTER)_Player, "NoticedPoisoning", NULL_00000000-0000-0000-0000-000000000000);
```

### See Also

- [RequestCanCombine](RequestCanCombine.md)
- [Combined](Combined.md)
- [TemplatesCombined](TemplatesCombined.md)

### Links

- [BG3 Search Engine](https://bg3.norbyte.dev/search?q=type%3Aosiris+StoppedCombining)
- [BG3 Modding Wiki](https://docs.baldursgate3.game/index.php?title=StoppedCombining)
- [Source](https://docs.baldursgate3.game/index.php?title=StoppedCombining)
