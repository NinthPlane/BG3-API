### Description

Destroys up to `_Count` instances of the root template `_ItemTemplate` that are in `_Object`'s inventory. `_Object` can either be a character or a container object. If `_Object` has fewer than the specified number of `_ItemTemplate` items, the ones it has are still destroyed.

### Full Definitions

`call TemplateRemoveFrom((ITEMROOT)_ItemTemplate, (GUIDSTRING)_Object, (INTEGER)_Count)`

### Example(s)

```
IF
CastedSpell(_Baelen, "MushroomHunter_MistyStep", _, _, _)
THEN
TemplateRemoveFrom(_Scroll_MistyStep, _Baelen, 1);
```

### See Also

- [TemplateAddTo](TemplateAddTo.md)

### Links

- [BG3 Search Engine](https://bg3.norbyte.dev/search?q=type%3Aosiris+TemplateRemoveFrom)
- [BG3 Modding Wiki](https://docs.baldursgate3.game/index.php?title=TemplateRemoveFrom)
- [Source](https://docs.baldursgate3.game/index.php?title=TemplateRemoveFrom)
