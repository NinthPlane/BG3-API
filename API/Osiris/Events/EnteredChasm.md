### Description

Triggers when an `_Object` entity gets pushed by `_Cause` entity into a `_Chasm` chasm seeder.

The position of a character before getting thrown into a chasm is returned through `_fallbackPos` parameters.

### Further Information

- By default the object dies if fallen into a chasm, but the event helps to capture the moment before it happens to do something different, but a [EnterChasmProcessed](../Calls/EnterChasmProcessed.md) is required to suspend the default logic.

### Full Definitions

`event EnteredChasm((GUIDSTRING)_Object, (GUIDSTRING)_Cause, (GUIDSTRING)_Chasm, (REAL)_FallbackPosX, (REAL)_FallbackPosY, (REAL)_FallbackPosZ)`

### Example(s)

```
IF
EnteredChasm(_Player_Gale, _, _, _X, _Y, _Z)
THEN
DB_ORI_Gale_VoiceLocation(_X, _Y, _Z);
```

### See Also

- [EnterChasmProcessed](../Calls/EnterChasmProcessed.md)

### Links

- [BG3 Search Engine](https://bg3.norbyte.dev/search?q=type%3Aosiris+EnteredChasm)
- [BG3 Modding Wiki](https://docs.baldursgate3.game/index.php?title=EnteredChasm)
- [Source](https://docs.baldursgate3.game/index.php?title=EnteredChasm)
