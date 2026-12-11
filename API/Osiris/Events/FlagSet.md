### Description

Thrown when `_Flag` is set on `_Speaker` in the `_DialogInstance`.

### Full Definitions

`event FlagSet((FLAG)_Flag, (GUIDSTRING)_Speaker, (INTEGER)_DialogInstance)`

### Example(s)

```
IF
FlagSet((FLAG)_Ravengard_State_Defeated,_,_)
THEN
PROC_CancelRelationshipDialog((CHARACTER)_Player_Wyll,(DIALOGRESOURCE)_Wyll_InParty,_Event_TalkedAboutHeart);
```

### See Also

- [GetFlag](../Queries/GetFlag.md)
- [FlagCleared](FlagCleared.md)

### Links

- [BG3 Search Engine](https://bg3.norbyte.dev/search?q=type%3Aosiris+FlagSet)
- [BG3 Modding Wiki](https://docs.baldursgate3.game/index.php?title=FlagSet)
- [Source](https://docs.baldursgate3.game/index.php?title=FlagSet)
