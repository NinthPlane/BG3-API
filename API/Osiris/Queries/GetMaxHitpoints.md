### Description

Returns the current maximum number of hit points for `_Entity`.

**Return Values:**

- `_MaxHP`: The maximum number of hit points of an entity.

### Further Information

- Fails if `_Entity` is NULL or invalid.

### Full Definitions

`query GetMaxHitpoints((GUIDSTRING)_Entity, [out](INTEGER)_MaxHP)`

### Example(s)

```
...
AND
GetMaxHitpoints(_Hobgoblin, _MaxHP)
AND
_MaxHP > 0
THEN
...
```

### See Also

- [GetHitpoints](GetHitpoints.md)
- [GetHitpointsPercentage](GetHitpointsPercentage.md)
- [SetHitpoints](../Calls/SetHitpoints.md)
- [SetHitpointsPercentage](../Calls/SetHitpointsPercentage.md)

### Links

- [BG3 Search Engine](https://bg3.norbyte.dev/search?q=type%3Aosiris+GetMaxHitpoints)
- [BG3 Modding Wiki](https://docs.baldursgate3.game/index.php?title=GetMaxHitpoints)
- [Source](https://docs.baldursgate3.game/index.php?title=GetMaxHitpoints)
