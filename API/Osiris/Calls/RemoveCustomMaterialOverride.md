### Description

Remove a custom material override (like the one applied by [AddCustomMaterialOverride](AddCustomMaterialOverride.md)). This call gets its data from entries in the ScriptMaterialOverridePresets and ScriptMaterialOverrideParameters UUID object editor tables.

**Parameters:**

- `_Object` - The target Object you want to remove the material Override from.
- `_Preset` - The UUID of the material to be removed (as a string).

### Full Definitions

`call RemoveCustomMaterialOverride((GUIDSTRING)_Object, (STRING)_Preset)`

### Example(s)

```
PROC
PROC_RevelryScene()
AND
DB_PartOfTheTeam(_Player)
AND
HasAppliedStatus(_Player, "PARTIAL_CEREMORPH", 1)
THEN
RemoveStatus(_Player, "PARTIAL_CEREMORPH", _Player);
RemoveCustomMaterialOverride(_Player, "398ca8ae-c3c0-47f5-8e45-d9402e198389");
```

### See Also

- [AddCustomMaterialOverride](AddCustomMaterialOverride.md)
- [ClearCustomMaterialOverrides](ClearCustomMaterialOverrides.md)

### Links

- [BG3 Search Engine](https://bg3.norbyte.dev/search?q=type%3Aosiris+RemoveCustomMaterialOverride)
- [BG3 Modding Wiki](https://docs.baldursgate3.game/index.php?title=RemoveCustomMaterialOverride)
- [Source](https://docs.baldursgate3.game/index.php?title=RemoveCustomMaterialOverride)
