### Description

Set the Tadpole Tree of a specified `_Character` to be a specific state `_TadpoleTreeState`.

### Further Information

`_TadpoleTreeState` is 0, 1, or 2.

- 0 - Hidden - Tadpole Tree is not available in the UI
- 1 - Locked - Tadpole Tree can be selected, but player cannot unlock any Tadpole Powers
- 2 - Available - Tadpole Tree can be selected and powers can be unlocked when Tadpoles are available.

### Full Definitions

`call SetTadpoleTreeState((CHARACTER)_Character, (INTEGER)_TadpoleTreeState)`

### Example(s)

```
IF
DB_Tadpole_AllowUIEvents(1)
AND
DB_Tadpole_Activated(_Player)
AND
DB_GLO_TadpoleTreeEnabled(1)
AND
NOT DB_GLO_DaisyAccepted(_Player)
AND
IsTagged(_Player, (TAG)_ILLITHID, 1)
THEN
SetTadpoleTreeState(_Player,1);
```

### See Also

- [AddTadpole](AddTadpole.md)
- [AddTadpolePower](AddTadpolePower.md)
- [HasTadpolePower](../Queries/HasTadpolePower.md)
- [GetTadpolePowersCount](../Queries/GetTadpolePowersCount.md)

### Links

- [BG3 Search Engine](https://bg3.norbyte.dev/search?q=type%3Aosiris+SetTadpoleTreeState)
- [BG3 Modding Wiki](https://docs.baldursgate3.game/index.php?title=SetTadpoleTreeState)
- [Source](https://docs.baldursgate3.game/index.php?title=SetTadpoleTreeState)
