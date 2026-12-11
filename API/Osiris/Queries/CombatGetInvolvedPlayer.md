### Description

Checks all players participating in combat with ID `_CombatGuid` and returns `_Player` who is at index `_PlayerIndex`.

### Further Information

`_PlayerIndex` starts with 1

### Full Definitions

`query CombatGetInvolvedPlayer((GUIDSTRING)_CombatGuid, (INTEGER)_PlayerIndex, [out](CHARACTER)_Player)`

### Example(s)

```
IF
EnteredCombat(_Guard, _CombatID)
AND
DB_GuildhallEntrance_Guards(_Guard)
AND
CombatGetInvolvedPlayer(_CombatID, 1, _Player)
AND
QRY_OnlyOnce("GuildhallEntrance_RemainHostile")
AND
NOT DB_GlobalFlag((FLAG)_Event_HostileGuards)
THEN
PROC_GlobalSetFlagAndCache((FLAG)_Event_HostileGuards);
```

### See Also

- [CombatGetInvolvedPartyMember](CombatGetInvolvedPartyMember.md)
- [CombatGetInvolvedPlayersCount](CombatGetInvolvedPlayersCount.md)
- [CombatGetInvolvedPartyMembersCount](CombatGetInvolvedPartyMembersCount.md)

### Links

- [BG3 Search Engine](https://bg3.norbyte.dev/search?q=type%3Aosiris+CombatGetInvolvedPlayer)
- [BG3 Modding Wiki](https://docs.baldursgate3.game/index.php?title=CombatGetInvolvedPlayer)
- [Source](https://docs.baldursgate3.game/index.php?title=CombatGetInvolvedPlayer)
