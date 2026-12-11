### Description

Acquire the specified Tadpole Power `_Power` for the specified `_Character`.

### Further Information

`IgnorePrequisites` - whether or not to ignore the specified requirements for each Tadpole Power (e.g. to get Tadpole Power 2 you must have Tadpole Power 1.)

### Full Definitions

`call AddTadpolePower((CHARACTER)_Character, (STRING)_Power, (INTEGER)_IgnorePrerequisites)`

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

- [AddTadpole](AddTadpole.md)
- [SetTadpoleTreeState](SetTadpoleTreeState.md)
- [HasTadpolePower](../Queries/HasTadpolePower.md)
- [GetTadpolePowersCount](../Queries/GetTadpolePowersCount.md)

### Links

- [BG3 Search Engine](https://bg3.norbyte.dev/search?q=type%3Aosiris+AddTadpolePower)
- [BG3 Modding Wiki](https://docs.baldursgate3.game/index.php?title=AddTadpolePower)
- [Source](https://docs.baldursgate3.game/index.php?title=AddTadpolePower)
