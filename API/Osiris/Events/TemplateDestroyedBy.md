### Description

The event is sent when item gets destroyed a few frames after the item throws [DestroyingBy](DestroyingBy.md) and [DestroyedBy](DestroyedBy.md) events.

- `_ItemTemplate`: Root template of the destroyed item.
- `_Item`: The item that was destroyed.
- `_Destroyer`: The character that destroyed the item.
- `_DestroyerOwner`: The owner of the character that destroyed the item if it was a summon or party follower, otherwise `_Destroyer`
- `_StoryActionID`: the story action ID of the operation that destroyed the item.

### Full Definitions

`event TemplateDestroyedBy((ITEMROOT)_ItemTemplate, (ITEM)_Item, (CHARACTER)_Destroyer, (CHARACTER)_DestroyerOwner, (INTEGER)_StoryActionID)`

### Example(s)

```
IF 
TemplateDestroyedBy(_Platform_SpiderWeb, _Web, _Player, _,_)
AND
DB_InRegion(_Player, _Bottomless_Queen_WebArea)
AND
NOT DB_PermaDefeated((CHARACTER)_SpiderQueen)
THEN
PROC_RegisterInvestigationCrime_Matriarch(_Player);
```

### Links

- [BG3 Search Engine](https://bg3.norbyte.dev/search?q=type%3Aosiris+TemplateDestroyedBy)
- [BG3 Modding Wiki](https://docs.baldursgate3.game/index.php?title=TemplateDestroyedBy)
- [Source](https://docs.baldursgate3.game/index.php?title=TemplateDestroyedBy)
