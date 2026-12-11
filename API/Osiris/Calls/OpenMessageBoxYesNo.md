### Description

Opens a message box `_Message` requiring a yes/no response, for the specified `_Character`.

### Full Definitions

`call OpenMessageBoxYesNo((CHARACTER)_Character, (STRING)_Message)`

### Example(s)

```
QRY
QRY_REALLY_BlockFastTravel(_TravellingPlayer)
AND
CharacterGetOwner(_PLA_StuckHalfElf, _Owner)
AND
IsPartyFollower(_PLA_StuckHalfElf, 1)
AND
QRY_PLA_StuckHalfElf_ShouldBlockFastTravel(_TravellingPlayer, _Owner)
THEN
OpenMessageBoxYesNo(_Owner, "PLA_Message_RemoveStuckElfFromParty");
```

### See Also

- [OpenMessageBox](OpenMessageBox.md)
- [MessageBoxClosed](../Events/MessageBoxClosed.md)
- [MessageBoxYesNoClosed](../Events/MessageBoxYesNoClosed.md)

### Links

- [BG3 Search Engine](https://bg3.norbyte.dev/search?q=type%3Aosiris+OpenMessageBoxYesNo)
- [BG3 Modding Wiki](https://docs.baldursgate3.game/index.php?title=OpenMessageBoxYesNo)
- [Source](https://docs.baldursgate3.game/index.php?title=OpenMessageBoxYesNo)
