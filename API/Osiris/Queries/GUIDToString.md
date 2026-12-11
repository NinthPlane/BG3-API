### Description

Will convert a given GUIDSTRING object to a string containing its full TechnicalName\_GUID.

e.g. `(GUIDSTRING)S_Player_ShadowHeart_3ed74f06-3c60-42dc-83f6-f034cb47c679` to `"S_Player_ShadowHeart_3ed74f06-3c60-42dc-83f6-f034cb47c679"`

### Further Information

The given **GUIDSTRING** object does not necessarily have to exist or be valid. It basically returns whatever you put in, technical name included, as a string for use in Osiris, as long as story allows it to compile.

See also: [GetUUID](GetUUID.md) (returns only the GUID after validating it)

### Full Definitions

`query GUIDToString((GUIDSTRING)_GUIDstring, [out](STRING)_Result)`

### Example(s)

```
PROC
PROC_StateSet_Defeated((GUIDSTRING)_Entity)
AND
GUIDToString(_Entity,_EntityString)
AND
Concatenate(_EntityString," was defeated.",_DebugText)
THEN
DebugText(_Entity,_DebugText);
```

### See Also

- [GetUUID](GetUUID.md)

### Links

- [BG3 Search Engine](https://bg3.norbyte.dev/search?q=type%3Aosiris+GUIDToString)
- [BG3 Modding Wiki](https://docs.baldursgate3.game/index.php?title=GUIDToString)
- [Source](https://docs.baldursgate3.game/index.php?title=GUIDToString)
