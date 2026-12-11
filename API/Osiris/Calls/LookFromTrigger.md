### Description

Makes the `_Character` face the same direction as the `_Trigger`.

If `_SnapToTarget` is 0, the character will gradually rotate to face that way, otherwise they will snap.

### Full Definitions

`call LookFromTrigger((CHARACTER)_Character, (TRIGGER)_Trigger, (INTEGER)_SnapToTarget)`

### Example(s)

```
PROC
PROC_END_BrainBattle_TeleportParty(1)
AND
DB_PartyMembers(_GLO_Emperor)
THEN
LookFromTrigger(_GLO_Emperor, _END_BrainBattlePartyPos, 1);
```

### Links

- [BG3 Search Engine](https://bg3.norbyte.dev/search?q=type%3Aosiris+LookFromTrigger)
- [BG3 Modding Wiki](https://docs.baldursgate3.game/index.php?title=LookFromTrigger)
- [Source](https://docs.baldursgate3.game/index.php?title=LookFromTrigger)
