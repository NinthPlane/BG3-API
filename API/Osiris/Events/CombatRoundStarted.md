### Description

Event that is fired when a combat round starts for any specific combat.

Parameters:

- `_CombatGuid`: Combat from which a new round has started.
- `_Round`: Amount of rounds the combat has been going for, counting the one that fired this event.

### Further Information

- `_Round` starts counting from 1, not 0.
- Be mindful with combat merges (event SwitchedCombat) if you need to keep track of rounds for script reasons.

### Full Definitions

`event CombatRoundStarted((GUIDSTRING)_CombatGuid, (INTEGER)_Round)`

### Example(s)

```
IF
CombatRoundStarted(_CombatGuid, _Round)
AND
GetHostCharacter(_Player)
AND
IntegerToString(_Round, _RoundString)
AND
Concatenate("Round is: ", _RoundString, _FinalRes)
THEN
DebugText(_Player, _FinalRes);
```

### See Also

- [CombatStarted](CombatStarted.md)
- [EnteredCombat](EnteredCombat.md)
- [SwitchedCombat](SwitchedCombat.md)
- [CombatEnded](CombatEnded.md)

### Links

- [BG3 Search Engine](https://bg3.norbyte.dev/search?q=type%3Aosiris+CombatRoundStarted)
- [BG3 Modding Wiki](https://docs.baldursgate3.game/index.php?title=CombatRoundStarted)
- [Source](https://docs.baldursgate3.game/index.php?title=CombatRoundStarted)
