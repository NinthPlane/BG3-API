### Description

Set a temporary hostile relation between the factions of `_Character` and `_OtherCharacter`. This temporary hostile relation will be removed again once the characters have entered combat with each other, and that combat subsequently ended.

The call will not do anything (no failure event either) if

- `_Character` and `_OtherCharacter` are both party members
- `_Character` and `_OtherCharacter` are the same character
- `_Character` and `_OtherCharacter` are in an interactive dialog

### Further Information

- Unlike [SetRelation](SetRelation.md), setting a temporary hostile relation does force the participants to enter combat with each other immediately (except if they're out of combat range).
- Temporary hostile relations are a layer on top of regular relations: once a temporary hostile relation ends, the relation reverts to the regular relation (which may have changed since the start of combat).
- There are no temporary neutral/allied relations.

### Full Definitions

`call SetRelationTemporaryHostile((CHARACTER)_Character, (CHARACTER)_OtherCharacter)`

### Example(s)

```
IF
AutomatedDialogStarted(_AD_SteelWatchersAttack, _ID)
AND
DB_GLO_BrainEscalation_WatcherHostility(_SteelWatcher, _Player)
THEN
SetRelationTemporaryHostile((CHARACTER)_SteelWatcher, (CHARACTER)_Player);
```

### See Also

- [SetRelation](SetRelation.md)

### Links

- [BG3 Search Engine](https://bg3.norbyte.dev/search?q=type%3Aosiris+SetRelationTemporaryHostile)
- [BG3 Modding Wiki](https://docs.baldursgate3.game/index.php?title=SetRelationTemporaryHostile)
- [Source](https://docs.baldursgate3.game/index.php?title=SetRelationTemporaryHostile)
