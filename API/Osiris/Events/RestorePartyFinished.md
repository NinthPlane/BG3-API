### Description

Is thrown when the [RestoreParty](../Calls/RestoreParty.md) call finishes.

### Full Definitions

`event RestorePartyFinished()`

### Example(s)

```
IF
RestorePartyFinished()
AND
DB_RestorePartyRequest(1)
AND
DB_QueuedStatuses(_Char, _Status)
THEN
NOT DB_RestorePartyRequest(1);
ApplyStatus(_Char, _Status,-1.0,1,NULL_00000000-0000-0000-0000-000000000000);
```

### See Also

- [RestoreParty](../Calls/RestoreParty.md)

### Links

- [BG3 Search Engine](https://bg3.norbyte.dev/search?q=type%3Aosiris+RestorePartyFinished)
- [BG3 Modding Wiki](https://docs.baldursgate3.game/index.php?title=RestorePartyFinished)
- [Source](https://docs.baldursgate3.game/index.php?title=RestorePartyFinished)
