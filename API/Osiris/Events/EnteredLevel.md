### Description

This event is sent for every character and item that enters the active level ([LevelLoaded](LevelLoaded.md)), or the level currently being loaded.

Parameters:

- `_Object`: the character or item that entered the level
- `_ObjectRootTemplate`: the root template of the character/item
- `_Level`: the name of the level in which the entity got loaded

### Further Information

This event fires in all cases where a character/item enters a level, e.g. when

- initially loading into a level, all items/characters in that level enter it
- dynamically loading a level template for the first time ([LoadLevelTemplate](../Calls/LoadLevelTemplate.md))
- teleporting a global entity from another level to the current one ([TeleportTo](../Calls/TeleportTo.md))
- spawning a new character/item (e.g. [CreateAt](../Queries/CreateAt.md), or spawning a summon)

This event does not fire for entities already in a level when loading a savegame, or when returning to a level that you already visited.

### Full Definitions

`event EnteredLevel((GUIDSTRING)_Object, (ROOT)_ObjectRootTemplate, (STRING)_Level)`

### Example(s)

```
IF
EnteredLevel(_SkeletonSpawn, _Undead_Skeleton_Blood, "CTY_Main_A")
AND
DB_LOW_BhaalTemple_Skeletons_AddToCombatCounter(1)
THEN
DB_GLO_DefeatCounter(_SkeletonSpawn, "LOW_BhaalTemple_CombatWin_Counter");
```

### See Also

- [LeftLevel](LeftLevel.md)
- [LevelLoaded](LevelLoaded.md)

### Links

- [BG3 Search Engine](https://bg3.norbyte.dev/search?q=type%3Aosiris+EnteredLevel)
- [BG3 Modding Wiki](https://docs.baldursgate3.game/index.php?title=EnteredLevel)
- [Source](https://docs.baldursgate3.game/index.php?title=EnteredLevel)
