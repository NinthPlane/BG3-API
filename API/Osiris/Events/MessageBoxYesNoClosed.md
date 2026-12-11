### Description

Thrown when a message box has been closed with a yes or no response.

### Further Information

Yes = 1, No = 0.

### Full Definitions

`event MessageBoxYesNoClosed((CHARACTER)_Character, (STRING)_Message, (INTEGER)_Result)`

### Example(s)

```
IF
MessageBoxYesNoClosed(_Owner, "PLA_Message_RemoveStuckElfFromParty", 1)
THEN
PROC_RemovePartyFollower(_PLA_StuckHalfElf);
```

### See Also

- [MessageBoxClosed](MessageBoxClosed.md)
- [OpenMessageBox](../Calls/OpenMessageBox.md)
- [OpenMessageBoxYesNo](../Calls/OpenMessageBoxYesNo.md)

### Links

- [BG3 Search Engine](https://bg3.norbyte.dev/search?q=type%3Aosiris+MessageBoxYesNoClosed)
- [BG3 Modding Wiki](https://docs.baldursgate3.game/index.php?title=MessageBoxYesNoClosed)
- [Source](https://docs.baldursgate3.game/index.php?title=MessageBoxYesNoClosed)
