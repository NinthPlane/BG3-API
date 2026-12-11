### Description

Returns the owner of `_Character`. Owned characters include party followers and summons.

### Full Definitions

`query CharacterGetOwner((CHARACTER)_Character, [out](CHARACTER)_Owner)`

### Example(s)

```
PROC
PROC_MOO_MintharaFate_Checkpoint((CHARACTER)_Guard)
AND
CharacterGetOwner(_DrowCommander, _Player)
AND
DB_Sees(_Guard, _Player)
AND
NOT DB_MOO_MintharaFate_CheckpointPassed(1)
AND
QRY_StartDialog(_MintharaFate_Checkpoint, _EntranceGuard_001, _EntranceGuard_002, _DrowCommander, _Player)
THEN
DB_MOO_MintharaFate_CheckpointPassed(1);
```

### Links

- [BG3 Search Engine](https://bg3.norbyte.dev/search?q=type%3Aosiris+CharacterGetOwner)
- [BG3 Modding Wiki](https://docs.baldursgate3.game/index.php?title=CharacterGetOwner)
- [Source](https://docs.baldursgate3.game/index.php?title=CharacterGetOwner)
