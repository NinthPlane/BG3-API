### Description

Sent when a level template has been loaded.

Parameters:

- `_LevelTemplate`: The level template that got loaded.

### Further Information

- Level templates are use for multiple purposes
  - Dividing a main level into smaller chunks that are faster/easier to work on. When loading a main level, such as WLD\_Main\_A, you will get this event for every sublevel/level template embedded in it
  - It is possible to swap out one such level template for another, as happens during the morning → night swap of camp.
  - Platforms are also level templates, and hence for them you will also receive this event.

### Full Definitions

`event LevelTemplateLoaded((LEVELTEMPLATE)_LevelTemplate)`

### Example(s)

```
IF
LevelTemplateLoaded(_CampCorner)
AND
DB_ActiveCamp(_Camp)
AND
DB_Camp_PersonalCornerLevelTemplate(_Camp, _Camper, _CampCorner)
THEN
PROC_CampSwap_UpdateAnubisCampPos(_Camp, _Camper);
```

### See Also

- [LevelLoaded](LevelLoaded.md)
- [LoadLevelTemplate](../Calls/LoadLevelTemplate.md)
- [UnloadLevelTemplate](../Calls/UnloadLevelTemplate.md)

### Links

- [BG3 Search Engine](https://bg3.norbyte.dev/search?q=type%3Aosiris+LevelTemplateLoaded)
- [BG3 Modding Wiki](https://docs.baldursgate3.game/index.php?title=LevelTemplateLoaded)
- [Source](https://docs.baldursgate3.game/index.php?title=LevelTemplateLoaded)
