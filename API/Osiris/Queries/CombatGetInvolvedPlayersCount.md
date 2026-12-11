### Description

Returns a number of players `_NumPlayers` participating in combat with combat ID `_CombatGuid.`

### Full Definitions

`query CombatGetInvolvedPlayersCount((GUIDSTRING)_CombatGuid, [out](INTEGER)_NumPlayers)`

### Example(s)

```
IF
EnteredCombat(_Zombie, _ID)
AND
GetTemplate(_Zombie, (CHARACTERROOT)_Nurse_NoXP)
AND
CombatGetInvolvedPlayersCount(_ID,_CountPlayers)
AND
_CountPlayers > 0
AND
CombatGetInvolvedPlayer(_ID,1,_Player)
AND
NOT DB_PortraitZombieCombat(_ID, _Player)
THEN
PROC_TryStartAD(_PAD_ReactionPortraitZombies, _Player);
DB_PortraitZombieCombat(_ID, _Player);
```

### See Also

- [CombatGetInvolvedPartyMember](CombatGetInvolvedPartyMember.md)
- [CombatGetInvolvedPlayer](CombatGetInvolvedPlayer.md)
- [CombatGetInvolvedPartyMembersCount](CombatGetInvolvedPartyMembersCount.md)

### Links

- [BG3 Search Engine](https://bg3.norbyte.dev/search?q=type%3Aosiris+CombatGetInvolvedPlayersCount)
- [BG3 Modding Wiki](https://docs.baldursgate3.game/index.php?title=CombatGetInvolvedPlayersCount)
- [Source](https://docs.baldursgate3.game/index.php?title=CombatGetInvolvedPlayersCount)
