### Description

Checks if the `_Object` is marked as Global.

Return Values:

- 0 if `_Object` is not Global
- 1 if `_Object` is Global

### Full Definitions

`query IsGlobal((GUIDSTRING)_Object, [out](INTEGER)_Bool)`

### Example(s)

```
QRY
QRY_IsExistingGlobal((GUIDSTRING)_Object,(INTEGER)_IsGlobal)
AND
Exists(_Object,1)
AND
IsGlobal(_Object, _IsGlobal)
THEN
DB_NOOP(1);
```

### Links

- [BG3 Search Engine](https://bg3.norbyte.dev/search?q=type%3Aosiris+IsGlobal)
- [BG3 Modding Wiki](https://docs.baldursgate3.game/index.php?title=IsGlobal)
- [Source](https://docs.baldursgate3.game/index.php?title=IsGlobal)
