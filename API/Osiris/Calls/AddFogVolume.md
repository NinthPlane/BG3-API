### Description

Attaches fog volume root template to `_Object` entity.

### Further Information

Make sure to use fog volume root template uuid as `_FogVolume`.

### Full Definitions

`call AddFogVolume((GUIDSTRING)_Object, (GUIDSTRING)_FogVolume)`

### Example(s)

```
IF
StatusApplied(_Object, "MOONSHIELD_AURA", _, _)
AND
NOT DB_MoonShieldFogVolume(_Object)
AND
Exists(_Object,1)
AND
NOT IsInInventory((ITEM)_Object, 1)
THEN
DB_MoonShieldFogVolume(_Object);
AddFogVolume(_Object, _MoonlanternFogVolume);
```

### See Also

- [RemoveFogVolume](RemoveFogVolume.md)

### Links

- [BG3 Search Engine](https://bg3.norbyte.dev/search?q=type%3Aosiris+AddFogVolume)
- [BG3 Modding Wiki](https://docs.baldursgate3.game/index.php?title=AddFogVolume)
- [Source](https://docs.baldursgate3.game/index.php?title=AddFogVolume)
