### Description

Returns the maximum party size.

**Return Values:**

- `_MaxPartySize`: maximum party size.

### Full Definitions

`query GetMaxPartySize([out](INTEGER)_MaxPartySize)`

### Example(s)

```
PROC
PROC_CheckPartyFull()
AND
SysCount("DB_Players",1,_Int1)
AND
DB_PlayerSlotReserved(_Int2)
AND
IntegerSum(_Int1,_Int2,_IntTotal)
AND
GetMaxPartySize(_Max)
AND
_IntTotal >= _Max
THEN
SetFlag((FLAG)_MaxPlayerCountReached);
```

### Links

- [BG3 Search Engine](https://bg3.norbyte.dev/search?q=type%3Aosiris+GetMaxPartySize)
- [BG3 Modding Wiki](https://docs.baldursgate3.game/index.php?title=GetMaxPartySize)
- [Source](https://docs.baldursgate3.game/index.php?title=GetMaxPartySize)
