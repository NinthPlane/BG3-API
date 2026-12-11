### Description

All Osiris events are kept in a buffer that is usually flushed at the start of the frame.

This call allows to force flush the event queue and trigger these events.

This generally affects iterators like [IterateCharactersAround](IterateCharactersAround.md), [IterateInventory](IterateInventory.md), etc.

### Further Information

Be careful, since this will also fire e.g. any events already queued by [SetEntityEvent](SetEntityEvent.md) in the same frame, and there may be scripting that did so expecting it to fire only in the next frame.

If you want to flush the task queue, [FlushOsirisQueue](FlushOsirisQueue.md) should be used.

### Full Definitions

`call FireOsirisEvents()`

### Example(s)

```
PROC
PROC_DoDebugSetup((STRING)_Region)
THEN
PROC_DebugResetPreviousRegion();
PROC_DebugSetCurrentRegion(_Region);
PROC_DebugGiveTags(_Region);
PROC_DebugGiveGlobalFlags(_Region);
PROC_DebugGiveObjectFlags(_Region);
PROC_Debug_GiveDebugBook();
FireOsirisEvents();
```

### Links

- [BG3 Search Engine](https://bg3.norbyte.dev/search?q=type%3Aosiris+FireOsirisEvents)
- [BG3 Modding Wiki](https://docs.baldursgate3.game/index.php?title=FireOsirisEvents)
- [Source](https://docs.baldursgate3.game/index.php?title=FireOsirisEvents)
