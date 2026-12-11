### Description

Makes character `_Character` mortal if `_Bool` is 0 and immortal if `_Bool` is 1.

### Full Definitions

`call SetImmortal((CHARACTER)_Character, (INTEGER)_Bool)`

### Example(s)

```
PROC
PROC_DEN_AttackOnDen_KillKids()
AND
DB_DEN_NPC(_Kid, "Hideout", _)
THEN
SetImmortal(_Kid, 0);
```

### Links

- [BG3 Search Engine](https://bg3.norbyte.dev/search?q=type%3Aosiris+SetImmortal)
- [BG3 Modding Wiki](https://docs.baldursgate3.game/index.php?title=SetImmortal)
- [Source](https://docs.baldursgate3.game/index.php?title=SetImmortal)
