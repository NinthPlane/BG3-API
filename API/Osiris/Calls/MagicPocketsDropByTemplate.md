### Description

Finds up to `_Amount` of objects with the root template `_Root` in the inventory of `_Source` and party inventories accessible to them, and drops each at the the location of its respective topmost inventory owner.

### Full Definitions

`call MagicPocketsDropByTemplate((GUIDSTRING)_Source, (ROOT)_Root, (INTEGER)_Amount)`

### Example(s)

```
PROC
PROC_GLO_DropLockPicks((GUIDSTRING)_Character)
THEN
MagicPocketsDropByTemplate(_Character, _ThievesTools, 1);
```

### See Also

- [SetMagicPocketsFlag](SetMagicPocketsFlag.md)
- [MagicPocketsDrop](MagicPocketsDrop.md)
- [MagicPocketsDestroyLocalItemsByTemplate](MagicPocketsDestroyLocalItemsByTemplate.md)
- [MagicPocketsDestroyLocalItemsByTag](MagicPocketsDestroyLocalItemsByTag.md)
- [MagicPocketsMoveTo](MagicPocketsMoveTo.md)
- [MagicPocketsMoveToByTemplate](MagicPocketsMoveToByTemplate.md)
- [MagicPocketsMoveToByTag](MagicPocketsMoveToByTag.md)
- [ClearMagicPocketsFlag](ClearMagicPocketsFlag.md)
- [IsInMagicPockets](../Queries/IsInMagicPockets.md)
- [TaggedItemsGetCountInMagicPockets](../Queries/TaggedItemsGetCountInMagicPockets.md)
- [TemplateGetCountInMagicPockets](../Queries/TemplateGetCountInMagicPockets.md)
- [StatStringGetCountInMagicPockets](../Queries/StatStringGetCountInMagicPockets.md)

### Links

- [BG3 Search Engine](https://bg3.norbyte.dev/search?q=type%3Aosiris+MagicPocketsDropByTemplate)
- [BG3 Modding Wiki](https://docs.baldursgate3.game/index.php?title=MagicPocketsDropByTemplate)
- [Source](https://docs.baldursgate3.game/index.php?title=MagicPocketsDropByTemplate)
