### Description

If you start an Osiris action for a character (not for items!) while another action is still busy, or start multiple actions at the same time, then these actions are all queued and will execute one after the other.

This call will complete the currently executing and all queued actions for `_Character` instantly while preserving their side-effects. This means that move operations are turned into teleports, while animations are skipped (but their completion events will still be triggered, in order).

### Further Information

- This will only flush actions queued from Osiris. It has no effect on actions started from behaviourScript or Anubis.
- If you wish to discard the queued actions instead of make their effects happen immediately, use [PurgeOsirisQueue](PurgeOsirisQueue.md) instead.

### Full Definitions

`call FlushOsirisQueue((CHARACTER)_Character)`

### Example(s)

```
IF
DialogEnded(_Drider_HarpersAndPlayersAmbush, _)
AND
DB_SCL_Drider_HarpersGroup(_Harper, _, _)
AND
GetFlag(_Drider_State_HarperArrivedToAmbush, _Harper, 1)
THEN
FlushOsirisQueue(_Harper);
```

### See Also

- [QueuePurged](../Events/QueuePurged.md)
- [PurgeOsirisQueue](PurgeOsirisQueue.md)

### Links

- [BG3 Search Engine](https://bg3.norbyte.dev/search?q=type%3Aosiris+FlushOsirisQueue)
- [BG3 Modding Wiki](https://docs.baldursgate3.game/index.php?title=FlushOsirisQueue)
- [Source](https://docs.baldursgate3.game/index.php?title=FlushOsirisQueue)
