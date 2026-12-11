### Description

Checks if character `_Character` is immortal. Return 0 if the character is not immortal and 1 if the character is immortal.

### Full Definitions

`query IsImmortal((CHARACTER)_Character, [out](INTEGER)_Bool)`

### Example(s)

```
IF
LeftLevel(_GithKnight, "WLD_Main_A")
AND
IsImmortal(_GithKnight, 1)
THEN
SetImmortal(_GithKnight, 0);
PROC_SetInvulnerable(_GithKnight, 0);
```

### Links

- [BG3 Search Engine](https://bg3.norbyte.dev/search?q=type%3Aosiris+IsImmortal)
- [BG3 Modding Wiki](https://docs.baldursgate3.game/index.php?title=IsImmortal)
- [Source](https://docs.baldursgate3.game/index.php?title=IsImmortal)
