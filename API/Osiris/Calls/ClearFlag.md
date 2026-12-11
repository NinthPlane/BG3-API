### Description

Use this to clear `_Flag` from `_Object`.

For global flags, `_Object` can be set to NULL\_00000000-0000-0000-0000-000000000000 or simply call `ClearFlag((FLAG)_Flag)`.

### Full Definitions

`call ClearFlag((FLAG)_Flag, (GUIDSTRING)_Object, (INTEGER)_DialogInstance, (INTEGER)_SendFlagClearEventIfChanged)`

`call ClearFlag((FLAG)_Flag, (GUIDSTRING)_Object, (INTEGER)_DialogInstance)`

`call ClearFlag((FLAG)_Flag, (GUIDSTRING)_Object)`

`call ClearFlag((FLAG)_Flag)`

### Example(s)

```
IF
DestroyedBy(_DangerousBook_Tome, _, _, _)
AND
DB_Players(_Player)
AND
GetFlag((FLAG)_DangerousBook_State_BookOwner, _Player, 1)
THEN
ClearFlag((FLAG)_DangerousBook_State_BookOwner, _Player);
ClearFlag((FLAG)_DangerousBook_State_Bound, NULL_00000000-0000-0000-0000-000000000000);
```

### See Also

- [SetFlag](SetFlag.md)

### Links

- [BG3 Search Engine](https://bg3.norbyte.dev/search?q=type%3Aosiris+ClearFlag)
- [BG3 Modding Wiki](https://docs.baldursgate3.game/index.php?title=ClearFlag)
- [Source](https://docs.baldursgate3.game/index.php?title=ClearFlag)
