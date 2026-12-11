### Description

Sets the priority for a character or a target for becoming a leader of an escort group.

If the current leader of an escort group dies or getting staged off, the character within that group with the highest leader priority value will assume the position of leader. In the case of multiple characters having the same priority value, the leader is determined by their entity ID (not GUID).

Parameters:

- `_Target` — The character to set priority for
- `_EscortGroup` — The name of the group
- `_Priority` — The priority of the character to set. Can be a positive or negative integer.

### Further Information

When the character or target is added to an escort group, their default priority value is set to 0.

Setting a priority doesn’t change the current leader, it matters only when the leader dies or getting staged off.

### Full Definitions

`call EscortSetLeaderPriority((GUIDSTRING)_Target, (STRING)_EscortGroup, (INTEGER)_Priority)`

### Example(s)

```
IF
DB_CRIME_Guards_PatrolGroup(_PatrolID, _Char, _Priority)
AND
_Priority > -1
THEN
EscortSetLeaderPriority(_Char, _PatrolID, _Priority);
```

### See Also

- [EscortSetLeader](EscortSetLeader.md)

### Links

- [BG3 Search Engine](https://bg3.norbyte.dev/search?q=type%3Aosiris+EscortSetLeaderPriority)
- [BG3 Modding Wiki](https://docs.baldursgate3.game/index.php?title=EscortSetLeaderPriority)
- [Source](https://docs.baldursgate3.game/index.php?title=EscortSetLeaderPriority)
