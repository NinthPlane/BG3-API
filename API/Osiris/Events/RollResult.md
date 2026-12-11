### Description

Thrown when a roll finishes or is cancelled. The roll can be triggered from script (e.g. [RequestActiveRoll](../Calls/RequestActiveRoll.md)), or from certain points in code.

##### Parameters

- `_EventName`: The string passed to the roll call. Can be empty in case of a roll triggered from certain points in code.
- `_Roller`: The character performing the roll.
- `_RollSubject:` The object about which the roll is (e.g. an item in case of a hidden perception check).
- `_ResultType`: The roll result:
  - `0`: `_Roller` failed their roll
  - `1`: `_Roller` succeeded their roll
  - `2`: This can only happen for active rolls. It means the roll was cancelled before it completed, because either
    - a new interactive dialogue started for the roller e.g. a roll was triggered from script and then an interactive dialogue was started by an NPC
    - the roller dies
    - the roller becomes incapacitated
    - the roller gets moved away more than 5 metres from their original position since the start of the roll
  - `_IsActiveRoll`: **1** if it was an active roll, **0** if it was a passive roll.
  - `_Criticality`: was it a Critical Success (or Failure)

### Further Information

- Does not trigger for rolls that are part of spells/stats.
- Does trigger for disarm trap (**`_EventName`** == **"disarm trap"**) and lockpicking (**`_EventName`** == **"GAMEPLAY\_LockPicking"**)
- In case of rolls triggered from dialogues, the [DialogRollResult](DialogRollResult.md) triggers instead.

### Full Definitions

`event RollResult((STRING)_EventName, (CHARACTER)_Roller, (GUIDSTRING)_RollSubject, (INTEGER)_ResultType, (INTEGER)_IsActiveRoll, (CRITICALITYTYPE)_Criticality)`

### Example(s)

```
IF
RollResult("DoorToPrison",_Player,_HatchToEngine,1,1,_)
AND
QRY_OnlyOnce("UnlockDoorToPrison")
THEN
Unlock(_HatchToEngine,_Player);
```

### See Also

- [RequestActiveRoll](../Calls/RequestActiveRoll.md)
- [RequestPassiveRoll](../Calls/RequestPassiveRoll.md)
- [DialogRollResult](DialogRollResult.md)

### Links

- [BG3 Search Engine](https://bg3.norbyte.dev/search?q=type%3Aosiris+RollResult)
- [BG3 Modding Wiki](https://docs.baldursgate3.game/index.php?title=RollResult)
- [Source](https://docs.baldursgate3.game/index.php?title=RollResult)
