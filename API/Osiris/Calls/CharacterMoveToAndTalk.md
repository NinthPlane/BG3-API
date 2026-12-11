### Description

Makes `_Character` move to `_Target`.

Once `_Character` has arrived at its destination, the [CharacterMoveToAndTalkRequestDialog](../Events/CharacterMoveToAndTalkRequestDialog.md) event will be thrown with the `_Character`, `_Target`, `_DialogID`, `_IsAutomated` and `_MoveID` parameters.

`_MovementSpeed` can be set to “Walk” or “Run”.

A [CharacterMoveToAndTalkFailed](../Events/CharacterMoveToAndTalkFailed.md) event will be thrown if:

- The `_Character` does not exist or is dead
- `_Target` does not exist or is dead/destroyed or is in a different level
- It takes longer than `_Timeout` seconds seconds to reach `_Target`

### Full Definitions

`call CharacterMoveToAndTalk((CHARACTER)_Character, (GUIDSTRING)_Target, (DIALOGRESOURCE)_Dialog, (STRING)_MoveID, (STRING)_MovementSpeed, (REAL)_Timeout)`

### See Also

- [CharacterMoveTo](CharacterMoveTo.md)
- [CharacterMoveToPosition](CharacterMoveToPosition.md)
- [CharacterMoveToAndTalkFail](CharacterMoveToAndTalkFail.md)
- [CharacterMoveToAndTalkFailed](../Events/CharacterMoveToAndTalkFailed.md)

### Links

- [BG3 Search Engine](https://bg3.norbyte.dev/search?q=type%3Aosiris+CharacterMoveToAndTalk)
- [BG3 Modding Wiki](https://docs.baldursgate3.game/index.php?title=CharacterMoveToAndTalk)
- [Source](https://docs.baldursgate3.game/index.php?title=CharacterMoveToAndTalk)
