### Description

Thrown when `_Character` loses sight of `_TargetCharacter`.

### Full Definitions

`event LostSightOf((CHARACTER)_Character, (CHARACTER)_TargetCharacter)`

### Example(s)

```
IF
LostSightOf(_IntellectDevourer, _Player)
THEN
ClearFlag((FLAG)_PlayerSpottedFlag, _Player);
```

### See Also

- [HasLineOfSight](../Queries/HasLineOfSight.md)
- [Saw](Saw.md)
- [CanSee](../Queries/CanSee.md)

### Links

- [BG3 Search Engine](https://bg3.norbyte.dev/search?q=type%3Aosiris+LostSightOf)
- [BG3 Modding Wiki](https://docs.baldursgate3.game/index.php?title=LostSightOf)
- [Source](https://docs.baldursgate3.game/index.php?title=LostSightOf)
