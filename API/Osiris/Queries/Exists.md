### Description

Returns whether or not `_Object` is a reference to a character, item, or trigger that exists in the current context.

### Further Information

- This call is only valid if a level has already been loaded.
- An object exists if it is global, or local in the current level. This includes local objects from persistent level template instances.
- A character keeps existing after it dies, unless it was a temporary character and a savegame got reloaded after it died.
- Static items (aka *scenery*) never exist, only dynamic items. A dynamic item stops existing when it gets destroyed if its "Template After Destruction" is not set in the "Destroy Parameters" of its "Destroy Actions" in the sidebar. If it does have a "Template After Destruction", it keeps existing after destruction.
- There are no extra conditions for triggers.
- This call currently always returns false for splines, level templates, and other game objects that can be otherwise referenced from Osiris.

Return Values

- **Success/Failure**: Default return value.
- `_Exists`: **1** if `_Object` is a character, item, or trigger that exists in the current context, and **0** otherwise.

### Full Definitions

`query Exists((GUIDSTRING)_Object, [out](INTEGER)_Bool)`

### Example(s)

```
IF
AddedTo(_Item, _Owner, _)
AND
DB_HasItemEvent(_Item, _Event)
AND
Exists(_Item, 1)
THEN
SetOnStage(_Item, 1);
```

### Links

- [BG3 Search Engine](https://bg3.norbyte.dev/search?q=type%3Aosiris+Exists)
- [BG3 Modding Wiki](https://docs.baldursgate3.game/index.php?title=Exists)
- [Source](https://docs.baldursgate3.game/index.php?title=Exists)
