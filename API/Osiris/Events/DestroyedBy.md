### Description

Thrown when item gets destroyed. [DestroyingBy](DestroyingBy.md) is sent shortly before that in the same frame.

- `_Item`: The item that was destroyed.
- `_Destroyer`: The character that destroyed the item. Can be `NULL`
- `_DestroyerOwner`: The owner of the character that destroyed the item if it was a summon or party follower, otherwise `_Destroyer`
- `_StoryActionID`: the story action ID of the operation that destroyed the item.

### Full Definitions

`event DestroyedBy((ITEM)_Item, (CHARACTER)_Destroyer, (CHARACTER)_DestroyerOwner, (INTEGER)_StoryActionID)`

### Example(s)

```
IF
DestroyedBy((ITEM)_MageHandBox, _, _, _)
THEN
PROC_CRE_General_SpawnMageHandGremishka();

PROC
PROC_CRE_General_SpawnMageHandGremishka()
AND
QRY_OnlyOnce("CRE_General_MageHandGremishkaSpawned")
THEN
PROC_CRE_General_MageHandKidsMoveAway(); //Only happens once
NOT DB_HasItemEvent((ITEM)_MageHandBox, (FLAG)_General_State_HasMageHandBox);
SetFlag((FLAG)_General_State_MageHandBoxUnlocked);
PROC_CRE_General_MageHandGremishkaAppears();
PROC_TryStartAD((DIALOGRESOURCE)_AD_MageHandKidLaughingAtPlayer, _MageHandKid01);
```

### See Also

- [IsDestroyed](../Queries/IsDestroyed.md)
- [DestroyingBy](DestroyingBy.md)

### Links

- [BG3 Search Engine](https://bg3.norbyte.dev/search?q=type%3Aosiris+DestroyedBy)
- [BG3 Modding Wiki](https://docs.baldursgate3.game/index.php?title=DestroyedBy)
- [Source](https://docs.baldursgate3.game/index.php?title=DestroyedBy)
