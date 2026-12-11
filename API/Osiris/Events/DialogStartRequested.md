### Description

Thrown whenever `_Player` tries to start a conversation with `_Target`.

- `_Target`: The object to which the conversation request is directed.
- `_Player`: The player that initiated the conversation

### Further Information

This event can only be thrown if the target can accept dialog requests, i.e. if [SetHasDialog](../Calls/SetHasDialog.md) is currently active.

### Full Definitions

`event DialogStartRequested((GUIDSTRING)_Target, (GUIDSTRING)_Player)`

### Example(s)

```
IF
DialogStartRequested(_, _Speaker)
AND
DB_DialogRequestCache_SpeakerList_Speakers(_DialogueResource, _ID, _Speaker, _SpeakerSlot)
AND
DialogSpeakerHasLines(_DialogueResource, _SpeakerSlot, 1)
AND
HasActiveStatusWithGroup(_Speaker, "SG_Invisible", 1)
THEN
RemoveStatusesWithGroup(_Speaker, "SG_Invisible", _Speaker);
```

### See Also

- [SetHasOsirisDialog](../Calls/SetHasOsirisDialog.md)

### Links

- [BG3 Search Engine](https://bg3.norbyte.dev/search?q=type%3Aosiris+DialogStartRequested)
- [BG3 Modding Wiki](https://docs.baldursgate3.game/index.php?title=DialogStartRequested)
- [Source](https://docs.baldursgate3.game/index.php?title=DialogStartRequested)
