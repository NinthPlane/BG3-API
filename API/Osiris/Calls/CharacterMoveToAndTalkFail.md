### Description

This call ensures that the `_Character` that is in the middle of performing this call [CharacterMoveToAndTalk](CharacterMoveToAndTalk.md) fails to move and start a dialogue with their `_Target`. The `_MoveId` holds the value of the movement that is to be cancelled and the `_Reason` is the specific reason that the dialogue and movement should fail.

(Examples of `_Reason` include: “Attacked”, “CharacterDied" and “TargetDied”)

### Full Definitions

`call CharacterMoveToAndTalkFail((CHARACTER)_Character, (GUIDSTRING)_Target, (STRING)_MoveId, (STRING)_Reason)`

### Example(s)

```
IF
AttackedBy(_ConflictedFlind_Boss,(CHARACTER)_Source,_,_,_DamageAmount,_,_)
AND
DB_ConflictedFlind_MovingToPlayer(_Source, _MoveID)
AND
DB_PartyMembers(_Source)
AND
_DamageAmount > 4
THEN
CharacterMoveToAndTalkFail (_ConflictedFlind_Boss,_Source,_MoveID,"Attacked");

IF
Died(_Target)
AND
DB_ConflictedFlind_MovingToPlayer(_Target, _MoveID)
THEN
CharacterMoveToAndTalkFail(_ConflictedFlind_Boss,_Target,_MoveID,"TargetDied");

IF
Died(_ConflictedFlind_Boss)
AND
DB_ConflictedFlind_MovingToPlayer(_Target, _MoveID)
THEN
CharacterMoveToAndTalkFail(_ConflictedFlind_Boss,_Target,_MoveID,"CharacterDied");
```

### See Also

- [CharacterMoveToAndTalk](CharacterMoveToAndTalk.md)
- [CharacterMoveToAndTalkFailed](../Events/CharacterMoveToAndTalkFailed.md)

### Links

- [BG3 Search Engine](https://bg3.norbyte.dev/search?q=type%3Aosiris+CharacterMoveToAndTalkFail)
- [BG3 Modding Wiki](https://docs.baldursgate3.game/index.php?title=CharacterMoveToAndTalkFail)
- [Source](https://docs.baldursgate3.game/index.php?title=CharacterMoveToAndTalkFail)
