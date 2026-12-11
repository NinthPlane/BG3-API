### Description

The same as event Combined, but takes in templates instead of an `(ITEM)` it takes in an `(ITEMROOT)`parameter instead.

### Full Definitions

`event TemplatesCombined((ITEMROOT)_Template_1, (ITEMROOT)_Template_2, (ITEMROOT)_Template_3, (ITEMROOT)_Template_4, (ITEMROOT)_Template_5, (CHARACTER)_Character, (ITEM)_NewItem)`

### Example(s)

```
IF
TemplatesCombined(_IncompleteMasterwork_Furnace, _SussurBark, _, _, _, _Player, _NewFurnace)
AND
DB_IncompleteMasterwork_ForgingFurnace(_Furnace)
THEN
NOT DB_IncompleteMasterwork_ForgingFurnace(_Furnace);
DB_IncompleteMasterwork_ForgingFurnace(_NewFurnace);
PROC_TryStartAD(_IncompleteMasterwork_PAD_ForgeAndBarkCombined, _Player);
```

### See Also

- [RequestCanCombine](RequestCanCombine.md)
- [Combined](Combined.md)
- [StoppedCombining](StoppedCombining.md)

### Links

- [BG3 Search Engine](https://bg3.norbyte.dev/search?q=type%3Aosiris+TemplatesCombined)
- [BG3 Modding Wiki](https://docs.baldursgate3.game/index.php?title=TemplatesCombined)
- [Source](https://docs.baldursgate3.game/index.php?title=TemplatesCombined)
