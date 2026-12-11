### Description

Sent when a character starts fleeing

Parameters:

- `_Character`: The one who flees.

### Further Information

This call refers to fleeing as running to a certain distance, not the fleeing mechanic that allows the party to escape combat by teleporting away.

### Full Definitions

`event StartedFleeing((CHARACTER)_Character)`

### Example(s)

```
IF
StartedFleeing(_Character)
THEN
DB_Fleeing(_Character);
```

### See Also

- [FleeFrom](../Calls/FleeFrom.md)
- [FleeFromObject](../Calls/FleeFromObject.md)

### Links

- [BG3 Search Engine](https://bg3.norbyte.dev/search?q=type%3Aosiris+StartedFleeing)
- [BG3 Modding Wiki](https://docs.baldursgate3.game/index.php?title=StartedFleeing)
- [Source](https://docs.baldursgate3.game/index.php?title=StartedFleeing)
