### Description

Saves the state of the Anubis tree.

Parameters:

- `_Character`: the character for whom the state is saved

### Further Information

The state can be restored with [RestoreAnubisState](RestoreAnubisState.md).

### Full Definitions

`call SaveAnubisState((CHARACTER)_Character)`

### Example(s)

```
// Save state if base anubis behaviour and override with new config if needed
PROC
PROC_OverrideAnubisConfig_Internal((CHARACTER)_Char, (STRING)_AnubisConfig)
AND
DB_AnubisConfigs(_Char, _AssignedAnubisConfig)
AND
GetAnubisConfig(_Char, _AssignedAnubisConfig)
AND
_AnubisConfig != _AssignedAnubisConfig
THEN
SaveAnubisState(_Char);
DB_AnubisConfigs_CharacterSavedStates(_Char, _AssignedAnubisConfig);
PROC_AnubisConfigs_DelayAssignment(_Char, _AnubisConfig);
```

### See Also

- [RestoreAnubisState](RestoreAnubisState.md)

### Links

- [BG3 Search Engine](https://bg3.norbyte.dev/search?q=type%3Aosiris+SaveAnubisState)
- [BG3 Modding Wiki](https://docs.baldursgate3.game/index.php?title=SaveAnubisState)
- [Source](https://docs.baldursgate3.game/index.php?title=SaveAnubisState)
