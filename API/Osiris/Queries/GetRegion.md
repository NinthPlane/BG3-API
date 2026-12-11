### Description

Returns the level in which the object currently is.

Parameters:

- `_Object`: The object being checked
- `_Region`: The level of the object

### Full Definitions

`query GetRegion((GUIDSTRING)_Object, [out](STRING)_Region)`

### Example(s)

```
QRY
QRY_EntityIsCurrentlyUnreachable((GUIDSTRING)_Entity)
AND
Exists(_Entity,1)
AND
GetRegion(_Entity,_Level)
AND
DB_LevelUnreachable(_Level)
THEN
DB_NOOP(1);
```

### Links

- [BG3 Search Engine](https://bg3.norbyte.dev/search?q=type%3Aosiris+GetRegion)
- [BG3 Modding Wiki](https://docs.baldursgate3.game/index.php?title=GetRegion)
- [Source](https://docs.baldursgate3.game/index.php?title=GetRegion)
