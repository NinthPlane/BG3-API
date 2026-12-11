### Description

Dynamically load a level template.

Parameters:

- `_LevelTemplate`: the level template instance to load

### Further Information

You can load a level template either because

- you previously unloaded it using call UnloadLevelTemplate
- the level template’s `Starting Loaded` property in the editor side bar was deselected, so it does not get loaded by default

You cannot specify the position of a level template, it gets loaded where it was placed in the editor.

### Full Definitions

`call LoadLevelTemplate((LEVELTEMPLATE)_LevelTemplate)`

### Example(s)

```
// Swap the happy/illusion version of the hag swap with the evil/real one
PROC
PROC_HAG_ForestIllusion_DoSwap()
THEN
UnloadLevelTemplate(_LT_WLD_Hag);
LoadLevelTemplate(_LT_WLD_Hag_Swamp_Evil);
```

### See Also

- [LevelTemplateLoaded](../Events/LevelTemplateLoaded.md)
- [UnloadLevelTemplate](UnloadLevelTemplate.md)

### Links

- [BG3 Search Engine](https://bg3.norbyte.dev/search?q=type%3Aosiris+LoadLevelTemplate)
- [BG3 Modding Wiki](https://docs.baldursgate3.game/index.php?title=LoadLevelTemplate)
- [Source](https://docs.baldursgate3.game/index.php?title=LoadLevelTemplate)
