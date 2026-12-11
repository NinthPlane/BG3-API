### Description

Event that fires when a Character gets teleported from camp to a different location.

Parameters:

- `_Character` - The character that got teleported.

### Further Information

- Note that it fires both for PCs and NPCs.
- The event needs a `CampRegionTrigger` in the Camp properly set, otherwise it won’t fire at all.
- Note that it will fire for characters going offstage from Camp.
- Note that it won’t fire if characters teleport to Camp from Camp itself (e.g. casting Dimension Door from inside camp). In those circumstances, [TeleportToFromCamp](TeleportToFromCamp.md) event is fired instead.

### Full Definitions

`event TeleportedFromCamp((CHARACTER)_Character)`

### Example(s)

```
IF
TeleportedFromCamp(_Player)
AND
DB_CurrentLevel("CTY_Main_A")
AND
DB_LOW_Elfsong_ReadyToChangeCamp(_CampArea)
AND
NOT QRY_TriggerEvents_AnyPartyMemberInTrigger(_CampArea)
THEN
DeclutterArea(_CampArea, 0,1);
NOT DB_LOW_Elfsong_ReadyToChangeCamp(_CampArea);
NOT DB_MainCamp("CTY_Main_A", "SLUMS");
DB_MainCamp("CTY_Main_A", "ELFSONG");
```

### See Also

- [Teleported](Teleported.md)
- [ItemTeleported](ItemTeleported.md)
- [TeleportedToCamp](TeleportedToCamp.md)
- [TeleportToFromCamp](TeleportToFromCamp.md)
- [TeleportToWaypoint](TeleportToWaypoint.md)
- [TeleportToFleeWaypoint](TeleportToFleeWaypoint.md)
- [AppearTeleportFailed](AppearTeleportFailed.md)

### Links

- [BG3 Search Engine](https://bg3.norbyte.dev/search?q=type%3Aosiris+TeleportedFromCamp)
- [BG3 Modding Wiki](https://docs.baldursgate3.game/index.php?title=TeleportedFromCamp)
- [Source](https://docs.baldursgate3.game/index.php?title=TeleportedFromCamp)
