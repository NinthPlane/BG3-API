### Description

Returns the `_Product` of `_A` and `_B`.

### Full Definitions

`query IntegerProduct((INTEGER)_A, (INTEGER)_B, [out](INTEGER)_Product)`

### Example(s)

```
IF
GoldChanged(_Helper, _Amount)
AND
DB_LOW_StormshoreTabernacle_SingleGods(_, (CHARACTER)_Helper,_, _Chest, _)
AND
_Amount > 1
AND
IntegerProduct(-1, _Amount, _MinusAmount)
AND
IntegerSubtract(_Amount,1,_Amount2)
THEN
AddGold(_Chest, _Amount2);
AddGold(_Helper, _MinusAmount);
```

### Links

- [BG3 Search Engine](https://bg3.norbyte.dev/search?q=type%3Aosiris+IntegerProduct)
- [BG3 Modding Wiki](https://docs.baldursgate3.game/index.php?title=IntegerProduct)
- [Source](https://docs.baldursgate3.game/index.php?title=IntegerProduct)
