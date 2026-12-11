### Description

Opens a message box `_Message` for the specified `_Character`.

### Full Definitions

`call OpenMessageBox((CHARACTER)_Character, (STRING)_Message)`

### Example(s)

```
IF
UseFinished(_Character, (ITEM)_Door, 1)
THEN
OpenMessageBox(_Character, "ReadyCheck_PartyMemberNotReady");
```

### See Also

- [MessageBoxClosed](../Events/MessageBoxClosed.md)
- [MessageBoxYesNoClosed](../Events/MessageBoxYesNoClosed.md)
- [OpenMessageBoxYesNo](OpenMessageBoxYesNo.md)

### Links

- [BG3 Search Engine](https://bg3.norbyte.dev/search?q=type%3Aosiris+OpenMessageBox)
- [BG3 Modding Wiki](https://docs.baldursgate3.game/index.php?title=OpenMessageBox)
- [Source](https://docs.baldursgate3.game/index.php?title=OpenMessageBox)
