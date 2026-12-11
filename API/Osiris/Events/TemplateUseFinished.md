### Description

This Event fires when a character finishes using any instance of a given item root template.

E.g. When opening a door, it fires after the door is opened. When looting a container it fires after the loot window is closed. When reading a book, it fires after the readable window is closed.

The event returns what `_Item` was used, what `_ItemTemplate` it is an instance of, what `_Character` did the using, and `_Success` returns a 1 if the use was successful or a 0 if it was unsuccessful. E.g. using a door is not successful if the door is locked.

### Full Definitions

`event TemplateUseFinished((CHARACTER)_Character, (ITEMROOT)_ItemTemplate, (ITEM)_Item, (INTEGER)_Sucess)`

### Example(s)

```
IF
TemplateUseFinished((CHARACTER)_Player, _, _Moonlantern_Broken, 1)
AND
DB_Players(_Player)
THEN
PROC_GlobalSetFlagAndCache((FLAG)_Event_MoonlanternBroken);
```

### See Also

- [UseFinished](UseFinished.md)
- [UseStarted](UseStarted.md)
- [TemplateUseStarted](TemplateUseStarted.md)

### Links

- [BG3 Search Engine](https://bg3.norbyte.dev/search?q=type%3Aosiris+TemplateUseFinished)
- [BG3 Modding Wiki](https://docs.baldursgate3.game/index.php?title=TemplateUseFinished)
- [Source](https://docs.baldursgate3.game/index.php?title=TemplateUseFinished)
