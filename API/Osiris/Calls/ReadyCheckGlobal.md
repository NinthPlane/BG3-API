### Description

Allows you to request a ready check for all connected users.

- `_EventId` - A custom event id that will be used in the callback for when it succeeds of fails.
- `_TranslationId` - Which translated string should be used for the ready check. You can find these in the **TranslatedStringKey** Editor under **ReadyChecks\_Descriptions**.
- `_Force` - If the ready check should ignore any conditional checks or not.
  - Ignores: osiris call `SetReadyCheckBlocked` and characters in dialog
- `_Initiator` - Who initiated the ready check.

### Full Definitions

`call ReadyCheckGlobal((STRING)_EventId, (STRING)_TranslationId, (INTEGER)_Force, (CHARACTER)_Initiator)`

### Example(s)

```
IF
UseStarted(_TeleportingPlayer, _Portal)
THEN
ReadyCheckGlobal("Return_ReadyCheck", "Leaving_ReadyCheck", 0, (CHARACTER)_TeleportingPlayer);
```

### See Also

- [ReadyCheckSpecific](ReadyCheckSpecific.md)
- [ReadyCheckCancel](ReadyCheckCancel.md)

### Links

- [BG3 Search Engine](https://bg3.norbyte.dev/search?q=type%3Aosiris+ReadyCheckGlobal)
- [BG3 Modding Wiki](https://docs.baldursgate3.game/index.php?title=ReadyCheckGlobal)
- [Source](https://docs.baldursgate3.game/index.php?title=ReadyCheckGlobal)
