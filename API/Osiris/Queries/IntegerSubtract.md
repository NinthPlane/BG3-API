### Description

Returns the difference between `_A` and `_B` as `_Result`, as `_A` - `_B`.

### Full Definitions

`query IntegerSubtract((INTEGER)_A, (INTEGER)_B, [out](INTEGER)_Result)`

### Example(s)

```
PROC
PROC_GLO_DefeatCounter_Notify("IRN_Prisoners", _PrisonerCount, _DefeatedPrisoners, _PermaDefeatedPrisoners)
AND
IntegerSum(_DefeatedPrisoners, _PermaDefeatedPrisoners, _TotalDefeatedPrisoners)
AND
_TotalDefeatedPrisoners!=0
AND
IntegerSubtract(_PrisonerCount, _TotalDefeatedPrisoners, _RemainingPrisoners)
AND
_RemainingPrisoners == 1
AND
NOT DB_GlobalFlag(_State_AllButOne)
THEN
PROC_GlobalSetFlagAndCache((FLAG)_State_AllButOne);
```

### Links

- [BG3 Search Engine](https://bg3.norbyte.dev/search?q=type%3Aosiris+IntegerSubtract)
- [BG3 Modding Wiki](https://docs.baldursgate3.game/index.php?title=IntegerSubtract)
- [Source](https://docs.baldursgate3.game/index.php?title=IntegerSubtract)
