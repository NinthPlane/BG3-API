### Description

Returns whether `_Target` is is tagged with `_Tag`.

### Full Definitions

`query IsTagged((GUIDSTRING)_Target, (TAG)_Tag, [out](INTEGER)_Bool)`

### Example(s)

```
QRY
QRY_LOW_DarkUrgeInParty()
AND
DB_Players(_Player)
AND
IsTagged(_PLayer, (TAG)_DARK_URGE, 1)
THEN
DB_NOOP(1);
```

### Links

- [BG3 Search Engine](https://bg3.norbyte.dev/search?q=type%3Aosiris+IsTagged)
- [BG3 Modding Wiki](https://docs.baldursgate3.game/index.php?title=IsTagged)
- [Source](https://docs.baldursgate3.game/index.php?title=IsTagged)
