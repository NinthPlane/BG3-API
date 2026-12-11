### Description

Will convert a given GUIDSTRING object to a string containing its full TechnicalName\_GUID.

e.g. `(GUIDSTRING)S_Player_ShadowHeart_3ed74f06-3c60-42dc-83f6-f034cb47c679` to `"3ed74f06-3c60-42dc-83f6-f034cb47c679"`

### Further Information

This will also validate the given GUIDSTRING before converting to string. This means the entity has to (still) exist for this query to work, otherwise it will assert.

See also: [GUIDToString](GUIDToString.md) (returns technical name + GUID as string)

### Full Definitions

`query GetUUID((GUIDSTRING)_Target, [out](STRING)_UUID)`

### Example(s)

```
PROC
PROC_RunGlobalTimerForEntity((GUIDSTRING)_Entity)
AND
GetUUID(_Entity,_UUIDString)
AND
Concatenate("GLO_TimerForEntity_",_Entity,_TimerName)
THEN
TimerLaunch(_TimerName,2000);
```

### See Also

- [GUIDToString](GUIDToString.md)

### Links

- [BG3 Search Engine](https://bg3.norbyte.dev/search?q=type%3Aosiris+GetUUID)
- [BG3 Modding Wiki](https://docs.baldursgate3.game/index.php?title=GetUUID)
- [Source](https://docs.baldursgate3.game/index.php?title=GetUUID)
