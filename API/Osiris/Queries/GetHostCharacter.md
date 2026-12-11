### Description

Returns `_Character` with the current main avatar (player character that was made with the character creator) of the host of the game.

Parameters:

- `_Character`: character of the host.

### Further Information

While powerful, it is recommended to only use this query for debug options, since you usually want to react to things to the character who’s performing the action or aroun the area the events are happening. Only use for extreme edge cases or things in which you really need to pass a character, specially since it will not work well in multiplayer scenarios (player B interacts with fountain, player A who is across the map gets cursed because of it).

### Full Definitions

`query GetHostCharacter([out](CHARACTER)_Character)`

### Example(s)

```
PROC
PROC_GoblinToast_RegisterPoisoning()
AND
GetHostCharacter(_Player)
THEN
QuestUpdate(_Player, "HIDDEN_WLD_Boosters", "GoblinToast_Poisoned");
```

### Links

- [BG3 Search Engine](https://bg3.norbyte.dev/search?q=type%3Aosiris+GetHostCharacter)
- [BG3 Modding Wiki](https://docs.baldursgate3.game/index.php?title=GetHostCharacter)
- [Source](https://docs.baldursgate3.game/index.php?title=GetHostCharacter)
