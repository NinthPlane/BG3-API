### Description

Allows you to request a ready check for specific characters (which will use their users).

- `_EventId` - A custom event id that will be used in the callback for when it succeeds of fails.
- `_TranslationId` - Which translated string should be used for the ready check. You can find these in the TranslatedStringKey Editor under ReadyChecks\_Descriptions.
- `_Force` - If the ready check should ignore any conditional checks or not.
  - Ignores: [SetReadyCheckBlocked](SetReadyCheckBlocked.md) and characters in dialog
- `_Initiator` - Who initiated the ready check.
- `_Character1` - Optional additional character.
- `_Character2` - See above.
- `_Character3` - See above.

### Full Definitions

`call ReadyCheckSpecific((STRING)_EventId, (STRING)_TranslationId, (INTEGER)_Force, (CHARACTER)_Initiator, (CHARACTER)_Character1, (CHARACTER)_Character2, (CHARACTER)_Character3)`

### Example(s)

```
PROC
PROC_UND_EbonLake_ReadyCheckSpecific((CHARACTER)_Player, (CHARACTER)_Player2, (CHARACTER)_Player3, (CHARACTER)_Player4)
AND
_Player2 != NULL_00000000-0000-0000-0000-000000000000
THEN
ReadyCheckSpecific("ReadyCheck_EbonLake", "ReadyCheck_EbonLake", 0, _Player, _Player2, _Player3, _Player4);
```

### See Also

- [ReadyCheckGlobal](ReadyCheckGlobal.md)
- [ReadyCheckCancel](ReadyCheckCancel.md)
- [SetReadyCheckBlocked](SetReadyCheckBlocked.md)

### Links

- [BG3 Search Engine](https://bg3.norbyte.dev/search?q=type%3Aosiris+ReadyCheckSpecific)
- [BG3 Modding Wiki](https://docs.baldursgate3.game/index.php?title=ReadyCheckSpecific)
- [Source](https://docs.baldursgate3.game/index.php?title=ReadyCheckSpecific)
