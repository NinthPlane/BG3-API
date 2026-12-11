### Description

Returns the greater of two integers `_A` and `_B` as `_Maximum`.

### Full Definitions

`query IntegerMax((INTEGER)_A, (INTEGER)_B, [out](INTEGER)_Maximum)`

### Example(s)

```
PROC
PROC_COL_Vault_TryConnectionAD((ITEM)_Source)
AND
QRY_COL_Vault_CanSpeak()
AND
QRY_IncreaseCounter("ConnectionsSinceLastAD")
AND
DB_GlobalCounter("ConnectionsSinceLastAD", _Count)
AND
_Count >= 2
AND
IntegerSubtract(6, _Count, _Diff)
AND
IntegerMax(_Diff, 1, _MinCount)
AND
IntegerProduct(_MinCount, _MinCount, _Squared)
AND
Random(_Squared, 0)
THEN
PROC_COL_Vault_ConnectionAD(_Source);
```

### Links

- [BG3 Search Engine](https://bg3.norbyte.dev/search?q=type%3Aosiris+IntegerMax)
- [BG3 Modding Wiki](https://docs.baldursgate3.game/index.php?title=IntegerMax)
- [Source](https://docs.baldursgate3.game/index.php?title=IntegerMax)
