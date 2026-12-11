### Description

Finds `_Amount` of items of the root template `_Template` in the inventory of `_Source` and party inventories accessible to them and moves them to the inventory of `_DestinationInventory`. If `_ShowNotification` is 1, a popup will be shown that an item was taken via magic pockets. If `_ClearOriginalOwner` is 1, the original owner will be cleared.

### Full Definitions

`call MagicPocketsMoveToByTemplate((GUIDSTRING)_Source, (ROOT)_Template, (INTEGER)_Amount, (GUIDSTRING)_DestinationInventory, (INTEGER)_ShowNotification, (INTEGER)_ClearOriginalOwner)`

### Example(s)

```
IF
FlagSet(_SocietyOfBrilliance_Event_GiveMushrooms, _Player, _)
AND
NOT DB_UND_SociectyOfBrilliance_GaveMushrooms("Tongue", _)
AND
TemplateGetCountInMagicPockets(_SocietyOfBrilliance_TongueOfMadness, (CHARACTER)_Player, _Count)
AND
_Count > 0
THEN
DB_UND_SociectyOfBrilliance_GaveMushrooms("Tongue", (ROOT)_SocietyOfBrilliance_TongueOfMadness);
MagicPocketsMoveToByTemplate(_Player, _SocietyOfBrilliance_TongueOfMadness, 1, _SocietyOfBrilliance_MindFlayer, 1, 1);
```

### See Also

- [SetMagicPocketsFlag](SetMagicPocketsFlag.md)
- [MagicPocketsDrop](MagicPocketsDrop.md)
- [MagicPocketsDropByTemplate](MagicPocketsDropByTemplate.md)
- [MagicPocketsDestroyLocalItemsByTemplate](MagicPocketsDestroyLocalItemsByTemplate.md)
- [MagicPocketsDestroyLocalItemsByTag](MagicPocketsDestroyLocalItemsByTag.md)
- [MagicPocketsMoveTo](MagicPocketsMoveTo.md)
- [MagicPocketsMoveToByTag](MagicPocketsMoveToByTag.md)
- [ClearMagicPocketsFlag](ClearMagicPocketsFlag.md)
- [IsInMagicPockets](../Queries/IsInMagicPockets.md)
- [TaggedItemsGetCountInMagicPockets](../Queries/TaggedItemsGetCountInMagicPockets.md)
- [TemplateGetCountInMagicPockets](../Queries/TemplateGetCountInMagicPockets.md)
- [StatStringGetCountInMagicPockets](../Queries/StatStringGetCountInMagicPockets.md)

### Links

- [BG3 Search Engine](https://bg3.norbyte.dev/search?q=type%3Aosiris+MagicPocketsMoveToByTemplate)
- [BG3 Modding Wiki](https://docs.baldursgate3.game/index.php?title=MagicPocketsMoveToByTemplate)
- [Source](https://docs.baldursgate3.game/index.php?title=MagicPocketsMoveToByTemplate)
