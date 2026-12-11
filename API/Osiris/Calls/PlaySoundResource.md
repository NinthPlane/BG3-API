### Description

Plays the `_SoundResource` at `_Object`**'**s location.

### Full Definitions

`call PlaySoundResource((GUIDSTRING)_Object, (GUIDSTRING)_SoundResource)`

### Example(s)

```
PROC
PROC_COL_Vault_LockedNodeWrongCharge((ITEM)_Node, (STRING)_, (INTEGER)_, 1)
THEN
PlayEffect(_Node, _VFX_Cinematic_Sparks_Burst,"", 1.0);
PlaySoundResource(_Node, _Spell_Projectile_Damage_Lightning_ChromaticOrbLightning);
```

### See Also

- [PlaySound](PlaySound.md)

### Links

- [BG3 Search Engine](https://bg3.norbyte.dev/search?q=type%3Aosiris+PlaySoundResource)
- [BG3 Modding Wiki](https://docs.baldursgate3.game/index.php?title=PlaySoundResource)
- [Source](https://docs.baldursgate3.game/index.php?title=PlaySoundResource)
