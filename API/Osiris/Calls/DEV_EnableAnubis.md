### Description

Replaces the character’s Anubis config with the passed one and initializes the tree.

Parameters:

- `_Character` - character whose config to replace
- `_Config` - config to attach

### Further Information

The config is loaded with default parameters, so the parameter won’t work with configs that have required parameters.

### Full Definitions

`call DEV_EnableAnubis((GUIDSTRING)_Object, (STRING)_Config)`

### Example(s)

```
IF
DB_ORI_Gale_DisappearedToMystra(1)
AND
DB_ActiveLevel("CTY_Main_A")
THEN
NOT DB_ORI_Gale_DisappearedToMystra(1);
DEV_EnableAnubis(_Player_Gale, "ORI_Gale_Act3");
```

### Links

- [BG3 Search Engine](https://bg3.norbyte.dev/search?q=type%3Aosiris+DEV_EnableAnubis)
- [BG3 Modding Wiki](https://docs.baldursgate3.game/index.php?title=DEV_EnableAnubis)
- [Source](https://docs.baldursgate3.game/index.php?title=DEV_EnableAnubis)
