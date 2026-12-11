### Description

Check if an entity is floating.

Parameters:

- `_Object` - The object you are checking.
- `_Bool` - The query return. “1” if it is floating, “0” if not.

### Further Information

- “Floating” is one of the flags that can be set on Stats on any given entity.
- You can check it trough the Debug Window function, on the “[OBJ] Properies”
- Following changes apply to “Floating” entities:
  - Unaffected by `GROUND` type surfaces (affected by `CLOUD`)
  - Does not trigger preassure plate type traps
  - No fall damage
  - No footsteps

### Full Definitions

`query IsFloating((GUIDSTRING)_Object, [out](INTEGER)_Bool)`

### Links

- [BG3 Search Engine](https://bg3.norbyte.dev/search?q=type%3Aosiris+IsFloating)
- [BG3 Modding Wiki](https://docs.baldursgate3.game/index.php?title=IsFloating)
- [Source](https://docs.baldursgate3.game/index.php?title=IsFloating)
