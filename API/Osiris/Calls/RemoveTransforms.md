### Description

Removes all applied transforms from a character or item - either applied by call Transform or coming from a shapeshift status. Shapeshift statuses will be removed.

### Full Definitions

`call RemoveTransforms((GUIDSTRING)_Object)`

### Example(s)

```
PROC
PROC_LastJusticiar_RevealJusticiar()
THEN
NOT DB_LastJusticiar_Appeared(1);
RemoveTransforms(_LastJusticiar);
PROC_SetRelationToPlayers((FACTION)_SHA_LastJusticiar, 0);
```

### See Also

- [Transform](Transform.md)

### Links

- [BG3 Search Engine](https://bg3.norbyte.dev/search?q=type%3Aosiris+RemoveTransforms)
- [BG3 Modding Wiki](https://docs.baldursgate3.game/index.php?title=RemoveTransforms)
- [Source](https://docs.baldursgate3.game/index.php?title=RemoveTransforms)
