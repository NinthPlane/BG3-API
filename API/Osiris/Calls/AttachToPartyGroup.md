### Description

Chain player character `_Attaching` to `_ToCharacter`, so that they will follow each other when the player moves one of them.

### Further Information

Will fail if either `_Attaching` or `_ToCharacter` are not in a party, or if the characters belong to different users.

### Full Definitions

`call AttachToPartyGroup((CHARACTER)_Attaching, (CHARACTER)_ToCharacter)`

### Example(s)

```
PROC
PROC_UND_EbonLake_Raft_ChainParty()
AND
DB_UND_EbonLake_Raft_Captain(_Captain)
AND
IsInTrigger(_Captain, _LakeEncounterTrigger, 0)
AND
DB_UND_EbonLake_Raft_Crew(_Player)
AND
_Player != _Captain
THEN
AttachToPartyGroup(_Player, _Captain);
```

### See Also

- [DetachFromPartyGroup](DetachFromPartyGroup.md)
- [InSamePartyGroup](../Queries/InSamePartyGroup.md)

### Links

- [BG3 Search Engine](https://bg3.norbyte.dev/search?q=type%3Aosiris+AttachToPartyGroup)
- [BG3 Modding Wiki](https://docs.baldursgate3.game/index.php?title=AttachToPartyGroup)
- [Source](https://docs.baldursgate3.game/index.php?title=AttachToPartyGroup)
