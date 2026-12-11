### Description

Sets if an object or `_Entity` can or cannot be traded with an NPC.

There are three types of tradable states an object or `_Entity` can be set to.

1. **TRADABLETYPE.NonTradable** (Does not allow the object to be traded)
2. **TRADABLETYPE.Tradable** (Allows the item to be traded)
3. **TRADABLETYPE.Default** (Defaults the item to its base setting to check if it can be traded or not)

An object or `_Entity` ’s tradable state can also be set in the sidebar in the IsTradableType option.

### Full Definitions

`call SetIsTradable((GUIDSTRING)_Entity, (TRADABLETYPE)_EIsTradableType)`

### Example(s)

```
IF
AddedTo(_Stone, _BeachSahuagin_Fishmonger, _)
AND
DB_Prelude_LostStones((ITEM)_Stone)
THEN
SetIsTradable(_Stone, TRADABLETYPE.Tradable);
```

### See Also

- [ResetIsTradable](ResetIsTradable.md)
- [IsTradable](../Queries/IsTradable.md)

### Links

- [BG3 Search Engine](https://bg3.norbyte.dev/search?q=type%3Aosiris+SetIsTradable)
- [BG3 Modding Wiki](https://docs.baldursgate3.game/index.php?title=SetIsTradable)
- [Source](https://docs.baldursgate3.game/index.php?title=SetIsTradable)
