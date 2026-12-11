### Description

Prevent multiplayer users from joining the game during critical moments.

This block will always be removed after a long rest has completed.

### Further Information

- `(JOINBLOCKTYPE)_JoinBlockType`: Decides the block behavior:
  - `JOINBLOCKTYPE.BlockAll` will block any multiplayer users from joining the game
  - `JOINBLOCKTYPE.BlockNew` will block multiplayer users from creating a new character, users that already have a character are still allowed to join the game.
  - `JOINBLOCKTYPE.None` will remove the block

### Full Definitions

`call SetJoinBlock((JOINBLOCKTYPE)_JoinBlockType)`

### Example(s)

```
PROC
PROC_GlobalFlagReactionAfterDialog((FLAG)_PrisonWasEntered)
AND
NOT QRY_Debug_RestoringState()
THEN
SetJoinBlock(JOINBLOCKTYPE.BlockNew);
```

```
IF
ReadyCheckPassed("ReturnToCrecheReadyCheck")
THEN
SetJoinBlock(JOINBLOCKTYPE.None);
```

### Links

- [BG3 Search Engine](https://bg3.norbyte.dev/search?q=type%3Aosiris+SetJoinBlock)
- [BG3 Modding Wiki](https://docs.baldursgate3.game/index.php?title=SetJoinBlock)
- [Source](https://docs.baldursgate3.game/index.php?title=SetJoinBlock)
