### Description

Resurrects the `_Character` with a small amount of health.

A `_ResurrectAnimationOverride` can be applied, and XP can be reset or not.

### Full Definitions

`call Resurrect((CHARACTER)_Character, (ANIMATION)_ResurrectAnimationOverride, (INTEGER)_ResetXPReward)`

`call Resurrect((CHARACTER)_Character)`

### Example(s)

```
IF
ObjectTimerFinished(_HusbandJake, "LOW_SetupUndeadHusband_Timer")
THEN
DB_LOW_UndeadHusbandSetupResurrected(1);
Resurrect(_HusbandJake);
```

### See Also

- [Resurrected](../Events/Resurrected.md)

### Links

- [BG3 Search Engine](https://bg3.norbyte.dev/search?q=type%3Aosiris+Resurrect)
- [BG3 Modding Wiki](https://docs.baldursgate3.game/index.php?title=Resurrect)
- [Source](https://docs.baldursgate3.game/index.php?title=Resurrect)
