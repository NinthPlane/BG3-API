### Description

This event is thrown when the `_Character` that is in the middle of performing this call [CharacterMoveToAndTalk](../Calls/CharacterMoveToAndTalk.md) fails to move and start a dialogue with their `_Target`. The `_MoveID` holds the value of the movement that is to be cancelled and the `_Reason` is the specific reason that the dialogue and movement should fail.

(Examples of `_Reason` include: “Attacked”, “CharacterDied" and “TargetDied”)

### Further Information

Thrown when a [CharacterMoveToAndTalk](../Calls/CharacterMoveToAndTalk.md) call fails as the `_Character` does not exist or is dead, if `_Target` does not exist or is dead/destroyed or is in a different level, if it takes longer than `_TimeOut` seconds seconds to reach `_Target`, or if pathfinding fails then a `CharacterMoveToAndTalkFailed` event will be thrown instead.

### Full Definitions

`event CharacterMoveToAndTalkFailed((CHARACTER)_Character, (GUIDSTRING)_Target, (STRING)_MoveID, (STRING)_FailureReason)`

### Example(s)

```
IF
CharacterMoveToAndTalkFailed((CHARACTER)_Leader,_,"LeaderCheckin",_)
AND
DB_DruidAttack_FactionLeaders(_Leader,_Flag)
AND
DB_State_Current(_RangerDen_SUB, "DEN", "_State_DruidAttack")
THEN
SetFlag(_Flag,NULL_00000000-0000-0000-0000-000000000000);
```

### See Also

- [CharacterMoveToAndTalk](../Calls/CharacterMoveToAndTalk.md)
- [CharacterMoveToAndTalkFail](../Calls/CharacterMoveToAndTalkFail.md)

### Links

- [BG3 Search Engine](https://bg3.norbyte.dev/search?q=type%3Aosiris+CharacterMoveToAndTalkFailed)
- [BG3 Modding Wiki](https://docs.baldursgate3.game/index.php?title=CharacterMoveToAndTalkFailed)
- [Source](https://docs.baldursgate3.game/index.php?title=CharacterMoveToAndTalkFailed)
