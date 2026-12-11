### Description

Used to override `_Character`’s deity with a new `_God` deity.

- `_Character` has to have a deity in the first place otherwise the call will fail

Parameters:

- `_Character`: Character who’s deity should be overridden
  - Technically accepts any `GUIDSTRING` but only `CHARACTER` type can have deities
- `_God`: The new deity

### Further Information

The list of deities can be found in the UUID editor: `<Mod>/Gods`.

### Full Definitions

`call SetGodOverride((GUIDSTRING)_Entity, (GUIDSTRING)_God)`

### Example(s)

```
IF
FlagSet((FLAG)_State_Shar_SavedParents, _, _)
THEN
ClearTag(_Player_ShadowHeart, (TAG)_SHAR);
SetGodOverride(_Player_ShadowHeart, 7f990c80-7c33-4e29-a73c-0317f46e9dc6);
```

### See Also

- [ClearGodOverride](ClearGodOverride.md)

### Links

- [BG3 Search Engine](https://bg3.norbyte.dev/search?q=type%3Aosiris+SetGodOverride)
- [BG3 Modding Wiki](https://docs.baldursgate3.game/index.php?title=SetGodOverride)
- [Source](https://docs.baldursgate3.game/index.php?title=SetGodOverride)
