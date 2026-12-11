### Description

Sets the leader in an escort group.

Parameters:

- `_Target` — The character to set as leader of the group
- `_EscortGroup` — The name of the group

### Further Information

Note that in order for this to function correctly, the character must have already been added to the group via [EscortAddCharacter](EscortAddCharacter.md). Otherwise, an assertion error will occur and the action will not be executed.

It is necessary to make this call at least once for every escort group, as movement will not be initiated without it.

For the cases if something happened with a designated leader, it’s possible to set up several of them, using [EscortSetLeaderPriority](EscortSetLeaderPriority.md).

### Full Definitions

`call EscortSetLeader((GUIDSTRING)_Target, (STRING)_EscortGroup)`

### Example(s)

```
PROC
PROC_Drider_InitEscortParty()
THEN
EscortAddCharacter(_Drider, "DriderEscort");
EscortSetLeader(_Drider, "DriderEscort");

IF
DB_Drider_PartOfEscort(_Char)
AND
NOT DB_Defeated(_Char)
THEN
EscortAddCharacter(_Char, "DriderEscort");
```

### See Also

- [EscortSetLeaderPriority](EscortSetLeaderPriority.md)
- [EscortAddCharacter](EscortAddCharacter.md)

### Links

- [BG3 Search Engine](https://bg3.norbyte.dev/search?q=type%3Aosiris+EscortSetLeader)
- [BG3 Modding Wiki](https://docs.baldursgate3.game/index.php?title=EscortSetLeader)
- [Source](https://docs.baldursgate3.game/index.php?title=EscortSetLeader)
