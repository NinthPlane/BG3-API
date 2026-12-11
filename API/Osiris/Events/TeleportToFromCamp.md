### Description

Event that gets fired whenever a character teleports to/from Camp.

Parameters:

- `_Character` - The character that got teleported.

### Further Information

- Note that it fires both for PCs and NPCs.
- The event needs a `CampRegionTrigger` in the Camp properly set, otherwise it won’t fire at all.
- Use this event if you want to react to characters entering or exiting camp, but you don’t care which one it is. If you do care, use event [TeleportedToCamp](TeleportedToCamp.md) and [TeleportedFromCamp](TeleportedFromCamp.md) instead.
  - This event does not replace those two (e.g. a character teleporting to Camp will fire *both* `TeleportedToCamp` and `TeleportToFromCamp`.

### Full Definitions

`event TeleportToFromCamp((CHARACTER)_Character)`

### Example(s)

```
IF
TeleportToFromCamp(_NonPlayer)
AND
NOT DB_Players(_NonPlayer)
THEN
PROC_TryStartAD((DIALOGRESOURCE)_GLO_AD_CannotUseNow_Muted, _NonPlayer);
```

### See Also

- [Teleported](Teleported.md)
- [ItemTeleported](ItemTeleported.md)
- [TeleportedToCamp](TeleportedToCamp.md)
- [TeleportedFromCamp](TeleportedFromCamp.md)
- [TeleportToWaypoint](TeleportToWaypoint.md)
- [TeleportToFleeWaypoint](TeleportToFleeWaypoint.md)
- [AppearTeleportFailed](AppearTeleportFailed.md)

### Links

- [BG3 Search Engine](https://bg3.norbyte.dev/search?q=type%3Aosiris+TeleportToFromCamp)
- [BG3 Modding Wiki](https://docs.baldursgate3.game/index.php?title=TeleportToFromCamp)
- [Source](https://docs.baldursgate3.game/index.php?title=TeleportToFromCamp)
