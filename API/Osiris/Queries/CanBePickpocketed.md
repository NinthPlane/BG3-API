### Description

Returns the current value of the “Can Be Pickpocketed” property of an entity.

### Further Information

- The query always fails if the entity does not exist.
- Otherwise it returns `0` if the entity cannot be pickpocketed, and `1` if it can.
- See also [SetCanBePickpocketed](../Calls/SetCanBePickpocketed.md)

### Full Definitions

`query CanBePickpocketed((GUIDSTRING)_Entity, [out](INTEGER)_Bool)`

### Example(s)

```
// Once the gauntlet has been removed its original inventory, make it pickpocketable in the future
// (so that if you later reverse-pickpocket it into another NPCs inventory, you can get it back)
IF
RemovedFrom(_Gauntlet, _)
AND
CanBePickPocketed(_Gauntlet, 0)
THEN
SetCanBePickpocketed(_Gauntlet, 1);
```

### See Also

- [SetCanBePickpocketed](../Calls/SetCanBePickpocketed.md)
- [ResetCanBePickpocketed](../Calls/ResetCanBePickpocketed.md)

### Links

- [BG3 Search Engine](https://bg3.norbyte.dev/search?q=type%3Aosiris+CanBePickpocketed)
- [BG3 Modding Wiki](https://docs.baldursgate3.game/index.php?title=CanBePickpocketed)
- [Source](https://docs.baldursgate3.game/index.php?title=CanBePickpocketed)
