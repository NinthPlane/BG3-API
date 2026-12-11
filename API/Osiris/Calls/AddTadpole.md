### Description

Adds `_Amount` of Tadpoles to the specified `_Character`.

These are used to acquire Tadpole powers.

### Full Definitions

`call AddTadpole((CHARACTER)_Character, (INTEGER)_Amount)`

### Example(s)

```
IF
StatusApplied(_Player, "TAD_PARTIAL_CEREMORPH", _, _)
AND
DB_Players((CHARACTER)_Player)
AND
NOT DB_TadpolePowers_GainedHalfIllithidBenefits(_Player)
THEN
DB_TadpolePowers_GainedHalfIllithidBenefits(_Player);
AddTadpole(_Player,6);
AddTadpolePower(_Player,"Shout_TAD_PsionicOverload",1);
AddTadpolePower(_Player,"TAD_PeaceBreaker",1);
AddTadpolePower(_Player,"Rush_ForceTunnel",1);
AddTadpolePower(_Player,"Target_TAD_ConcentratedBlast",1);
AddTadpolePower(_Player,"Target_TAD_TransfuseHealth",1);
AddTadpolePower(_Player,"Projectile_TAD_Levitate",1);
```

### See Also

- [AddTadpolePower](AddTadpolePower.md)
- [SetTadpoleTreeState](SetTadpoleTreeState.md)
- [HasTadpolePower](../Queries/HasTadpolePower.md)
- [GetTadpolePowersCount](../Queries/GetTadpolePowersCount.md)

### Links

- [BG3 Search Engine](https://bg3.norbyte.dev/search?q=type%3Aosiris+AddTadpole)
- [BG3 Modding Wiki](https://docs.baldursgate3.game/index.php?title=AddTadpole)
- [Source](https://docs.baldursgate3.game/index.php?title=AddTadpole)
