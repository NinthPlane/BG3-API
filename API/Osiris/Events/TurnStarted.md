### Description

Thrown when `_Object` is in combat and its turn has started.

### Full Definitions

`event TurnStarted((GUIDSTRING)_Object)`

### Example(s)

```
IF
TurnStarted(_MaskedServant)
AND
QRY_GLO_HagCanPossessMaskedVictims()
AND
DB_HAG_MaskedVictims((CHARACTER)_MaskedServant,_,_, _)
AND
HasActiveStatusWithGroup(_MaskedServant, "SG_Incapacitated", 0)
THEN
PROC_GLO_MaskedVictimPossessed(_MaskedServant);
```

### See Also

- [TurnEnded](TurnEnded.md)

### Links

- [BG3 Search Engine](https://bg3.norbyte.dev/search?q=type%3Aosiris+TurnStarted)
- [BG3 Modding Wiki](https://docs.baldursgate3.game/index.php?title=TurnStarted)
- [Source](https://docs.baldursgate3.game/index.php?title=TurnStarted)
