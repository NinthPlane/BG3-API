### Description

Depending on whether `_Value` is `0` or `1`, attaches or detaches `_OwnerObject` to/from the AI-grid.

By default, all objects are attached to the AI-grid. When an object is detached:

- it remains active: its behaviour script reactions and Anubis scripting will run, and statuses on this character will keep ticking;
- it will keep receiving events;
- it won't take up room on the AI-grid: other items/characters can occupy the space where the object was located;
- it can’t be targeted.

### Full Definitions

`call SetDetached((GUIDSTRING)_OwnerObject, (INTEGER)_Value)`

### Example(s)

```
IF
DB_UnfortunateGnome_OnWindMill(_Character)
AND
NOT DB_GlobalFlag(_UnfortunateGnome_State_Still)
THEN
SetDetached(_Character, 1);
```

### See Also

- [SetVisible](SetVisible.md)
- [SetOnStage](SetOnStage.md)

### Links

- [BG3 Search Engine](https://bg3.norbyte.dev/search?q=type%3Aosiris+SetDetached)
- [BG3 Modding Wiki](https://docs.baldursgate3.game/index.php?title=SetDetached)
- [Source](https://docs.baldursgate3.game/index.php?title=SetDetached)
