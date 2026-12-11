### Description

The event is thrown when item gets destroyed. In the same frame, but later in execution order, [DestroyedBy](DestroyedBy.md) is sent. A few frames afterwards, [TemplateDestroyedBy](TemplateDestroyedBy.md) is sent.

- `_Item`: The item that is being destroyed.
- `_Destroyer`: The character that is destroying the item. Can be `NULL`
- `_DestroyerOwner`: The owner of the character that is destroying the item if it was a summon or party follower, otherwise `_Destroyer`
- `_StoryActionID`: the story action ID of the operation that destroyed the item.

### Full Definitions

`event DestroyingBy((ITEM)_Item, (CHARACTER)_Destroyer, (CHARACTER)_DestroyerOwner, (INTEGER)_StoryActionID)`

### Example(s)

```
IF
DestroyingBy(_OwlBear_Egg,_,_,_)
AND
DB_CurrentLevel("WLD_Main_A")
AND
NOT DB_PermaDefeated(_OwlBear)
AND
QRY_OnlyOnce("FOR_OwlBear_Enrage")
THEN
SetFlag((FLAG)_Owlbear_State_EnragedBecauseCubOrEggDefeated);
SetTag(_OwlBear,(TAG)_AI_USESPELL);
```

### See Also

- [IsDestroyed](../Queries/IsDestroyed.md)
- [DestroyedBy](DestroyedBy.md)

### Links

- [BG3 Search Engine](https://bg3.norbyte.dev/search?q=type%3Aosiris+DestroyingBy)
- [BG3 Modding Wiki](https://docs.baldursgate3.game/index.php?title=DestroyingBy)
- [Source](https://docs.baldursgate3.game/index.php?title=DestroyingBy)
