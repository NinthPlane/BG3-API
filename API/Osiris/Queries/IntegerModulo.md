### Description

Returns the remainder after division of `_Num` by `_Mod` as `_Return`.

### Further Information

Attempts to calculate the remainder after division by 0 causes undefined behavior and is not caught.

### Full Definitions

`query IntegerModulo((INTEGER)_Num, (INTEGER)_Mod, [out](INTEGER)_Return)`

### Example(s)

```
IF
EntityEvent(_NautiloidHelper, "CastSpell")
AND
DB_END_BrainBattle_NautiloidTurn(_Turn)
AND
IntegerModulo(_Turn, 2, _Modulo)
THEN
TeleportTo(_NautiloidHelper, _NautiloidStrikeCameraPos, "", 0, 0, 0, 0, 0);
PROC_END_NautiloidStrike_FireAll();
PROC_END_HellFromAbove_FirePod(_Modulo);
```

### Links

- [BG3 Search Engine](https://bg3.norbyte.dev/search?q=type%3Aosiris+IntegerModulo)
- [BG3 Modding Wiki](https://docs.baldursgate3.game/index.php?title=IntegerModulo)
- [Source](https://docs.baldursgate3.game/index.php?title=IntegerModulo)
