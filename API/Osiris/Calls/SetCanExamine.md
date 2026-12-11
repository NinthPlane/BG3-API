### Description

Used to enable or disable the examine interaction with `_Item`.

Parameters

- `_Item`: The item which should be examinable or not
- `_Bool`: If set to `0`, examine will be disabled, otherwise it will be enabled

### Full Definitions

`call SetCanExamine((ITEM)_Item, (INTEGER)_Bool)`

### Example(s)

```
IF
DB_CurrentLevel(_Level)
AND
DB_MagicMirrorInstance(_Level,_MagicMirror)
THEN
SetCanExamine(_MagicMirror,0);
NOT DB_MagicMirrorInstance(_Level,_MagicMirror);
```

### Links

- [BG3 Search Engine](https://bg3.norbyte.dev/search?q=type%3Aosiris+SetCanExamine)
- [BG3 Modding Wiki](https://docs.baldursgate3.game/index.php?title=SetCanExamine)
- [Source](https://docs.baldursgate3.game/index.php?title=SetCanExamine)
