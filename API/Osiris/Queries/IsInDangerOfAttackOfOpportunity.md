### Description

Returns `1` if `_Victim` is within a “attack of opportunity” distance from any enemy, returns `0` if the character is safe.

### Full Definitions

`query IsInDangerOfAttackOfOpportunity((CHARACTER)_Victim, [out](INTEGER)_InDanger)`

### Example(s)

```
IF
TurnStarted(_Player)
AND
DB_PartyMembers((CHARACTER)_Player)
AND
IsControlled(_Player, 1)
AND
IsInDangerOfAttackOfOpportunity(_Player, 1)
AND
QRY_GLO_Tutorials_IsAfterHelmFightStart()
THEN
PROC_ShowUnifiedTutorialForPlayer((CHARACTER)_Player, (UNIFIEDTUTORIAL)_Disengage);
```

### Links

- [BG3 Search Engine](https://bg3.norbyte.dev/search?q=type%3Aosiris+IsInDangerOfAttackOfOpportunity)
- [BG3 Modding Wiki](https://docs.baldursgate3.game/index.php?title=IsInDangerOfAttackOfOpportunity)
- [Source](https://docs.baldursgate3.game/index.php?title=IsInDangerOfAttackOfOpportunity)
