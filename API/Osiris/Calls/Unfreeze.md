### Description

Makes story-frozen (via [Freeze](Freeze.md)) `_Character` no longer story-frozen.

### Full Definitions

`call Unfreeze((CHARACTER)_Character)`

### Example(s)

```
IF
ObjectTimerFinished((ITEM)_Item, "Timer_Delay")
AND
DB_AnimationWait(_Player, _Item)
THEN
Unfreeze(_Player);
```

### See Also

- [Freeze](Freeze.md)

### Links

- [BG3 Search Engine](https://bg3.norbyte.dev/search?q=type%3Aosiris+Unfreeze)
- [BG3 Modding Wiki](https://docs.baldursgate3.game/index.php?title=Unfreeze)
- [Source](https://docs.baldursgate3.game/index.php?title=Unfreeze)
