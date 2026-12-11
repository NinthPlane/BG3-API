### Description

Plays the HUD `_SoundEvent` for `_Character`.

### Full Definitions

`call PlayHUDSound((CHARACTER)_Character, (STRING)_SoundEvent)`

### Example(s)

```
PROC
PROC_MOO_Oubliette_Start_HorrorScreech((CHARACTER)_)
AND
DB_InRegion(_Player, _MOO_Oubliette_SUB)
THEN
PlayHUDSound(_Player,"S_MOO_Oubliette_HorrorScreech");
```

### Links

- [BG3 Search Engine](https://bg3.norbyte.dev/search?q=type%3Aosiris+PlayHUDSound)
- [BG3 Modding Wiki](https://docs.baldursgate3.game/index.php?title=PlayHUDSound)
- [Source](https://docs.baldursgate3.game/index.php?title=PlayHUDSound)
