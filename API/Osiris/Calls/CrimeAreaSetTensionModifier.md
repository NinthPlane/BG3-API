### Description

Override the tension level of a crime area trigger. Valid values for `_Modifier` are:

- 0: None
- 1: Low
- 2: Medium
- 3: High

The current tension level is used to select reactions for NPCs based on the Tension field of the reaction (Any, Low, or High). It is a combination of the crime region and crime area tension levels. Every time an NPC reacts to a disturbance that does not have the IgnoreForRegionTensionIncrease property, the tension in the current *crime **region*** rises (crime regions triggers are a separate kind of triggers that you can place).

Hence, crime area triggers can be used to force a permanent higher tension level for certain areas. In general, you'll want a "base" crime area trigger with *Low* tension covering your entire gameplay area, as with *None* it will take a long time before NPCs switch to their high tension reactions. You can then add individual crime regions to further fine-tune the NPC reactions.

### Further Information

- In case of overlapping crime areas, the tension of the area with the highest tension is used.
- In case the reacting NPC is a in a crime region, but not in any crime area, only the current tension level of the crime region will be used to select the reaction. I.e., the effect is the same as if they would be in a crime area with tension *None*.

### Full Definitions

`call CrimeAreaSetTensionModifier((TRIGGER)_CrimeArea, (INTEGER)_Modifier)`

### Example(s)

```
IF
DB_CurrentLevel("CTY_Main_A")
AND
DB_GlobalFlag(_Knows_TargetList)
AND
DB_VictimsAndCrimeTriggers(_, _Trigger)
THEN
CrimeAreaSetTensionModifier((TRIGGER)_Trigger, 3);
```

### See Also

- [CrimeAreaResetTensionModifier](CrimeAreaResetTensionModifier.md)
- [CrimeAreaGetTensionModifier](../Queries/CrimeAreaGetTensionModifier.md)

### Links

- [BG3 Search Engine](https://bg3.norbyte.dev/search?q=type%3Aosiris+CrimeAreaSetTensionModifier)
- [BG3 Modding Wiki](https://docs.baldursgate3.game/index.php?title=CrimeAreaSetTensionModifier)
- [Source](https://docs.baldursgate3.game/index.php?title=CrimeAreaSetTensionModifier)
