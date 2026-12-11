### Description

Sets the Player Portrait onto the custom material of an object.

### Full Definitions

`call SetCharacterOnPortraitPainting((GUIDSTRING)_Character, (GUIDSTRING)_Portrait)`

### Example(s)

```
PROC
PROC_SetPlayerPortraitToPainting((CHARACTER)_Player)
THEN
AddCustomMaterialOverride(_Painting, "00000000-0000-0000-0000-000000000000"); //The UUID of the material resource
SetCharacterOnPortraitPainting(_Player, _Painting);
```

### Links

- [BG3 Search Engine](https://bg3.norbyte.dev/search?q=type%3Aosiris+SetCharacterOnPortraitPainting)
- [BG3 Modding Wiki](https://docs.baldursgate3.game/index.php?title=SetCharacterOnPortraitPainting)
- [Source](https://docs.baldursgate3.game/index.php?title=SetCharacterOnPortraitPainting)
