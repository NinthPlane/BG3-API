### Description

Marks `_Target` as **a** **boss** character if `_Enabled` is **1**, unmarks `_Target` as a boss character if `_Enabled` is **0**.

### Full Definitions

`call SetIsBoss((GUIDSTRING)_Target, (INTEGER)_Enabled)`

### Example(s)

```
IF
FlagSet((FLAG)_Event_Enlarged, NULL_00000000-0000-0000-0000-000000000000,_)
THEN
SetIsBoss(_BroodingSovereign,1);
ApplyStatus(_BroodingSovereign, "UND_GLUT_ENRAGE", -1.0, 0, _BroodingSovereign);
```

### See Also

- [IsBoss](../Queries/IsBoss.md)

### Links

- [BG3 Search Engine](https://bg3.norbyte.dev/search?q=type%3Aosiris+SetIsBoss)
- [BG3 Modding Wiki](https://docs.baldursgate3.game/index.php?title=SetIsBoss)
- [Source](https://docs.baldursgate3.game/index.php?title=SetIsBoss)
