### Description

Plays the `_SoundEvent` at `_Object`**'**s location.

### Full Definitions

`call PlaySound((GUIDSTRING)_Object, (STRING)_SoundEvent)`

### Example(s)

```
PROC_Combat_CallingForHelp(_HookHorror, "UND_SUSSURTREE")
THEN
PlaySound(_HookHorror, "UND_Hook_Horror_Summon");
```

### See Also

- [PlaySoundResource](PlaySoundResource.md)

### Links

- [BG3 Search Engine](https://bg3.norbyte.dev/search?q=type%3Aosiris+PlaySound)
- [BG3 Modding Wiki](https://docs.baldursgate3.game/index.php?title=PlaySound)
- [Source](https://docs.baldursgate3.game/index.php?title=PlaySound)
