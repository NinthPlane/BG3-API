### Description

Used to clear an existing deity override on `_Character`.

- It will not clear a character’s original deity, only an existing override

Parameters:

- `_Character`: Character who’s deity override should be cleared
  - Technically accepts any `GUIDSTRING` but only `CHARACTER` type can have deities

### Full Definitions

`call ClearGodOverride((GUIDSTRING)_Entity)`

### Example(s)

```
IF
FlagSet(_Flag, _, _)
THEN
SetTag(_Player_ShadowHeart, (TAG)_SHAR);
ClearGodOverride(_Player_ShadowHeart);
```

### See Also

- [SetGodOverride](SetGodOverride.md)

### Links

- [BG3 Search Engine](https://bg3.norbyte.dev/search?q=type%3Aosiris+ClearGodOverride)
- [BG3 Modding Wiki](https://docs.baldursgate3.game/index.php?title=ClearGodOverride)
- [Source](https://docs.baldursgate3.game/index.php?title=ClearGodOverride)
