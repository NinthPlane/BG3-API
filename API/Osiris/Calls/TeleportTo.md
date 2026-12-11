### Description

Teleports the object `_SourceObject` to the location of `_TargetObject`. Once the object arrives there, `_Event` will be sent to `_SourceObject`.

If `_SourceObject` is a player character, then

- if `_TeleportLinkedCharacters` is **1**, then all characters currently chained to `_SourceObject` will also be teleported, unless they are unavailable (see below).
- if `_TeleportPartyFollowers` is **1**, then all party followers of `_SourceObject` will also be teleported, unless they are unavailable (see below).
- if `_TeleportSummons` is **1**, then all summons of `_SourceObject` that are not turrets will also be teleported, unless they are unavailable (see below).

"Unavailable" characters for teleporting as mentioned above are those for which one of the following conditions holds:

- They are in combat and `_SourceObject` is not in the same combat.
- They are dead or incapacitated.
- They are in an interactive dialogue and `_SourceObject` is not in the same dialogue.

If `_LeaveCombat` is **1**, then `_SourceObject` will leave combat after being teleported, even if they are teleported inside the combat range of the original combat.

If `_SnapToGround` is **1**, then `_SourceObject` will be placed on the highest available AI grid position at `_TargetObject`'s location. Otherwise it will be teleported to `_TargetObject`'s exact position, and if that's in the air it will immediately start falling afterwards.

### Further Information

The default values for unspecified parameters are as follows:

- `_Event`: empty string (no event will be sent)
- `_TeleportLinkedCharacters`: 1
- `_TeleportPartyFollowers`: 0
- `_TeleportSummons`: 1
- `_LeaveCombat`: 0
- `_SnapToGround`: 1
- `_SourceObject` can be a character or an item. There is also limited, experimental support for triggers, as long as you do not teleport them out of their original level.
- You can teleport objects from other levels (except for triggers) if they are global.
- You can teleport objects that are off-stage.
- You cannot use this command to teleport players to another level; use call DialogSetTeleportPartyToLevelOnEnded or call TeleportPartiesToLevelWithMovie instead.
- The snapping to the ground will apply only to a character or an item.

### Full Definitions

`call TeleportTo((GUIDSTRING)_SourceObject, (GUIDSTRING)_TargetObject, (STRING)_Event, (INTEGER)_TeleportLinkedCharacters, (INTEGER)_TeleportPartyFollowers, (INTEGER)_TeleportSummons, (INTEGER)_LeaveCombat, (INTEGER)_SnapToGround)`

`call TeleportTo((GUIDSTRING)_SourceObject, (GUIDSTRING)_TargetObject, (STRING)_Event, (INTEGER)_TeleportLinkedCharacters, (INTEGER)_TeleportPartyFollowers, (INTEGER)_LeaveCombat)`

`call TeleportTo((GUIDSTRING)_SourceObject, (GUIDSTRING)_TargetObject, (STRING)_Event, (INTEGER)_TeleportLinkedCharacters, (INTEGER)_TeleportPartyFollowers)`

`call TeleportTo((GUIDSTRING)_SourceObject, (GUIDSTRING)_TargetObject, (STRING)_Event, (INTEGER)_TeleportLinkedCharacters)`

`call TeleportTo((GUIDSTRING)_SourceObject, (GUIDSTRING)_TargetObject, (STRING)_Event)`

`call TeleportTo((GUIDSTRING)_SourceObject, (GUIDSTRING)_TargetObject)`

### Example(s)

```
PROC
PROC_WaypointTeleported((CHARACTER)_Char, (TRIGGER)_Waypoint)
AND
DB_GLO_Spells_DominatedCharacter(_Target, _, _Char)
AND
NOT DB_Camp(_, _, _, _Waypoint) // Avoid teleporting to CAMP
THEN
TeleportTo(_Target, _Char);
```

### See Also

- [TeleportPartiesToLevelWithMovie](TeleportPartiesToLevelWithMovie.md)
- [Teleported](../Events/Teleported.md)

### Links

- [BG3 Search Engine](https://bg3.norbyte.dev/search?q=type%3Aosiris+TeleportTo)
- [BG3 Modding Wiki](https://docs.baldursgate3.game/index.php?title=TeleportTo)
- [Source](https://docs.baldursgate3.game/index.php?title=TeleportTo)
