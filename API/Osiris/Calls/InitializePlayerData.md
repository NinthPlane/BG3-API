### Description

Initializes all data relating to an Origin character.

### Further Information

Only used at the very start of Character Creation.

### Full Definitions

`call InitializePlayerData((CHARACTER)_Character)`

### Example(s)

```
PROC
PROC_Shared_CharacterCreation_Init()
AND
DB_Origins(_Player)
THEN
InitializePlayerData(_Player);
```

### Links

- [BG3 Search Engine](https://bg3.norbyte.dev/search?q=type%3Aosiris+InitializePlayerData)
- [BG3 Modding Wiki](https://docs.baldursgate3.game/index.php?title=InitializePlayerData)
- [Source](https://docs.baldursgate3.game/index.php?title=InitializePlayerData)
