### Description

Returns the `_Quotient` of division of `_A` by `_B`.

### Full Definitions

`query IntegerDivide((INTEGER)_A, (INTEGER)_B, [out](INTEGER)_Quotient)`

### Example(s)

```
IF
ObjectTimerFinished((CHARACTER)_Goblin, "GoblinToast_DamageAfterToast")
AND
GetHitpoints(_Goblin, _HP)
AND
_HP > 1
AND
IntegerDivide(_HP, 2, _Quotient)
THEN
PROC_SetHitpoints_BlockSelfHealing(_Goblin, _Quotient);
```

### Links

- [BG3 Search Engine](https://bg3.norbyte.dev/search?q=type%3Aosiris+IntegerDivide)
- [BG3 Modding Wiki](https://docs.baldursgate3.game/index.php?title=IntegerDivide)
- [Source](https://docs.baldursgate3.game/index.php?title=IntegerDivide)
