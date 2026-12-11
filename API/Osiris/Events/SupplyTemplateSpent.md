### Description

An event thrown when a supply item template has been used.

Parameters:

- `_TemplateId` the template ID of the item.
- `_Amount` the amount of items used

### Full Definitions

`event SupplyTemplateSpent((GUIDSTRING)_TemplateId, (INTEGER)_Amount)`

### Example(s)

```
IF
SupplyTemplateSpent(_Template,_)
THEN
DB_Camp_LongRest_SupplySpent(_Template);
```

### Links

- [BG3 Search Engine](https://bg3.norbyte.dev/search?q=type%3Aosiris+SupplyTemplateSpent)
- [BG3 Modding Wiki](https://docs.baldursgate3.game/index.php?title=SupplyTemplateSpent)
- [Source](https://docs.baldursgate3.game/index.php?title=SupplyTemplateSpent)
