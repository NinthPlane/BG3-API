### Description

Restores the stores state of the Anubis tree.

Parameters:

- `_Character`

### Further Information

The Anubis state needs to first be saved using [SaveAnubisState](SaveAnubisState.md).

### Full Definitions

`call RestoreAnubisState((CHARACTER)_Character)`

### Example(s)

```
PROC
PROC_AnubisRestoreBaseConfig((CHARACTER)_Char)
AND
DB_AnubisConfigs(_Char, _DefaultConfig)
AND
DB_AnubisConfigs_CharacterSavedStates(_Char, _DefaultConfig)
THEN
RestoreAnubisState(_Char);
NOT DB_AnubisConfigs_CharacterSavedStates(_Char, _DefaultConfig);
```

### See Also

- [SaveAnubisState](SaveAnubisState.md)

### Links

- [BG3 Search Engine](https://bg3.norbyte.dev/search?q=type%3Aosiris+RestoreAnubisState)
- [BG3 Modding Wiki](https://docs.baldursgate3.game/index.php?title=RestoreAnubisState)
- [Source](https://docs.baldursgate3.game/index.php?title=RestoreAnubisState)
