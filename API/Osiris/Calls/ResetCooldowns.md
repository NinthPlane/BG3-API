### Description

Resets all spell cooldowns on the given character `_Character`. This means that spells that can only be cast once per long rest, short rest, per combat or once per turn will be usable again despite its cooldown conditions.

### Full Definitions

`call ResetCooldowns((CHARACTER)_Character)`

### Example(s)

```
PROC
PROC_CharacterFullRestore((CHARACTER)_Char)
THEN
Resurrect(_Char);
RemoveHarmfulStatuses(_Char);
SetHitpointsPercentage(_Char,100.0);
ResetCooldowns(_Char);
```

### Links

- [BG3 Search Engine](https://bg3.norbyte.dev/search?q=type%3Aosiris+ResetCooldowns)
- [BG3 Modding Wiki](https://docs.baldursgate3.game/index.php?title=ResetCooldowns)
- [Source](https://docs.baldursgate3.game/index.php?title=ResetCooldowns)
