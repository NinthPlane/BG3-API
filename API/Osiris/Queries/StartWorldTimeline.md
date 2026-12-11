### Description

Starts a **world timeline** `_Dialog` dialogue within `_Trigger`.

Return Values:

- `_Success`: returns 1 if the dialogue successfully started, 0 otherwise.
- `_DialogID`: returns a dialogue instance ID, if the timeline dialogue started successfully.

### Further Information

Fails if `_Dialog` or `_Trigger` are NULL or invalid.

### Full Definitions

`query StartWorldTimeline((DIALOGRESOURCE)_Dialog, (TRIGGER)_Trigger, [out](INTEGER)_Success, [out](INTEGER)_DialogID)`

### Example(s)

```
IF
LevelGameplayStarted("BGO_Main_A", _)
AND
NOT DB_GLO_ActiveWorldTimelines(_Boats, "BGO_Main_A", _)
AND
StartWorldTimeline(_Boats, TimelineSceneTrigger_Boats, _, _ID)
THEN
DB_GLO_ActiveWorldTimelines(_Boats, "BGO_Main_A", _ID);
```

### See Also

- [StopWorldTimeline](../Calls/StopWorldTimeline.md)

### Links

- [BG3 Search Engine](https://bg3.norbyte.dev/search?q=type%3Aosiris+StartWorldTimeline)
- [BG3 Modding Wiki](https://docs.baldursgate3.game/index.php?title=StartWorldTimeline)
- [Source](https://docs.baldursgate3.game/index.php?title=StartWorldTimeline)
