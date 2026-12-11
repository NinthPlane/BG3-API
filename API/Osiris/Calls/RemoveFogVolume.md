### Description

Detaches fog volumes attached to `_Object` using [AddFogVolume](AddFogVolume.md).

### Full Definitions

`call RemoveFogVolume((GUIDSTRING)_Object)`

### Example(s)

```
IF
RemovedFrom(_Item, _Character)
AND
DB_MoonShieldFogVolume(_Character)
AND
Exists(_Character,1)
AND
NOT QRY_GotMoonShieldObject((CHARACTER)_Character)
THEN
NOT DB_MoonShieldFogVolume(_Character);
RemoveFogVolume(_Character);
```

### See Also

- [AddFogVolume](AddFogVolume.md)

### Links

- [BG3 Search Engine](https://bg3.norbyte.dev/search?q=type%3Aosiris+RemoveFogVolume)
- [BG3 Modding Wiki](https://docs.baldursgate3.game/index.php?title=RemoveFogVolume)
- [Source](https://docs.baldursgate3.game/index.php?title=RemoveFogVolume)
