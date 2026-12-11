### Description

Triggered whenever there is a change in the leader of an escort group.

Parameters:

- `_OldLeader` — The old leader of the group (can be `NULL_00000000-0000-0000-0000-000000000000` if there was no old leader)
- `_NewLeader` — The new leader of the group (can be `NULL_00000000-0000-0000-0000-000000000000` if there is no new leader)
- `_Group` — The name of the group leader that changed

### Full Definitions

`event EscortGroupLeaderChanged((GUIDSTRING)_OldLeader, (GUIDSTRING)_NewLeader, (STRING)_Group)`

### See Also

- [EscortSetLeaderPriority](../Calls/EscortSetLeaderPriority.md)
- [EscortSetLeader](../Calls/EscortSetLeader.md)

### Links

- [BG3 Search Engine](https://bg3.norbyte.dev/search?q=type%3Aosiris+EscortGroupLeaderChanged)
- [BG3 Modding Wiki](https://docs.baldursgate3.game/index.php?title=EscortGroupLeaderChanged)
- [Source](https://docs.baldursgate3.game/index.php?title=EscortGroupLeaderChanged)
