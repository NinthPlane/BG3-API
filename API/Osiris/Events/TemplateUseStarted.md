### Description

This event fires when the player starts using any instance of a given Root Template.

The Event returns the `_Character` using it, the `_ItemTemplate` of the item being used, and the specific instance of it as `_Item`.

### Full Definitions

`event TemplateUseStarted((CHARACTER)_Character, (ITEMROOT)_ItemTemplate, (ITEM)_Item)`

### Example(s)

```
IF
TemplateUseStarted(_,(ITEMROOT)_RichClock,_Clock)
THEN
PROC_TryStartAD((DIALOGRESOURCE)_AD_RichClock,_Clock);
```

### See Also

- [UseFinished](UseFinished.md)
- [UseStarted](UseStarted.md)
- [TemplateUseFinished](TemplateUseFinished.md)

### Links

- [BG3 Search Engine](https://bg3.norbyte.dev/search?q=type%3Aosiris+TemplateUseStarted)
- [BG3 Modding Wiki](https://docs.baldursgate3.game/index.php?title=TemplateUseStarted)
- [Source](https://docs.baldursgate3.game/index.php?title=TemplateUseStarted)
