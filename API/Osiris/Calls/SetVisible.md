### Description

Makes `_Object` invisible if `_Bool` is **0**, or visible if it is **1**. `_Object` can be a character or an item.

### Further Information

This is not the same as applying the **INVISIBLE** status. The character isn't visible on-screen, but gets no specific status. The engine simply hides them on screen.

Characters who are made invisible in this way have their physics disabled (i.e. they will not block arrow shots nor sight). They still occupy room on the AI-grid though, can still be hit with area-of-effect skills and surfaces, and will still be visible as far as the engine is concerned (e.g. they will still trigger [Saw](../Events/Saw.md) events).

### Full Definitions

`call SetVisible((GUIDSTRING)_Object, (INTEGER)_Bool)`

### Example(s)

```
IF
EntityEvent(_Bulette, "Bulette_StartIntro")
THEN
SetVisible(_Bulette, 1);
```

### Links

- [BG3 Search Engine](https://bg3.norbyte.dev/search?q=type%3Aosiris+SetVisible)
- [BG3 Modding Wiki](https://docs.baldursgate3.game/index.php?title=SetVisible)
- [Source](https://docs.baldursgate3.game/index.php?title=SetVisible)
