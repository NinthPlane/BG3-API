### Description

Makes the `_Character` Story-frozen. Story-frozen characters cannot move or perform in-game actions and skip turns in combat. They also do not play animations.

### Further Information

Make sure to unfreeze using call Unfreeze so as not to block the player for longer than intended.

This is unrelated to the gameplay **FROZEN** status.

### Full Definitions

`call Freeze((CHARACTER)_Character)`

### Example(s)

```
PROC
PROC_ForgeStartOpen((CHARACTER)_Player, (ITEM)_Item)
THEN
Freeze(_Player);
```

### See Also

- [Unfreeze](Unfreeze.md)

### Links

- [BG3 Search Engine](https://bg3.norbyte.dev/search?q=type%3Aosiris+Freeze)
- [BG3 Modding Wiki](https://docs.baldursgate3.game/index.php?title=Freeze)
- [Source](https://docs.baldursgate3.game/index.php?title=Freeze)
