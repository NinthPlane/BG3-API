### Description

Removes the items and characters from the area entity referenced, but leave the terrain.

Parameters:

- `_LevelTemplate` - The area itself to “declutter”
- `_MoveAsideCharacters` - Integer - 0 means to remove the characters, 1 means to leave them there
- `_SendItemsToCamp` - Integer - 0 means to not move items to camp, 1 means to move them

### Further Information

Specifically for a Level Template, such as a Camp corner or a platform. If you need to look for an area within a trigger, instead use [DeclutterArea](DeclutterArea.md).

Items sent to camp will go to your camp chest.

### Full Definitions

`call DeclutterLevelTemplate((GUIDSTRING)_LevelTemplate, (INTEGER)_MoveAsideCharacters, (INTEGER)_SendItemsToCamp)`

### Example(s)

```
IF
LevelTemplateLoaded(_LevelTemplate)
AND
DB_Camp_LevelTemplateToDeclutter(_LevelTemplate)
THEN
DeclutterLevelTemplate(_LevelTemplate, 1, 1);
NOT DB_Camp_LevelTemplateToDeclutter(_LevelTemplate);
```

### See Also

- [DeclutterArea](DeclutterArea.md)

### Links

- [BG3 Search Engine](https://bg3.norbyte.dev/search?q=type%3Aosiris+DeclutterLevelTemplate)
- [BG3 Modding Wiki](https://docs.baldursgate3.game/index.php?title=DeclutterLevelTemplate)
- [Source](https://docs.baldursgate3.game/index.php?title=DeclutterLevelTemplate)
