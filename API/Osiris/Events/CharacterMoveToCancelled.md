### Description

Thrown when the `_Character`’s movement is cancelled. The specific movement can be tracked through the `_MoveID`.

### Full Definitions

`event CharacterMoveToCancelled((CHARACTER)_Character, (INTEGER)_MoveID)`

### Example(s)

```
IF
CharacterMoveToCancelled(_Char,_ID)
AND
DB_CharacterMovement(_Char,_Event,_ID)
AND
IsInCombat(_Char,0)
THEN
PROC_CharacterMoveTo_Clear(_Char,_ID,"Cancelled");
PROC_CharacterMoveToCancelled(_Char,_Event);
```

### Links

- [BG3 Search Engine](https://bg3.norbyte.dev/search?q=type%3Aosiris+CharacterMoveToCancelled)
- [BG3 Modding Wiki](https://docs.baldursgate3.game/index.php?title=CharacterMoveToCancelled)
- [Source](https://docs.baldursgate3.game/index.php?title=CharacterMoveToCancelled)
