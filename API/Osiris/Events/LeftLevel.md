### Description

This event is sent for every character and item that leaves the active level ([LevelLoaded](LevelLoaded.md)), or the level currently being loaded.

Parameters:

- `_Object`: the character or item that entered the leve
- `_Level`: the name of the level in which the entity got loaded.

### Further Information

This event fires in all cases where a character/item leaves a level or stops existing, e.g. when

- A global entity gets teleported to a different level ([TeleportTo](../Calls/TeleportTo.md))
- a summon dies or expires
- an item without a `Template after Destruction` in its `Destroy Actions` gets destroyed

This event does not fire when unloading a level (since [EnteredLevel](EnteredLevel.md) does not fire when returning to the level afterwards).

### Full Definitions

`event LeftLevel((GUIDSTRING)_Object, (STRING)_Level)`

### Example(s)

```
IF
LeftLevel(_Character, "SCL_Main_A")
AND
DB_SCL_ShadowCurse_InSCL(_Character)
THEN
NOT DB_SCL_ShadowCurse_InSCL((CHARACTER)_Character);
```

### See Also

- [EnteredLevel](EnteredLevel.md)

### Links

- [BG3 Search Engine](https://bg3.norbyte.dev/search?q=type%3Aosiris+LeftLevel)
- [BG3 Modding Wiki](https://docs.baldursgate3.game/index.php?title=LeftLevel)
- [Source](https://docs.baldursgate3.game/index.php?title=LeftLevel)
