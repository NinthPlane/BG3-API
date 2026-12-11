### Description

This event is thrown when the `_Item` with the specific `_ItemTemplate` defined is opened by a `_Character`.

### Full Definitions

`event TemplateOpening((ITEMROOT)_ItemTemplate, (ITEM)_Item, (CHARACTER)_Character)`

### Example(s)

```
IF
TemplateOpening(_, _Door, _)
AND
DB_TavernInvestigation_HalfElfDoors(_Door, _)
AND
QRY_OnlyOnce("Tavern_StartCollapse")
THEN
PROC_Tavern_StartCollapse();
```

### See Also

- [Opened](Opened.md)

### Links

- [BG3 Search Engine](https://bg3.norbyte.dev/search?q=type%3Aosiris+TemplateOpening)
- [BG3 Modding Wiki](https://docs.baldursgate3.game/index.php?title=TemplateOpening)
- [Source](https://docs.baldursgate3.game/index.php?title=TemplateOpening)
