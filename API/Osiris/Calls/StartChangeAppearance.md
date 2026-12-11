### Description

A call that starts the limited version of Character Creation intended for Magic Mirror.

### Full Definitions

`call StartChangeAppearance((GUIDSTRING)_Target)`

### Example(s)

```
IF
DialogEnded((DIALOGRESOURCE)_MagicMirror,_ID)
AND
DB_DialogPlayers(_ID,_Player,1)
THEN
StartChangeAppearance(_Player);
```

### See Also

- [ChangeAppearanceCompleted](../Events/ChangeAppearanceCompleted.md)
- [ChangeAppearanceCancelled](../Events/ChangeAppearanceCancelled.md)

### Links

- [BG3 Search Engine](https://bg3.norbyte.dev/search?q=type%3Aosiris+StartChangeAppearance)
- [BG3 Modding Wiki](https://docs.baldursgate3.game/index.php?title=StartChangeAppearance)
- [Source](https://docs.baldursgate3.game/index.php?title=StartChangeAppearance)
