### Description

Checks all party members participating in combat with ID `_CombatGuid` and returns `_PartyMember` who is at index `_PartyMemberIndex`.

### Further Information

`_PartyMemberIndex` starts from 1.

### Full Definitions

`query CombatGetInvolvedPartyMember((GUIDSTRING)_CombatGuid, (INTEGER)_PartyMemberIndex, [out](CHARACTER)_PartyMember)`

### Example(s)

```
PROC
PROC_SniperSetup((TRIGGER)_Ambush)
AND
DB_AmbushGroupTarget(_Ambush, _Ambusher)
AND
GetCombatGroupID(_Ambusher, _ID)
AND
CombatGetGuidFor(_Ambusher, _GUID)
AND
CombatGetInvolvedPartyMember(_GUID, 1, _Player)
THEN
RemoveStatus(_Cultist_Sniper, "AMBUSHING");
RemoveStatus(_Cultist_Sniper, "INVISIBLE");
SetCombatGroupAndEnterCombat(_Cultist_Sniper, _ID, _Ambusher);
```

### See Also

- [CombatGetInvolvedPlayer](CombatGetInvolvedPlayer.md)
- [CombatGetInvolvedPlayersCount](CombatGetInvolvedPlayersCount.md)
- [CombatGetInvolvedPartyMembersCount](CombatGetInvolvedPartyMembersCount.md)

### Links

- [BG3 Search Engine](https://bg3.norbyte.dev/search?q=type%3Aosiris+CombatGetInvolvedPartyMember)
- [BG3 Modding Wiki](https://docs.baldursgate3.game/index.php?title=CombatGetInvolvedPartyMember)
- [Source](https://docs.baldursgate3.game/index.php?title=CombatGetInvolvedPartyMember)
