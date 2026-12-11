### Description

Use this to set `_Flag` on `_Object`.

For global flags, `_Object` can be set to NULL\_00000000-0000-0000-0000-000000000000 or simply call `SetFlag((FLAG)_Flag)`.

### Full Definitions

`call SetFlag((FLAG)_Flag, (GUIDSTRING)_Object, (INTEGER)_DialogInstance, (INTEGER)_SendFlagSetEventIfChanged)`

`call SetFlag((FLAG)_Flag, (GUIDSTRING)_Object, (INTEGER)_DialogInstance)`

`call SetFlag((FLAG)_Flag, (GUIDSTRING)_Object)`

`call SetFlag((FLAG)_Flag)`

### Example(s)

```
IF
StatusApplied(_Player, "HAV_SELUNEOINTMENT", _, _)
AND
DB_PartyMembers((CHARACTER)_Player)
THEN
SetFlag(_State_HasSeluneOintment, _Player);
```

### See Also

- [ClearFlag](ClearFlag.md)

### Links

- [BG3 Search Engine](https://bg3.norbyte.dev/search?q=type%3Aosiris+SetFlag)
- [BG3 Modding Wiki](https://docs.baldursgate3.game/index.php?title=SetFlag)
- [Source](https://docs.baldursgate3.game/index.php?title=SetFlag)
