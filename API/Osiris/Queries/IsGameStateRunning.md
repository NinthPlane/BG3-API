### Description

Query used to check is if the game is in the "Running' state. Running is the state where a level is completely loaded and the player is in the game.

`_IsRunning` - returns 1 if game is in “Running” state, 0 if not.

### Full Definitions

`query IsGameStateRunning([out](INTEGER)_IsRunning)`

### Example(s)

```
PROC
PROC_LoopEffect_Queued()
AND
NOT DB_GLO_Effects_SavegameLoading(1)
AND
IsGameStateRunning(0)
THEN
DB_GLO_Effects_SavegameLoading(1);
```

### Links

- [BG3 Search Engine](https://bg3.norbyte.dev/search?q=type%3Aosiris+IsGameStateRunning)
- [BG3 Modding Wiki](https://docs.baldursgate3.game/index.php?title=IsGameStateRunning)
- [Source](https://docs.baldursgate3.game/index.php?title=IsGameStateRunning)
