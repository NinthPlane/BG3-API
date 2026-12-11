### Description

Override materials of an object or character. Used for visual changes, such as changing the character's eye from the Volo surgery. This call gets its data from entries in the ScriptMaterialOverridePresets and ScriptMaterialOverrideParameters UUID object editor tables.

**Parameters:**

- `_Object` - The target Object you want to apply the material Override to.
- `_Preset` - The UUID of the material to be applied (as a string).

### Full Definitions

`call AddCustomMaterialOverride((GUIDSTRING)_Object, (STRING)_Preset)`

### Example(s)

```
IF
DialogEnded((DIALOGRESOURCE)_VoloOperation,_ID)
AND
DB_DialogPlayers(_ID,_Player,_)
AND
GetFlag((FLAG)_LobotomyPatient,_Player,1)
THEN
ApplyStatus(_Player,"VOLO_ERSATZEYE",-1.0,1,_Volo);
AddCustomMaterialOverride(_Player, "dc46662a-d909-4df5-ad12-50a524150aff");
SetFlag((FLAG)_State_LeftAfterOperation);
```

### See Also

- [RemoveCustomMaterialOverride](RemoveCustomMaterialOverride.md)
- [ClearCustomMaterialOverrides](ClearCustomMaterialOverrides.md)

### Links

- [BG3 Search Engine](https://bg3.norbyte.dev/search?q=type%3Aosiris+AddCustomMaterialOverride)
- [BG3 Modding Wiki](https://docs.baldursgate3.game/index.php?title=AddCustomMaterialOverride)
- [Source](https://docs.baldursgate3.game/index.php?title=AddCustomMaterialOverride)
