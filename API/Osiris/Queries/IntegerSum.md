### Description

Returns the sum of integers `_A` and `_B` as `_Sum`.

### Full Definitions

`query IntegerSum((INTEGER)_A, (INTEGER)_B, [out](INTEGER)_Sum)`

### Example(s)

```
PROC
PROC_State_Changed((CHARACTER)_Harper, "DriderHarpers", "MovingToAmbush")
AND
Random(1000, _RandTimeDelay)
AND
IntegerSum(2000, _RandTimeDelay, _Delay)
THEN
PROC_RemoveDialog(_Harper);
```

### Links

- [BG3 Search Engine](https://bg3.norbyte.dev/search?q=type%3Aosiris+IntegerSum)
- [BG3 Modding Wiki](https://docs.baldursgate3.game/index.php?title=IntegerSum)
- [Source](https://docs.baldursgate3.game/index.php?title=IntegerSum)
