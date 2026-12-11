### Description

Makes the `_Character` move to `_X`, `_Y`, `_Z`. Once the character arrives there, the `_Event` will be sent to `_Character`.

If the `_Character` is in combat, they will move out of turn and ignoring remaining AP. If the destination is blocked, the call will fallback to a teleport to the destination or the nearest available position.

`_MovementSpeed` can be set to “Walk” or “Run”.

### Full Definitions

`call CharacterMoveToPosition((CHARACTER)_Character, (REAL)_X, (REAL)_Y, (REAL)_Z, (STRING)_MovementSpeed, (STRING)_Event, (INTEGER)_MoveID)`

`call CharacterMoveToPosition((CHARACTER)_Character, (REAL)_X, (REAL)_Y, (REAL)_Z, (STRING)_MovementSpeed, (STRING)_Event)`

### See Also

- [CharacterMoveTo](CharacterMoveTo.md)
- [CharacterMoveToAndTalk](CharacterMoveToAndTalk.md)

### Links

- [BG3 Search Engine](https://bg3.norbyte.dev/search?q=type%3Aosiris+CharacterMoveToPosition)
- [BG3 Modding Wiki](https://docs.baldursgate3.game/index.php?title=CharacterMoveToPosition)
- [Source](https://docs.baldursgate3.game/index.php?title=CharacterMoveToPosition)
