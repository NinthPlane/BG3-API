### Description

Thrown when one character loots the other character.

### Full Definitions

`event CharacterLootedCharacter((CHARACTER)_Player, (CHARACTER)_LootedCharacter)`

### Example(s)

```
IF
CharacterLootedCharacter(_Player, _FlamingFistCorpse)
AND
DB_GlobalFlag(_FlamingSpy_Knows_HiddenCorpse)
AND
DB_PartOfTheTeam(_Player)
THEN
PROC_HideMarker(_Player, "HAV_FlamingfistCorpse");
```

### Links

- [BG3 Search Engine](https://bg3.norbyte.dev/search?q=type%3Aosiris+CharacterLootedCharacter)
- [BG3 Modding Wiki](https://docs.baldursgate3.game/index.php?title=CharacterLootedCharacter)
- [Source](https://docs.baldursgate3.game/index.php?title=CharacterLootedCharacter)
