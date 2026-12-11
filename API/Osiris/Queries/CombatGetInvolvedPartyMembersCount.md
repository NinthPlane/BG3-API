### Description

Returns a number of party members `_NumPartyMembers` participating in combat with combat ID `_CombatGuid.`

### Full Definitions

`query CombatGetInvolvedPartyMembersCount((GUIDSTRING)_CombatGuid, [out](INTEGER)_NumPartyMembers)`

### Example(s)

```
IF
LeftCombat(_Player,_ID)
AND
DB_PossessionCombatID(_ID)
AND
CombatGetInvolvedPartyMembersCount(_ID,0)
AND
NOT DB_Dead(_DoubtingArtist)
AND
QRY_CheckPoltergeistsAlive()
AND
NOT DB_OskarWakingUp(_,_)
THEN
Die(_DoubtingArtist, DEATHTYPE.Necrotic, NULL_00000000-0000-0000-0000-000000000000, 0, 0);
SetFlag((FLAG)_State_FledPossession);
QuestUpdate("GLO_DoubtingArtist", "ArtistIsDead_AbandonedInPossession");
NOT DB_PossessionCombatID(_ID);
```

### See Also

- [CombatGetInvolvedPartyMember](CombatGetInvolvedPartyMember.md)
- [CombatGetInvolvedPlayer](CombatGetInvolvedPlayer.md)
- [CombatGetInvolvedPlayersCount](CombatGetInvolvedPlayersCount.md)

### Links

- [BG3 Search Engine](https://bg3.norbyte.dev/search?q=type%3Aosiris+CombatGetInvolvedPartyMembersCount)
- [BG3 Modding Wiki](https://docs.baldursgate3.game/index.php?title=CombatGetInvolvedPartyMembersCount)
- [Source](https://docs.baldursgate3.game/index.php?title=CombatGetInvolvedPartyMembersCount)
