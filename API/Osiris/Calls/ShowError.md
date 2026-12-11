### Description

Shows an error message to the user controlling the provided `_Character`.

### Further Information

| Error (code passed into `_Error`) | Message (seen by player) |
| --- | --- |
| `CannotReach` | Can't reach |
| `CannotUseLadders` | Can't climb |
| `CannotInteract` | Can't use |
| `FullyEncumbered` | Can't move: Encumbered |
| `Crippled` | Can't move: Crippled |
| `Enwebbed` | Can't move: Enwebbed |
| `Entangled` | Can't move: Entangled |
| `ZeroSpeed` | Movement Speed is 0. |
| `NotEnoughAP` | Not enough AP |
| `InvalidTarget` | Target is invalid |
| `TooFar` | Target is too far |
| `TooHeavy` | Target is too heavy |
| `OutOfSight` | Target is out of sight |
| `LadderBlocked` | Ladder is blocked |
| `Polymorphed` | You cannot do this in your current form! |
| `Disarmed` | Character is disarmed |
| `CantSee` | Can't see! |
| `NotEnoughSpace` | Not enough space! |
| `NotEnoughStrength` | Not enough strength! |
| `TargetBlocked` | Target is blocked! |

### Full Definitions

`call ShowError((CHARACTER)_Character, (STRING)_Error)`

### Example(s)

```
PROC
PROC_BlockUseOfItem(_Char, _Book)
AND
DB_BooksBehindBars(_Book, _Door, _Trigger)
AND
IsInTrigger(_Book, _Trigger, 1)
AND
IsClosed((ITEM)_Door, 1)
THEN
DB_CustomUseItemResponse((CHARACTER)_Char,(ITEM)_Book,0);
ShowError((CHARACTER)_Char, "CannotReach");
```

### Links

- [BG3 Search Engine](https://bg3.norbyte.dev/search?q=type%3Aosiris+ShowError)
- [BG3 Modding Wiki](https://docs.baldursgate3.game/index.php?title=ShowError)
- [Source](https://docs.baldursgate3.game/index.php?title=ShowError)
