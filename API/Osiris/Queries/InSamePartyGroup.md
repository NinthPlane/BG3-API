### Description

- Returns `_Bool` as 1 if `_Character1` and `_Character2` are chained player characters, or `_Bool` 0 if they are not.

### Further Information

- Players can be chained together with call [AttachToPartyGroup](../Calls/AttachToPartyGroup.md)
- Players can be unchained with call [DetachFromPartyGroup](../Calls/DetachFromPartyGroup.md)

### Full Definitions

`query InSamePartyGroup((CHARACTER)_Character1, (CHARACTER)_Character2, [out](INTEGER)_Bool)`

### Example(s)

```
PROC
PROC_UND_EbonLake_Raft_ComposeCrew((CHARACTER)_Character)
AND
DB_Players(_Character2)
AND
_Character != _Character2
AND
IsInPartyWith(_Character2, _Character, 1)
AND
InSamePartyGroup(_Character2, _Character, 1)
THEN
DB_UND_EbonLake_Raft_Crew(_Character2);
```

### See Also

- [AttachToPartyGroup](../Calls/AttachToPartyGroup.md)
- [DetachFromPartyGroup](../Calls/DetachFromPartyGroup.md)

### Links

- [BG3 Search Engine](https://bg3.norbyte.dev/search?q=type%3Aosiris+InSamePartyGroup)
- [BG3 Modding Wiki](https://docs.baldursgate3.game/index.php?title=InSamePartyGroup)
- [Source](https://docs.baldursgate3.game/index.php?title=InSamePartyGroup)
