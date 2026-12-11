### Description

The game has removed `_Companion` from the party to make room for a new player avatar that is joining the game.

### Full Definitions

`event ForceDismissCompanion((CHARACTER)_Companion)`

### Example(s)

```
IF
ForceDismissCompanion(_Companion)
THEN
PROC_GLO_PartyMembers_Remove(_Companion, 1);
```

### See Also

- [UnregisterAsCompanion](../Calls/UnregisterAsCompanion.md)
- [RegisterAsCompanion](../Calls/RegisterAsCompanion.md)

### Links

- [BG3 Search Engine](https://bg3.norbyte.dev/search?q=type%3Aosiris+ForceDismissCompanion)
- [BG3 Modding Wiki](https://docs.baldursgate3.game/index.php?title=ForceDismissCompanion)
- [Source](https://docs.baldursgate3.game/index.php?title=ForceDismissCompanion)
