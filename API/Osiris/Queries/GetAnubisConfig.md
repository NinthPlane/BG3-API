### Description

Returns the Anubis config currently set on the object.

Parameters:

- `_Object` - object on which the Anubis config is checked
- `_AnubisConfig` - the config

### Full Definitions

`query GetAnubisConfig((GUIDSTRING)_Object, [out](STRING)_AnubisConfig)`

### Example(s)

```
PROC
PROC_AddAnubisConfigDB((CHARACTER)_Char)
AND
GetAnubisConfig(_Char, _AnubisConfig)
THEN
DB_AnubisConfigs(_Char, _AnubisConfig);
```

### Links

- [BG3 Search Engine](https://bg3.norbyte.dev/search?q=type%3Aosiris+GetAnubisConfig)
- [BG3 Modding Wiki](https://docs.baldursgate3.game/index.php?title=GetAnubisConfig)
- [Source](https://docs.baldursgate3.game/index.php?title=GetAnubisConfig)
