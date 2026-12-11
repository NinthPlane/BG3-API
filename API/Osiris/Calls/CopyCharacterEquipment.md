### Description

Copies the equipment from one character and applies it to another.

### Full Definitions

`call CopyCharacterEquipment((CHARACTER)_Target, (CHARACTER)_Source)`

### Example(s)

```
PROC
PROC_MirrorPlayer((CHARACTER)_Player)
AND
DB_Players(_Player)
THEN
CopyCharacterEquipment(_MirrorCharacter, _Player);
```

### Links

- [BG3 Search Engine](https://bg3.norbyte.dev/search?q=type%3Aosiris+CopyCharacterEquipment)
- [BG3 Modding Wiki](https://docs.baldursgate3.game/index.php?title=CopyCharacterEquipment)
- [Source](https://docs.baldursgate3.game/index.php?title=CopyCharacterEquipment)
